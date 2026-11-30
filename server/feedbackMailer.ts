export const ALLOWED_TOPICS = new Set<string>([
  'General Inquiry',
  'Roblox Development',
  'Innovation & Physics',
  'Creative Lab',
]);

export const MIN_NAME_LENGTH = 2;
export const MAX_NAME_LENGTH = 100;
export const MAX_EMAIL_LENGTH = 254;
export const MIN_MESSAGE_LENGTH = 12;
export const MAX_MESSAGE_LENGTH = 2500;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PRIVATE_RECIPIENT_FALLBACK = ['infoabdullah598', 'gmail.com'].join('@');

export interface SanitizedFeedback {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface FeedbackValidationOutcome {
  valid: boolean;
  data?: SanitizedFeedback;
  isSpam?: boolean;
  errors?: Partial<Record<'name' | 'email' | 'topic' | 'message', string>>;
}

export interface MailDeliveryResult {
  ok: boolean;
  status: number;
  code: 'SENT' | 'NOT_CONFIGURED' | 'DELIVERY_FAILED';
}

export interface MailDispatchPayload {
  to: string;
  from: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}

export interface MailProviderDeps {
  env?: NodeJS.ProcessEnv;
  sendResend?: (apiKey: string, payload: MailDispatchPayload) => Promise<boolean>;
}

function stripControlChars(value: string, allowNewlines = false): string {
  if (allowNewlines) {
    return value
      .replace(/\r\n?/g, '\n')
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
  }
  return value.replace(/[\r\n\u0000-\u001F\u007F]+/g, ' ').replace(/\s+/g, ' ');
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateAndSanitizeFeedback(rawBody: unknown): FeedbackValidationOutcome {
  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return { valid: false, errors: { message: 'Invalid submission payload.' } };
  }

  const record = rawBody as Record<string, unknown>;

  if (typeof record.website === 'string' && record.website.trim().length > 0) {
    return { valid: false, isSpam: true };
  }

  const rawName = typeof record.name === 'string' ? stripControlChars(record.name).trim() : '';
  const rawEmail = typeof record.email === 'string' ? stripControlChars(record.email).trim() : '';
  const rawTopic = typeof record.topic === 'string' ? stripControlChars(record.topic).trim() : '';
  const rawMessage =
    typeof record.message === 'string' ? stripControlChars(record.message, true).trim() : '';

  const errors: Partial<Record<'name' | 'email' | 'topic' | 'message', string>> = {};

  if (rawName.length < MIN_NAME_LENGTH || rawName.length > MAX_NAME_LENGTH) {
    errors.name = `Please enter between ${MIN_NAME_LENGTH} and ${MAX_NAME_LENGTH} characters for your name.`;
  }

  if (
    rawEmail.length === 0 ||
    rawEmail.length > MAX_EMAIL_LENGTH ||
    !EMAIL_PATTERN.test(rawEmail)
  ) {
    errors.email = 'Please enter a valid reply email address.';
  }

  if (!ALLOWED_TOPICS.has(rawTopic)) {
    errors.topic = 'Please select a valid topic.';
  }

  if (rawMessage.length < MIN_MESSAGE_LENGTH || rawMessage.length > MAX_MESSAGE_LENGTH) {
    errors.message = `Please enter a message between ${MIN_MESSAGE_LENGTH} and ${MAX_MESSAGE_LENGTH} characters.`;
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      name: rawName,
      email: rawEmail,
      topic: rawTopic,
      message: rawMessage,
    },
  };
}

export function buildCollaborationEmailContent(
  data: SanitizedFeedback,
  submittedAt: Date = new Date()
): { subject: string; text: string; html: string } {
  const safeTopic = stripControlChars(data.topic).trim();
  const safeName = stripControlChars(data.name).trim();
  const safeEmail = stripControlChars(data.email).trim();
  const safeMessage = stripControlChars(data.message, true).trim();
  const timestamp = submittedAt.toISOString().replace('T', ' ').replace(/\.\d+Z$/, ' UTC');

  const subject = `New Feedback — ${safeTopic}`;

  const text = [
    'Abdullah Arshad Website · New Feedback Submission',
    '--------------------------------------------------',
    `Selected Topic: ${safeTopic}`,
    `Visitor Name:   ${safeName}`,
    `Reply Email:    ${safeEmail}`,
    `Submitted At:   ${timestamp}`,
    '',
    'Message:',
    safeMessage,
    '',
    '--------------------------------------------------',
    'Sent via the private Feedback & Contact form.',
  ].join('\n');

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#101923;color:#F0F2F4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background-color:#0B1118;border:1px solid #354452;">
      <tr>
        <td style="padding:24px 28px;border-bottom:1px solid #354452;border-top:2px solid #477DFF;">
          <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#72C9E8;">Abdullah Arshad Website</p>
          <h1 style="margin:0;font-size:20px;line-height:1.3;color:#F0F2F4;">New Feedback — ${escapeHtml(safeTopic)}</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;">
            <tr>
              <td style="padding:8px 0;color:#A8B1BB;width:140px;vertical-align:top;border-bottom:1px solid #151B22;">Website Identity</td>
              <td style="padding:8px 0;color:#F0F2F4;border-bottom:1px solid #151B22;">Abdullah Arshad</td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#A8B1BB;vertical-align:top;border-bottom:1px solid #151B22;">Selected Topic</td>
              <td style="padding:8px 0;color:#72C9E8;font-weight:600;border-bottom:1px solid #151B22;">${escapeHtml(safeTopic)}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#A8B1BB;vertical-align:top;border-bottom:1px solid #151B22;">Visitor Name</td>
              <td style="padding:8px 0;color:#F0F2F4;font-weight:600;border-bottom:1px solid #151B22;">${escapeHtml(safeName)}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#A8B1BB;vertical-align:top;border-bottom:1px solid #151B22;">Reply Email</td>
              <td style="padding:8px 0;color:#72C9E8;border-bottom:1px solid #151B22;word-break:break-all;">${escapeHtml(safeEmail)}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#A8B1BB;vertical-align:top;">Submitted At</td>
              <td style="padding:8px 0;color:#A8B1BB;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;">${escapeHtml(timestamp)}</td>
            </tr>
          </table>
          <div style="margin-top:20px;padding:18px;background-color:#151B22;border:1px solid #354452;">
            <p style="margin:0 0 10px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#72C9E8;">Visitor Message</p>
            <p style="margin:0;font-size:14px;line-height:1.7;color:#F0F2F4;white-space:pre-wrap;word-break:break-word;">${escapeHtml(safeMessage)}</p>
          </div>
          <p style="margin:16px 0 0;font-size:12px;color:#A8B1BB;">Replying directly to this email addresses <span style="color:#F0F2F4;">${escapeHtml(safeEmail)}</span>.</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}

async function defaultSendResend(
  apiKey: string,
  payload: MailDispatchPayload
): Promise<boolean> {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: payload.from,
      to: [payload.to],
      reply_to: payload.replyTo,
      subject: payload.subject,
      text: payload.text,
      html: payload.html,
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    return false;
  }

  const parsed = (await response.json().catch(() => null)) as { id?: unknown } | null;
  return Boolean(parsed && typeof parsed.id === 'string' && parsed.id.length > 0);
}

export async function sendCollaborationEmail(
  data: SanitizedFeedback,
  deps: MailProviderDeps = {}
): Promise<MailDeliveryResult> {
  const env = deps.env ?? process.env;
  const recipient = (env.FEEDBACK_RECIPIENT_EMAIL ?? '').trim() || PRIVATE_RECIPIENT_FALLBACK;
  const resendApiKey = (env.RESEND_API_KEY ?? '').trim();
  const resendFrom = (env.RESEND_FROM_EMAIL ?? '').trim();

  if (!EMAIL_PATTERN.test(recipient) || !resendApiKey || !resendFrom) {
    return { ok: false, status: 503, code: 'NOT_CONFIGURED' };
  }

  const { subject, text, html } = buildCollaborationEmailContent(data);
  const replyTo = data.email;

  try {
    const accepted = await (deps.sendResend ?? defaultSendResend)(resendApiKey, {
      to: recipient,
      from: resendFrom,
      replyTo,
      subject,
      text,
      html,
    });
    return accepted
      ? { ok: true, status: 200, code: 'SENT' }
      : { ok: false, status: 502, code: 'DELIVERY_FAILED' };
  } catch {
    return { ok: false, status: 502, code: 'DELIVERY_FAILED' };
  }
}
