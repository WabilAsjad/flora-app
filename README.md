# 🌿 Flora — Your financial confidence coach

A warm, judgment-free AI financial coach for young women.
Built with Next.js + Anthropic API.

---

## Setup (takes ~10 minutes)

### 1. Clone and install

```bash
git clone <your-repo-url>
cd flora-app
npm install
```

### 2. Add your Anthropic API key

```bash
cp .env.local.example .env.local
```

Open `.env.local` and replace `your_api_key_here` with your real key.
Get one at: https://console.anthropic.com

> ⚠️ Never commit `.env.local` — it's in `.gitignore` to protect you.

### 3. Run locally

```bash
npm run dev
```

Open http://localhost:3000 — Flora is live.

---

## Deploy to Vercel (free, ~5 minutes)

1. Push your code to GitHub
2. Go to https://vercel.com and import your repo
3. Under **Environment Variables**, add:
   - `ANTHROPIC_API_KEY` = your key from console.anthropic.com
4. Click Deploy

Vercel gives you a free URL like `flora-app.vercel.app`.
Buy a custom domain (e.g. `heyflora.app`) and connect it in Vercel's dashboard.

---

## Project structure

```
src/
  app/
    page.tsx          ← Landing page
    layout.tsx        ← Root layout + fonts
    globals.css       ← Global styles
    chat/
      page.tsx        ← Chat interface
    api/
      chat/
        route.ts      ← Secure API route (keeps your key server-side)
```

---

## Customizing Flora

Flora's personality and expertise live in `src/app/api/chat/route.ts` in the `FLORA_SYSTEM` constant.
Edit it to adjust her tone, topics, or knowledge.

---

## Cost management

- Each message costs ~$0.002–0.005 with Claude claude-opus-4-5
- The API route limits conversation history to 20 messages to control costs
- Set usage limits at https://console.anthropic.com/settings/limits

---

## Tech stack

- **Next.js 14** (App Router)
- **Tailwind CSS** for styling
- **Anthropic SDK** for AI
- **Vercel** for hosting (recommended)
- **DM Serif Display + DM Sans** for typography

---

Built with care 🌿
