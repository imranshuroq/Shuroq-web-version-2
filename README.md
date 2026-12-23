<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/branding/brand-logo-light.png" />
    <source media="(prefers-color-scheme: light)" srcset="public/branding/brand-logo.jpg" />
    <img src="public/branding/brand-logo.jpg" alt="Shuroq — Tech Redefined" width="320" />
  </picture>
</p>

<h1 align="center">Shuroq — Engineering for what's next</h1>

<p align="center">
  The official website for <strong>Shuroq</strong>, a technology services and digital
  engineering company based in Hyderabad, India.
</p>

<p align="center">
  <a href="https://shuroq-web-version-2-109374193088.asia-south1.run.app"><strong>Visit the live site</strong></a>
</p>

---

## About Shuroq

Shuroq is a technology solutions company that helps businesses modernise their
operations and work through complex operational problems with intelligent
digital solutions.

Most teams don't come to us for technology for its own sake. They come because
manual work is piling up, deployments are slow, old infrastructure is holding
them back, their systems don't talk to each other, or reporting takes too long.
Our job is to fix the part of the business that's getting in the way — with
software, automation, cloud infrastructure and data systems that hold up over
time.

Our work is grounded in a simple belief: technology should simplify operations,
cut out inefficiencies and create value you can actually measure. We combine
technical depth with an understanding of how businesses run day to day, so what
we build doesn't just look good in a demo — it makes the operation work better.

**Our mission** is to deliver scalable, reliable, performance-driven technology
solutions that improve operational efficiency, accelerate business growth and
support long-term digital success.

**Our vision** is to be a trusted global technology partner, helping
organisations scale through intelligent automation, cloud modernisation and
business-focused digital transformation.

### What we do

- **AI & Automation** — automating repetitive workflows and decision-making
- **Cloud & DevOps** — cloud-native platforms, CI/CD and reliable infrastructure
- **Data Engineering & Analytics** — pipelines, reporting and real-time visibility
- **Enterprise Software Development** — custom applications that fit how you work
- **Scalable Digital Platforms** — systems designed to grow without breaking
- **Observability & SRE** — monitoring, reliability and incident readiness

### How we work

We start with the business problem, not the tool. Every engagement is designed
to improve efficiency, reduce manual effort and support growth. We think about
scalability, security and performance from the first conversation, and we stay
involved from strategy and architecture through deployment and support. Most of
all, we work as an ongoing partner. Systems need tuning after launch, and we are
there for it.

---

## What's on the website

This repository is the complete public site:

- Service pages for Product Engineering, Cloud Native, Platform Engineering,
  DevSecOps, CI/CD & Dev Experience, SRE Consultancy, Data & Analytics,
  Kubernetes Services, Observability and Automation.
- Product pages for **ShuroqX** and **Rise**.
- Company pages: About Us, Careers, The Shuroq Way and Contact.
- Resources: Blogs, Events and Skill Rubrics.
- **Shuroq AI Assistant** — streaming chat on the home page, powered by
  Cloudflare Workers AI.
- Four languages: English, Arabic (RTL), Chinese and French, with a language
  switcher and translated page copy.
- Light and dark themes, editorial design system, motion and responsive layouts
  from 320px upwards.

---

## Built with

| | |
| --- | --- |
| Framework | Next.js 16.4 (App Router, Turbopack) |
| UI | React 19, Tailwind CSS 4, CSS Modules |
| Language | TypeScript 5 |
| Motion | Framer Motion / Motion, GSAP, Lenis, Swiper |
| UI primitives | Radix UI, Lucide, Hugeicons, class-variance-authority |
| Fonts | `next/font` + Fontsource (Manrope, Caveat) |
| AI | Cloudflare Workers AI, streamed over SSE |
| Hosting | Google Cloud Run (primary), Vercel, GitHub Pages (static export) |
| Tooling | ESLint 9, TypeScript, Node check scripts |

---

## Clone this repository

```bash
git clone https://github.com/imranshuroq/Shuroq-web-version-2.git
cd Shuroq-web-version-2
```

---

## Scripts

Requires Node.js 20.9 or newer (Node 22 or 24 recommended) and npm. Install
dependencies with `npm install` before running the scripts below.

### Development

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Next.js dev server with Turbopack at http://localhost:3000 |
| `npm run build` | Create an optimised production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Check the codebase with ESLint |

### Quality checks

| Command | What it does |
| --- | --- |
| `npm run check:i18n` | Verify that every page has complete copy in all four languages |
| `npm run check:assistant` | Run the full assistant test suite — markdown rendering, leak guard, streaming, chat store and context handling |

### Static export (GitHub Pages)

| Command | What it does |
| --- | --- |
| `npm run build:pages` | Build the static export for GitHub Pages |
| `npm run publish:pages` | Publish the static export to the GitHub Pages repository |

---

## Deployment

| Environment | URL | Source |
| --- | --- | --- |
| Production (Cloud Run) | https://shuroq-web-version-2-109374193088.asia-south1.run.app | `imranshuroq/Shuroq-web-version-2`, branch `Shuroq-web-version-2` |
| Vercel | https://shuroq.vercel.app | `shuroq064-a/Shuroq-website`, branch `main` |
| GitHub Pages mirror | https://shuroq064-a.github.io/ | `shuroq064-a/shuroq064-a.github.io` |

The Cloud Run service (`shuroq-web-version-2`, region `asia-south1`) builds from
the repository `Dockerfile` and reads `CLOUDFLARE_ACCOUNT_ID` and
`CLOUDFLARE_API_TOKEN` from Secret Manager.

More detail, account notes and recovery steps are in [`imrangihub.md`](imrangihub.md)
(Cloud Run redeploy runbook), [`DEPLOYMENT.md`](DEPLOYMENT.md) (Vercel, GitHub
Pages and push workflow) and [`DESIGN.md`](DESIGN.md) (the design system).

---

## Get in touch

We'd rather hear about the problem you're trying to solve than send you a
brochure. Write to **contact@shuroq.com** or call **+91 89831 40094**, Monday to
Friday, 09:00–18:00 IST. We reply to messages within one business day.

For careers, send your resume to **hr-team@shuroq.com**.

**Office**

Shuroq
AWFIS, Hi-tech City, N Heights
Plot No. 38, Siddiq Nagar, Gachibowli
Hyderabad, Telangana 500081, India

You'll also find us on [Instagram](https://instagram.com/shuroq_tech) and
[LinkedIn](https://www.linkedin.com/company/shuroq/), and our code on
[GitHub](https://github.com/imranshuroq/Shuroq-web-version-2).

---

<p align="center"><sub>© Shuroq. All rights reserved.</sub></p>
