// Vercel Node serverless function: POST /api/contact
// Sends contact-form submissions by email via Resend (https://resend.com).
// Env: RESEND_API_KEY (required), CONTACT_TO_EMAIL (optional, defaults below).

const DEFAULT_TO_EMAIL = 'steve.m.morin@gmail.com';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function parseBody(req) {
  let body = req.body;
  if (body === undefined || body === null) {
    // Body not pre-parsed: read the raw stream.
    body = await new Promise((resolve) => {
      let data = '';
      req.on('data', (chunk) => { data += chunk; });
      req.on('end', () => resolve(data));
      req.on('error', () => resolve(''));
    });
  }
  if (Buffer.isBuffer(body)) body = body.toString('utf8');
  if (typeof body === 'string') {
    try {
      body = body ? JSON.parse(body) : {};
    } catch (e) {
      return null;
    }
  }
  return body && typeof body === 'object' ? body : null;
}

function send(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { ok: false, error: 'Method not allowed' });
  }

  const body = await parseBody(req);
  if (!body) return send(res, 400, { ok: false, error: 'Invalid request body' });

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const company = typeof body.company === 'string' ? body.company.trim() : '';

  // Honeypot: bots fill the hidden field. Pretend success, send nothing.
  if (company) return send(res, 200, { ok: true });

  if (name.length < 1 || name.length > 100) {
    return send(res, 400, { ok: false, error: 'Please enter your name (up to 100 characters).' });
  }
  if (email.length > 200 || !EMAIL_RE.test(email)) {
    return send(res, 400, { ok: false, error: 'Please enter a valid email address.' });
  }
  if (message.length < 10 || message.length > 5000) {
    return send(res, 400, { ok: false, error: 'Please enter a message between 10 and 5000 characters.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
  if (!apiKey) {
    console.error('Contact form: RESEND_API_KEY is not set');
    return send(res, 500, { ok: false, error: 'Email service not configured' });
  }

  const text = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`;
  const html =
    `<h2>New inquiry via mordevs website</h2>` +
    `<p><strong>Name:</strong> ${escapeHtml(name)}</p>` +
    `<p><strong>Email:</strong> ${escapeHtml(email)}</p>` +
    `<p><strong>Message:</strong></p>` +
    `<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`;

  try {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'mordevs website <onboarding@resend.dev>',
        to: [toEmail],
        reply_to: email,
        subject: `New inquiry from ${name} via mordevs website`,
        text,
        html,
      }),
    });

    if (!resp.ok) {
      const detail = await resp.text().catch(() => '');
      console.error(`Contact form: Resend error ${resp.status}: ${detail}`);
      return send(res, 502, { ok: false, error: 'Failed to send message' });
    }
    return send(res, 200, { ok: true });
  } catch (err) {
    console.error('Contact form: Resend request failed:', err && err.message);
    return send(res, 502, { ok: false, error: 'Failed to send message' });
  }
};
