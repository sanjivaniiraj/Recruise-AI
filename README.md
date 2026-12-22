# Recruise AI

An explainable resume-to-role matching workbench for job seekers. Paste a resume and a job description to get a transparent fit score, matched skills, missing requirements, and concrete improvement suggestions.

## Why this project

Recruise AI demonstrates practical product engineering: a responsive Next.js interface, deterministic text analysis, explainable scoring, input validation, and a deployable Vercel setup. It is designed as a decision-support tool, not an automated hiring decision system.

## Features

- Resume and job-description analysis in the browser
- Explainable match score with category breakdown
- Matched and missing skills with evidence snippets
- Actionable resume improvement suggestions
- Sample inputs and privacy-first local processing

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run lint
npm run build
```

## Scoring approach

The current engine combines weighted skill coverage, phrase overlap, and evidence checks. It is intentionally transparent and reproducible; it does not claim to understand candidate quality or predict hiring outcomes. The score is a writing aid only.

## Privacy

Analysis runs in the browser. Text is not sent to a server or stored by this application.

## Tech stack

- Next.js App Router
- React + TypeScript
- CSS with responsive design
- Vercel deployment

## Roadmap

- Add optional embedding-based semantic matching
- Add exportable analysis reports
- Add unit tests for the scoring engine
- Add saved job comparisons with explicit user consent

## Disclaimer

This tool supports resume editing and job-description review. It must not be used as the sole basis for hiring or employment decisions.