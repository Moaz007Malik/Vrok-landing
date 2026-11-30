# Vrok Landing

**Marketing site and account portal for Vrok — publish from disk, keep the files local.**

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-00ffc6?style=for-the-badge&logo=nextdotjs&logoColor=00ffc6&labelColor=0d1117" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-00ffc6?style=for-the-badge&logo=react&logoColor=00ffc6&labelColor=0d1117" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-00ffc6?style=for-the-badge&logo=typescript&logoColor=00ffc6&labelColor=0d1117" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-00ffc6?style=for-the-badge&logo=tailwindcss&logoColor=00ffc6&labelColor=0d1117" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Three.js-3D-00ffc6?style=for-the-badge&logo=threedotjs&logoColor=00ffc6&labelColor=0d1117" alt="Three.js" />
</p>

## Overview

This repository is the Next.js website for **Vrok**: a desktop multi-platform publisher whose pitch is that videos stay on your machine while the cloud handles accounts, licenses, and OAuth. The site covers marketing, signup, downloads, and a signed-in account area. The desktop app and the backend API live elsewhere — this project talks to an API base URL you configure.

## Features

What this repo implements:

- **Landing experience** — hero, product pillars, and a scroll-driven 3D field (`ScrollMorphField` + Three.js / Framer Motion)
- **Product pages** — Features, Pricing (plans loaded from the API), Docs, FAQ, Blog, About, Downloads
- **Downloads** — Windows, macOS, and Linux installer links from environment variables (or a fallback manifest), with OS detection
- **Auth and onboarding** — login, register, request-access, and a multi-step signup (account → agreement → workspace) plus a welcome page
- **Account portal** — account home, plan, integrations, invoices, and referrals (session stored in the browser)
- **Support and legal** — support, contact, terms, and privacy
- **Shared contracts** — vendored `@social-publisher/shared` types and API contracts used by the landing client

The marketing copy describes a local-first desktop queue for YouTube, Facebook, Instagram, TikTok, X, LinkedIn, Threads, and Pinterest, including folder watching and manual (non-Stripe) license grants. Those product behaviors are not implemented in this repo.

## Tech stack

| Area | Technology |
|------|------------|
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS 4, Radix UI, Lucide |
| Motion / 3D | Framer Motion, Three.js |
| Language | TypeScript |
| Shared package | `@social-publisher/shared` (`vendor/shared`) |
| Deploy | Vercel (`vercel.json` builds the shared package, then the site) |

## Project structure

```
├── src/app/                 # App Router pages (marketing, auth, account)
├── src/components/          # Shell, auth, 3D field, UI primitives
├── src/lib/                 # API client, session, download URL helpers
├── public/3d/               # 3D assets
├── vendor/shared/           # Shared types and API contracts
├── .env.example
├── next.config.mjs
└── vercel.json
```

## Getting started

The shared package is imported from `dist/`, which is not committed. Build it first.

```bash
npm install
npm run build --prefix vendor/shared
cp .env.example .env.local
npm run dev
```

The dev server listens on [http://localhost:3000](http://localhost:3000).

```bash
npm run typecheck
npm run lint
npm run build
npm start
```

Account, pricing, and signup flows need a running API at `NEXT_PUBLIC_API_URL`. That API is not part of this repository.

## Environment variables

Copy `.env.example` to `.env.local`. Names only — set values locally or on the host. Never commit secrets.

| Name | Used for |
|------|----------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL |
| `NEXT_PUBLIC_SITE_URL` | Metadata base URL (used in `layout.tsx`; not listed in `.env.example`) |
| `NEXT_PUBLIC_ADMIN_CONTACT_EMAIL` | Admin / contact email |
| `NEXT_PUBLIC_SALES_EMAIL` | Sales email |
| `NEXT_PUBLIC_DOWNLOAD_WINDOWS_URL` | Windows installer URL |
| `NEXT_PUBLIC_APP_DOWNLOAD_URL` | Fallback primary (usually Windows) download URL |
| `NEXT_PUBLIC_DOWNLOAD_MAC_URL` | macOS installer URL |
| `NEXT_PUBLIC_DOWNLOAD_LINUX_URL` | Linux installer URL |
| `NEXT_PUBLIC_APP_VERSION` | Optional version label on the downloads page |

## Author

**Moaz Munawar**

- Portfolio: [moazmalik.com](https://moazmalik.com)
- GitHub: [@Moaz007Malik](https://github.com/Moaz007Malik)
- LinkedIn: [linkedin.com/in/moaz-munawar](https://www.linkedin.com/in/moaz-munawar/)
