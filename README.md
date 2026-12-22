# Recruise

**Resume evidence, not guesswork.**

Recruise compares a resume with a target job description and creates an evidence-linked review. It identifies what the document demonstrates, what is only partially supported, and what is not shown.

It deliberately does **not** generate a candidate score, hiring probability, ranking, or pass/fail recommendation. "Not shown" means only that the submitted resume does not demonstrate a requirement.

## Architecture

```text
Next.js App Router (React + TypeScript)
       -> POST /api/analyze
       -> Zod request validation and input limits
       -> Vercel AI SDK 7 / AI Gateway
       -> structured model output validated by Zod
       -> evidence verification (quotes must exist in source text)
       -> typed report rendered in the browser
```

## Stack

- Next.js 16, React 19, TypeScript
- Tailwind CSS 4
- Vercel AI SDK 7 + AI Gateway
- Google Gemini 3.8 Flash through AI Gateway
- Zod for request and model-output validation
- Vitest for evidence-verification tests
- GitHub Actions for quality checks
- Vercel for deployment

## Run locally

Requires Node.js 22+.

```bash
npm install
cp .env.example .env.local
```

Create an AI Gateway key in Vercel and add it to `.env.local`:

```env
AI_GATEWAY_API_KEY=your_key_here
```

Then run `npm run dev` and open http://localhost:3000.

## Checks

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Privacy and limitations

- No account, database, or resume storage is implemented.
- Text is sent to the configured AI provider only when the user clicks Review.
- Do not submit information you are not comfortable sharing with that provider.
- The server verifies quoted evidence against the source text, but AI explanations can still be incomplete or wrong. Review every finding.
- This is a writing and preparation aid, not an applicant-tracking system or hiring decision tool.
- PDF/DOCX parsing and saved workspaces are not yet implemented; use paste or import a plain-text/Markdown file.

## Roadmap

1. PDF/DOCX extraction with local parsing and preview before submission.
2. Semantic retrieval and a measured evaluation set.
3. Exportable source-linked report.
4. Opt-in encrypted workspaces with explicit retention and deletion controls.

## License

MIT.