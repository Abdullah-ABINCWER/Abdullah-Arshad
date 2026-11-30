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

test('validateAndSanitizeFeedback enforces required fields, min/max length, email syntax, and honeypot', () => {
  const missingName = validateAndSanitizeFeedback({
    name: ' ',
    email: 'visitor@example.com',
    topic: 'General Inquiry',
    message: 'Valid length message over twelve characters.',
  });
  assert.equal(missingName.valid, false);
  assert.ok(missingName.errors?.name);
  assert.equal(missingName.errors?.email, undefined);

  const invalidEmail = validateAndSanitizeFeedback({
    name: 'Visitor',
    email: 'not-an-email',
    topic: 'General Inquiry',
    message: 'Valid length message over twelve characters.',
  });
  assert.equal(invalidEmail.valid, false);
  assert.ok(invalidEmail.errors?.email);

  const emptyMessage = validateAndSanitizeFeedback({
    name: 'Visitor',
    email: 'visitor@example.com',
    topic: 'General Inquiry',
    message: '   ',
  });
  assert.equal(emptyMessage.valid, false);
  assert.ok(emptyMessage.errors?.message);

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

test('buildCollaborationEmailContent formats subject, website identity, timestamp, and escapes HTML safely', () => {
  const content = buildCollaborationEmailContent(
    {
      name: 'Ada <script>alert(1)</script>',
      email: 'ada@example.com',
      topic: 'Roblox Development',
      message: 'Let us inspect <b>Tactical FPS</b> weapon recoil curves.',
    },
    new Date('2026-11-30T14:00:00.000Z')
  );

  assert.equal(content.subject, 'New Feedback — Roblox Development');
  assert.ok(content.text.includes('Abdullah Arshad Website'));
  assert.ok(content.text.includes('Ada <script>alert(1)</script>'));
  assert.ok(content.text.includes('2026-11-30 14:00:00 UTC'));
  assert.ok(!content.html.includes('<script>'));
  assert.ok(content.html.includes('&lt;script&gt;'));
  assert.ok(content.html.includes('Website Identity'));
  assert.ok(content.html.includes('Visitor Message'));
});

test('sendCollaborationEmail fails cleanly on missing Resend config, rejected Resend calls, or thrown network exceptions', async () => {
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

  const networkFailure = await sendCollaborationEmail(
    {
      name: 'Tester',
      email: 'tester@example.com',
      topic: 'Creative Lab',
      message: 'Testing simulated network exception in Resend dispatch.',
    },
    {
      env: {
        FEEDBACK_RECIPIENT_EMAIL: 'private-owner@example.com',
        RESEND_API_KEY: 're_test_key',
        RESEND_FROM_EMAIL: 'Website <noreply@example.com>',
      },
      sendResend: async () => {
        throw new Error('ECONNRESET');
      },
    }
  );
  assert.equal(networkFailure.ok, false);
  assert.equal(networkFailure.status, 502);
  assert.equal(networkFailure.code, 'DELIVERY_FAILED');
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
  assert.equal(sent.subject, 'New Feedback — Innovation & Physics');
});

test('/api/contact enforces validation, duplicates, rate limit, provider failures, method guards, and secret non-disclosure', async () => {
  let deliverMode: 'ok' | 'unconfigured' | 'rejected' = 'ok';
  let deliverCalls = 0;
  let nowMs = 1_000_000;
  const limiter = createFeedbackRateLimiter({
    maxRequests: 3,
    duplicateCooldownMs: 60_000,
    now: () => nowMs,
  });

  await withServer(
    {
      rateLimiter: limiter,
      deliverEmail: async () => {
        deliverCalls += 1;
        if (deliverMode === 'ok') return { ok: true, status: 200, code: 'SENT' };
        if (deliverMode === 'unconfigured') return { ok: false, status: 503, code: 'NOT_CONFIGURED' };
        return { ok: false, status: 502, code: 'DELIVERY_FAILED' };
      },
    },
    async (baseUrl) => {
      // 1. Non-POST methods rejected with 405 Allow: POST
      const getRes = await fetch(`${baseUrl}/api/contact`);
      assert.equal(getRes.status, 405);
      assert.equal(getRes.headers.get('allow'), 'POST');

      // 2. Malformed JSON returns 400 JSON
      const badJsonRes = await fetch(`${baseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{invalid-json',
      });
      assert.equal(badJsonRes.status, 400);

      // 3. Invalid validation & spam honeypot never trigger email delivery
      const invalidRes = await fetch(`${baseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: '',
          email: 'bad',
          topic: 'General Inquiry',
          message: 'short',
        }),
      });
      assert.equal(invalidRes.status, 400);
      assert.equal(deliverCalls, 0);

      const honeypotRes = await fetch(`${baseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Bot',
          email: 'bot@example.com',
          topic: 'General Inquiry',
          message: 'Automated message exceeding twelve characters.',
          website: 'http://bot.example',
        }),
      });
      assert.equal(honeypotRes.status, 400);
      assert.equal(deliverCalls, 0);

      // 4. Valid submission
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
      assert.ok(!okBody.includes('RESEND'));

      // 5. Duplicate immediate submission blocked with 429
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

      // 6. Provider rejection returns 502 generic failure
      deliverMode = 'rejected';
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

      // 7. Missing configuration returns 503 generic failure
      deliverMode = 'unconfigured';
      const unconfRes = await fetch(`${baseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Taylor',
          email: 'taylor@example.com',
          topic: 'Roblox Development',
          message: 'Note about modular Luau architecture patterns.',
        }),
      });
      const unconfBody = await unconfRes.text();
      assert.equal(unconfRes.status, 503);
      assert.ok(!unconfBody.includes('RESEND'));
      assert.ok(!unconfBody.includes('gmail.com'));

      // 8. Rate-limited 4th distinct request within window returns 429
      deliverMode = 'ok';
      const rateRes = await fetch(`${baseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Morgan',
          email: 'morgan@example.com',
          topic: 'Innovation & Physics',
          message: 'Checking cyclotron resonance formula notes today.',
        }),
      });
      assert.equal(rateRes.status, 429);

      // 9. Restricted source/env paths blocked
      const secretRes = await fetch(`${baseUrl}/server/feedbackMailer.ts`);
      assert.equal(secretRes.status, 404);
      const envRes = await fetch(`${baseUrl}/.env`);
      assert.equal(envRes.status, 404);
    }
  );
});
