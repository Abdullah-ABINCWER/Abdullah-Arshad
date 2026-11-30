import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import { createServerApp } from '../server.ts';
import {
  buildCollaborationEmailContent,
  MAX_MESSAGE_LENGTH,
  sendCollaborationEmail,
  validateAndSanitizeFeedback,
  type MailDispatchPayload,
} from './feedbackMailer.ts';
import { createFeedbackRateLimiter } from './rateLimiter.ts';

async function withServer(
  options: Parameters<typeof createServerApp>[0],
  run: (baseUrl: string) => Promise<void>
) {
  const app = await createServerApp({ ...options, serveFrontend: false });
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  assert.ok(addr && typeof addr === 'object');
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  try {
    await run(baseUrl);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

test('validateAndSanitizeFeedback enforces required fields, max length, and honeypot', () => {
  const missing = validateAndSanitizeFeedback({
    name: '',
    email: 'invalid',
    topic: 'Unknown Topic',
    message: 'short',
  });
  assert.equal(missing.valid, false);
  assert.ok(missing.errors?.name);
  assert.ok(missing.errors?.email);
  assert.ok(missing.errors?.topic);
  assert.ok(missing.errors?.message);

  const tooLong = validateAndSanitizeFeedback({
    name: 'Visitor',
    email: 'visitor@example.com',
    topic: 'General Inquiry',
    message: 'a'.repeat(MAX_MESSAGE_LENGTH + 1),
  });
  assert.equal(tooLong.valid, false);
  assert.ok(tooLong.errors?.message);

  const exactMax = validateAndSanitizeFeedback({
    name: 'Visitor',
    email: 'visitor@example.com',
    topic: 'General Inquiry',
    message: 'a'.repeat(MAX_MESSAGE_LENGTH),
  });
  assert.equal(exactMax.valid, true);

  const spam = validateAndSanitizeFeedback({
    name: 'Spam Bot',
    email: 'bot@example.com',
    topic: 'General Inquiry',
    message: 'Legit looking spam message over twelve chars.',
    website: 'https://spam.invalid',
  });
  assert.equal(spam.valid, false);
  assert.equal(spam.isSpam, true);
});

test('buildCollaborationEmailContent formats subject, body, and escapes HTML safely', () => {
  const content = buildCollaborationEmailContent(
    {
      name: 'Ada <script>alert(1)</script>',
      email: 'ada@example.com',
      topic: 'Roblox Development',
      message: 'Let us collaborate on <b>Tactical FPS</b> systems.',
    },
    new Date('2026-11-30T14:00:00.000Z')
  );

  assert.equal(
    content.subject,
    '[Abdullah Arshad Website] New Feedback Submission — Roblox Development'
  );
  assert.ok(content.text.includes('Ada <script>alert(1)</script>'));
  assert.ok(content.text.includes('2026-11-30 14:00:00 UTC'));
  assert.ok(!content.html.includes('<script>'));
  assert.ok(content.html.includes('&lt;script&gt;'));
});

test('sendCollaborationEmail fails cleanly when Resend secrets are missing or rejected and never fakes success', async () => {
  const unconfigured = await sendCollaborationEmail(
    {
      name: 'Tester',
      email: 'tester@example.com',
      topic: 'Creative Lab',
      message: 'Testing unconfigured delivery failure path.',
    },
    { env: {} }
  );
  assert.equal(unconfigured.ok, false);
  assert.equal(unconfigured.status, 503);
  assert.equal(unconfigured.code, 'NOT_CONFIGURED');

  const missingFrom = await sendCollaborationEmail(
    {
      name: 'Tester',
      email: 'tester@example.com',
      topic: 'Creative Lab',
      message: 'Testing missing RESEND_FROM_EMAIL configuration.',
    },
    { env: { RESEND_API_KEY: 're_test_key' } }
  );
  assert.equal(missingFrom.ok, false);
  assert.equal(missingFrom.status, 503);
  assert.equal(missingFrom.code, 'NOT_CONFIGURED');

  const rejected = await sendCollaborationEmail(
    {
      name: 'Tester',
      email: 'tester@example.com',
      topic: 'Creative Lab',
      message: 'Testing upstream Resend error handling.',
    },
    {
      env: {
        FEEDBACK_RECIPIENT_EMAIL: 'private-owner@example.com',
        RESEND_API_KEY: 're_test_key',
        RESEND_FROM_EMAIL: 'Website <noreply@example.com>',
      },
      sendResend: async () => false,
    }
  );
  assert.equal(rejected.ok, false);
  assert.equal(rejected.status, 502);
  assert.equal(rejected.code, 'DELIVERY_FAILED');
});

test('sendCollaborationEmail delivers via Resend with visitor replyTo and never visitor as sender', async () => {
  let captured: MailDispatchPayload | null = null;
  const result = await sendCollaborationEmail(
    {
      name: 'Alex',
      email: 'alex@example.com',
      topic: 'Innovation & Physics',
      message: 'Question about the cyclotron resonance phase calculator.',
    },
    {
      env: {
        FEEDBACK_RECIPIENT_EMAIL: 'private-owner@example.com',
        RESEND_API_KEY: 're_test_key',
        RESEND_FROM_EMAIL: 'Website <noreply@example.com>',
      },
      sendResend: async (_key, payload) => {
        captured = payload;
        return true;
      },
    }
  );

  assert.equal(result.ok, true);
  assert.equal(result.status, 200);
  assert.ok(captured);
  const sent = captured as MailDispatchPayload;
  assert.equal(sent.to, 'private-owner@example.com');
  assert.equal(sent.from, 'Website <noreply@example.com>');
  assert.equal(sent.replyTo, 'alex@example.com');
  assert.equal(
    sent.subject,
    '[Abdullah Arshad Website] New Feedback Submission — Innovation & Physics'
  );
});

test('POST /api/contact handles valid delivery, provider failures, duplicates, rate limits, and hides private recipient', async () => {
  let shouldSucceed = true;
  let nowMs = 1_000_000;
  const limiter = createFeedbackRateLimiter({
    maxRequests: 3,
    duplicateCooldownMs: 60_000,
    now: () => nowMs,
  });

  await withServer(
    {
      rateLimiter: limiter,
      deliverEmail: async () =>
        shouldSucceed
          ? { ok: true, status: 200, code: 'SENT' }
          : { ok: false, status: 502, code: 'DELIVERY_FAILED' },
    },
    async (baseUrl) => {
      // 1. Valid submission
      const okRes = await fetch(`${baseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Jordan',
          email: 'jordan@example.com',
          topic: 'General Inquiry',
          message: 'Interested in collaborating on web prototypes.',
        }),
      });
      const okBody = await okRes.text();
      assert.equal(okRes.status, 200);
      assert.ok(okBody.includes('Your note has been submitted successfully. Thank you for reaching out.'));
      assert.ok(!okBody.includes('gmail.com'));

      // 2. Duplicate immediate submission blocked
      const dupRes = await fetch(`${baseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Jordan',
          email: 'jordan@example.com',
          topic: 'General Inquiry',
          message: 'Interested in collaborating on web prototypes.',
        }),
      });
      assert.equal(dupRes.status, 429);

      // 3. Provider failure returns generic failure without faking success
      shouldSucceed = false;
      const failRes = await fetch(`${baseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Sam',
          email: 'sam@example.com',
          topic: 'Creative Lab',
          message: 'Follow-up note about VFX motion design studies.',
        }),
      });
      const failBody = await failRes.text();
      assert.equal(failRes.status, 502);
      assert.ok(failBody.includes('Your note could not be submitted. Please try again later.'));
      assert.ok(!failBody.includes('gmail.com'));

      // 4. Restricted source/env paths blocked
      const secretRes = await fetch(`${baseUrl}/server/feedbackMailer.ts`);
      assert.equal(secretRes.status, 404);
      const envRes = await fetch(`${baseUrl}/.env`);
      assert.equal(envRes.status, 404);
    }
  );
});
