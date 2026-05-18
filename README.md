# Solar Home Solutions

A marketing website for a solar business with a home consultation booking form. When someone books a consultation, you receive an email notification via [Resend](https://resend.com).

## Features

- Responsive landing page (hero, benefits, how it works)
- Consultation booking form with validation
- Email notifications to your inbox on each booking
- Honeypot spam protection and rate limiting

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- A free [Resend](https://resend.com) account

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure Resend

1. Sign up at [resend.com](https://resend.com)
2. Go to **API Keys** and create a new key
3. Copy `.env.example` to `.env.local`:

```bash
copy .env.example .env.local
```

4. Edit `.env.local` and paste your API key:

```env
RESEND_API_KEY=re_your_actual_key
NOTIFICATION_EMAIL=jatingupta291103@gmail.com
```

> **Note:** On the free tier, emails are sent from `onboarding@resend.dev`. To use your own domain, verify it in the Resend dashboard.

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), scroll to the consultation form, and submit a test booking. Check `jatingupta291103@gmail.com` for the notification email.

## Deploy to Vercel

1. Push this project to GitHub
2. Import the repo on [vercel.com](https://vercel.com)
3. Add environment variables in project settings:
   - `RESEND_API_KEY`
   - `NOTIFICATION_EMAIL`
4. Deploy

## Project structure

```
app/
  api/consultation/route.ts   # Handles form submissions & sends email
  page.tsx                    # Main landing page
components/
  ConsultationForm.tsx        # Booking form
  Header.tsx, Hero.tsx, ...   # Page sections
lib/
  validation.ts               # Zod schema
  resend.ts                   # Email template helper
  rate-limit.ts               # Simple in-memory rate limiter
```

## Test checklist

- [ ] Form shows validation errors for empty required fields
- [ ] Successful submission shows thank-you message
- [ ] Email arrives at `jatingupta291103@gmail.com` with all form details
- [ ] Honeypot field (hidden) blocks bot submissions silently
