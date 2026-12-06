# mordevs-website

Single-page marketing site for mordevs (data engineering consulting). Open `index.html` via any static server (React, Babel, Tailwind and the Inter font load from CDNs; no build step).

## Design

The visual design matches https://mordevs.abacusai.app/: a dark slate theme, the Inter font, a full-screen hero background photo with a dark gradient overlay, gradient headings, glass-style cards and blurred colour glows behind each section. Images are served from `images/`. `hero-bg.webp`/`.jpg` (2400px) and `hero-bg-1280.*` are picked by the browser via `srcset`. Icons are inline [Lucide](https://lucide.dev) SVGs (ISC license) defined at the top of `App.jsx`.

## Contact form

The "Get In Touch" form POSTs JSON (`name`, `email`, `message`, plus a hidden `company` honeypot) to `/api/contact`. On Vercel, `api/contact.js` runs as a Node serverless function (no dependencies): it validates the input, silently drops honeypot submissions, and emails the message via the [Resend](https://resend.com) API with `reply_to` set to the visitor's address.

Set these environment variables in the Vercel project (Settings → Environment Variables), then redeploy:

- `RESEND_API_KEY` (required): your Resend API key. Without it the endpoint returns 500 "Email service not configured".
- `CONTACT_TO_EMAIL` (optional): the inbox that receives messages. Defaults to `steve.m.morin@gmail.com`.

Emails are sent from `onboarding@resend.dev` (Resend's test sender), which can only deliver to the email address on your Resend account. To send to any other inbox, verify your own domain in Resend and update the `from` address in `api/contact.js`.

When the site is served by a plain static server, `/api/contact` doesn't exist, so the form shows an error message. Use `vercel dev` to test it locally.
