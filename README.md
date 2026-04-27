# Business Pain-Point Explorer

A minimal Next.js app for learning frontend AI integration.

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:

- Copy `client/.env.local.example` to `client/.env.local`
- Set:
  - `OPENAI_API_KEY=...`

3. Run app:

```bash
npm run dev
```

4. Open:

- <http://localhost:3000>

## How it works

- UI in `client/src/app/page.tsx`
- API route in `client/src/app/api/chat/route.ts`
- Frontend sends `fetch("/api/chat")`, route calls OpenAI, returns output.
