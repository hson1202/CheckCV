# RoastMyCV

Brutal AI resume feedback for software engineers. Upload a PDF → get destroyed → unlock a full rewrite for $9.

**Stack**: Next.js 16 · Tailwind CSS · shadcn/ui · Supabase · Gemini 2.0 Flash · LemonSqueezy · Vercel

---

## Setup (10 minutes)

### 1. Clone & install

```bash
git clone <your-repo>
cd roastmycv
npm install
```

### 2. Get your API keys

| Service | Where to get it | Cost |
|---------|----------------|------|
| **Gemini API** | [aistudio.google.com](https://aistudio.google.com/) | Free tier available |
| **Supabase** | [supabase.com](https://supabase.com/) | Free |
| **LemonSqueezy** | [app.lemonsqueezy.com](https://app.lemonsqueezy.com/) | 5% + $0.50/sale |

### 3. Configure environment variables

Copy `.env.example` to `.env.local` and fill in all values:

```bash
cp .env.example .env.local
```

### 4. Set up Supabase database

1. Create a new Supabase project
2. Go to SQL Editor
3. Run the contents of `src/lib/supabase-schema.sql`

### 5. Set up LemonSqueezy

1. Create a store
2. Create a product: **"RoastMyCV Full Rewrite"** at **$9**
3. Copy the Store ID and Product Variant ID to `.env.local`
4. Go to Settings → Webhooks → Add webhook:
   - URL: `https://yourdomain.com/api/webhook/lemon`
   - Events: `order_created`
   - Copy the signing secret to `LEMONSQUEEZY_WEBHOOK_SECRET`

### 6. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Add all environment variables in the Vercel dashboard under Settings → Environment Variables.

After deploying, update `NEXT_PUBLIC_APP_URL` to your production URL.

---

## Launch checklist

- [ ] Supabase database set up
- [ ] All env vars configured in Vercel
- [ ] LemonSqueezy webhook pointing to production URL
- [ ] Test full flow: upload PDF → see roast → pay → download PDF
- [ ] Post on Reddit r/cscareerquestions
- [ ] Submit to Product Hunt (Tuesday 12:01 AM PST)

---

## Go-to-market templates

### Reddit post (r/cscareerquestions)

> **Title**: I built a free tool that roasts your resume like a brutal FAANG recruiter
>
> **Body**: After watching a friend get rejected from 40+ applications with a resume that was, frankly, terrible — I built RoastMyCV.
>
> You upload your PDF, and an AI trained on FAANG recruiter standards tears it apart section by section. No sugarcoating. Then it rewrites it.
>
> Free to try. The roast is free. The full rewrite + PDF download is $9.
>
> Link: [roastmycv.com](https://roastmycv.com)
>
> Happy to answer questions about what I built it with (Next.js + Gemini 2.0 Flash).

### Product Hunt tagline

> "Upload your resume. Get destroyed. Land the job."

---

## Cost breakdown (at scale)

- Vercel hosting: **$0** (free tier)  
- Supabase DB: **$0** (free tier, 500MB)  
- Gemini 2.0 Flash: **~$0.001/user** ($0.10/1M input tokens)  
- 1,000 users/month = **~$1 in API costs**
