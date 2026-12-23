<p align="center">
  <img src="public/logo.png" alt="Shuroq" width="180" />
</p>

<h1 align="center">Shuroq — Engineering for what's next</h1>

<p align="center">
  The marketing and product website for <strong>Shuroq</strong>, a technology-services and
  digital-engineering company. Built with Next.js 16, React 19 and Tailwind CSS 4.
</p>

<p align="center">
  <a href="https://shuroq-web-version-2-109374193088.asia-south1.run.app"><strong>Live site (Cloud Run)</strong></a>
  ·
  <a href="https://shuroq.vercel.app"><strong>Vercel production</strong></a>
  ·
  <a href="https://shuroq064-a.github.io/"><strong>GitHub Pages mirror</strong></a>
  ·
  <a href="https://github.com/imranshuroq/Shuroq-web-version-2"><strong>GitHub repository</strong></a>
</p>

---

## What is Shuroq?

Shuroq helps teams build cloud-native products, modern platforms and resilient
software. This repository is the public website: service pages, product pages,
the Shuroq Way, resources, careers, contact and an AI assistant — with a
monochrome editorial design system, motion, dark mode and four languages.

**Highlights**

- **Service pages** — Product Engineering, Cloud Native, Platform Engineering,
  DevSecOps, CI/CD & Dev Experience, SRE Consultancy, Data & Analytics,
  Kubernetes Services, Observability and Automation.
- **Product pages** — [ShuroqX](https://shuroq-web-version-2-109374193088.asia-south1.run.app/shuroqx) and Rise.
- **Company pages** — About Us, Careers, The Shuroq Way, Contact.
- **Resources** — Blogs, Events and Skill Rubrics.
- **Shuroq AI Assistant** — streaming chat powered by Cloudflare Workers AI
  (`POST /api/assistant`).
- **Internationalisation** — English, Arabic (RTL), Chinese and French, with a
  language switcher and per-page translations.
- **Design & motion** — custom editorial design system, light/dark themes,
  Framer Motion, GSAP, Lenis smooth scroll, WebGPU word flare and animated brand
  footer. Responsive from 320px upwards.
- **SEO & sharing** — per-route metadata, semantic headings and accessible landmarks.

---

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 16.4](https://nextjs.org) (App Router, Turbopack) |
| UI | React 19, Tailwind CSS 4, CSS Modules |
| Language | TypeScript 5 |
| Motion | Framer Motion / Motion, GSAP, Lenis, Swiper |
| Primitives | Radix UI, Lucide, Hugeicons, class-variance-authority |
| Fonts | `next/font` + Fontsource (Manrope, Caveat) |
| AI | Cloudflare Workers AI (streaming SSE) |
| Hosting | Cloud Run (primary), Vercel, GitHub Pages (static export) |
| Tooling | ESLint 9, TypeScript, custom Node check scripts |

---

## Getting started

### Prerequisites

- Node.js 20.9+ (Node 22 or 24 recommended)
- npm

### Local development

```bash
git clone https://github.com/imranshuroq/Shuroq-web-version-2.git
cd Shuroq-web-version-2
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open **http://localhost:3000**.

For the Cloud Run / production build:

```bash
npm run build
npm run start
```

### Environment variables

Create `.env.local` in the project root (never commit it):

| Variable | Required | Purpose |
| --- | --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | AI assistant | Cloudflare account that runs Workers AI |
| `CLOUDFLARE_API_TOKEN` | AI assistant | Workers AI API token with account permissions |
| `PAGES_EXPORT` | Static mirror only | Set to `1` to build a static export for GitHub Pages |
| `NEXT_PUBLIC_BASE_PATH` | Sub-path deploys only | Base path when hosted under a prefix |

Without the Cloudflare credentials the rest of the site works normally; the
assistant returns a `503` until they are configured.

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server (Turbopack) on port 3000 |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run check:i18n` | Verify translation coverage for every page |
| `npm run check:assistant` | Run all assistant checks (markdown, leak guard, stream, chat store, context) |
| `npm run build:pages` | Build the static export for GitHub Pages |
| `npm run publish:pages` | Publish the static export to GitHub Pages |

---

## Project structure

```text
app/
  page.tsx                  Home page
  layout.tsx                Root layout, metadata, theme provider
  globals.css               Design tokens and shared styles
  api/assistant/            Streaming AI assistant endpoint
  api/contact/              Contact endpoint
  about/ careers/ contact/  Company pages
  product-engineering/      Cloud Native, platform, SRE, DevSecOps, data, automation
  shuroqx/ rise/            Product pages
  blogs/ events/ skill-rubrics/
components/
  nav/                      Site navigation + mobile menu
  i18n/                     Language provider, switcher and page copy
  home/ marketplace/        Page sections
  unlumen-ui/ motion-lexicon/ design-master/  Motion and interactive blocks
  arc/ brand/ hero/ ui/     Shared chrome and primitives
public/                     Static assets, legacy pages and media
scripts/                    Build, publish, i18n and assistant checks
```

---

## Internationalisation

The site ships in **English (`en`)**, **Arabic (`ar`, RTL)**, **Chinese (`zh`)** and
**French (`fr`)**. Page copy lives in `components/i18n/pages/`; shared navigation,
footer and UI strings live in `components/i18n/translations.ts`. The language
provider persists the visitor's choice and updates `<html lang>` / `<html dir>`.

Before pushing a copy change, run:

```bash
npm run check:i18n
```

---

## AI assistant

The chat widget on the home page streams answers from `POST /api/assistant`.

- Request body: `{ "messages": [{ "role": "user", "content": "..." }] }`
- Response: `text/event-stream` with `data: {"delta":"..."}` chunks and a final
  `data: [DONE]`.
- Limits are enforced server-side (message count, message length and request size).
- On Cloud Run the route accepts the forwarded host/proto origin so the browser
  `Origin` header is validated correctly behind Google's proxy.

Run the assistant test suite with `npm run check:assistant`.

---

## Deployment

| Environment | URL | Source |
| --- | --- | --- |
| **Production — Google Cloud Run** | https://shuroq-web-version-2-109374193088.asia-south1.run.app | `imranshuroq/Shuroq-web-version-2`, branch `Shuroq-web-version-2` |
| Vercel production | https://shuroq.vercel.app | `shuroq064-a/Shuroq-website`, branch `main` |
| GitHub Pages mirror | https://shuroq064-a.github.io/ | `shuroq064-a/shuroq064-a.github.io` |

The Cloud Run service (`shuroq-web-version-2`, region `asia-south1`) builds from
the repository `Dockerfile` and reads `CLOUDFLARE_ACCOUNT_ID` and
`CLOUDFLARE_API_TOKEN` from Secret Manager.

Full runbooks, account details and recovery steps:

- [`imrangihub.md`](imrangihub.md) — repository map and Cloud Run redeploy runbook
- [`DEPLOYMENT.md`](DEPLOYMENT.md) — Vercel, GitHub Pages and push workflow
- [`DESIGN.md`](DESIGN.md) — design system source of truth

---

## Links & contact

**Shuroq**

- Website (Cloud Run): https://shuroq-web-version-2-109374193088.asia-south1.run.app
- Website (Vercel): https://shuroq.vercel.app
- Website (GitHub Pages): https://shuroq064-a.github.io/
- General enquiries: **contact@shuroq.com**
- Careers / resumes: **hr-team@shuroq.com**

**Social**

- Instagram: https://instagram.com/shuroq_tech
- LinkedIn: https://www.linkedin.com/company/shuroq/
- GitHub (org): https://github.com/Shuroq-Tech

**Repositories**

- Shuroq Web Version 2 (this repo): https://github.com/imranshuroq/Shuroq-web-version-2
- Shuroq Web Version 1: https://github.com/imranshuroq/Shuroq-web-version-1
- Shuroq Website: https://github.com/shuroq064-a/Shuroq-website
- Static website (legacy): https://github.com/shuroq064-a/shuroq-static-website

---

<p align="center"><sub>© Shuroq. All rights reserved.</sub></p>
