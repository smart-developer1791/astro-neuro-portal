<div align="center">

# 🧠 Astro Neuro Portal

**A next-generation brain-computer interface platform built for extreme performance and aesthetics.**

[![Astro](https://img.shields.io/badge/Astro-6.1.2-FF5D01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.2.2-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Sitemap](https://img.shields.io/badge/SEO-Sitemap_Ready-67E8F9?style=for-the-badge)](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
[![Netlify](https://img.shields.io/badge/Netlify-Deploy-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://netlify.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

<br/>

*Immerse your users in a cyberpunk-inspired neuro-link environment featuring smooth Framer Motion interactions, deep dark mode aesthetics, and bleeding-edge web performance.*

</div>

---

## ✨ Highlights

- **Interactive Nodes:** React and Framer Motion powering a data-stream visual experience.
- **Glassmorphism UI:** Advanced, performance-optimized semi-transparent components.
- **Multi-page Architecture:** Beautifully routed interconnected portal views.
- **SEO First:** Automated sitemaps and dynamic OpenGraph generation.

---

## 🧭 Pages

- `/` - Main landing page (The Core)
- `/technology` - Technology overview
- `/nodes` - Network Nodes status
- `/robots.txt` - Crawler rules generated dynamically
- `/sitemap-index.xml` - Auto-generated sitemap

---

## 🛠️ Tech Stack

| Layer | Technology |
|------|------------|
| Framework | Astro |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Interactions| React & Framer Motion |
| Icons | Lucide React |
| SEO | `@astrojs/sitemap`, canonical metadata, robots.txt |
| Hosting | Static deployment ready (Netlify optimized) |

---

## 🚀 Local Development

### 📦 Install

```bash
npm install
```

### ▶️ Run dev server

```bash
npm run dev
```

### 🏗️ Build

```bash
npm run build
```

---

## 📁 Project Structure

```text
astro-neuro-portal/
├── public/
│   ├── favicon.svg
│   └── og.svg
├── src/
│   ├── components/
│   │   ├── react/
│   │   │   └── NetworkVisualizer.tsx
│   │   ├── Footer.astro
│   │   └── Header.astro
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── nodes.astro
│   │   ├── robots.txt.ts
│   │   └── technology.astro
│   └── styles/
│       └── global.css
├── .gitignore
├── astro.config.mjs
├── LICENSE
├── netlify.toml
├── package-lock.json
├── package.json
├── README.md
└── tsconfig.json
```

---

## 🌐 Deployment

### 🌐 Netlify (Recommended)

1. Push your code to GitHub
2. Connect repository to Netlify
3. Build settings are auto-configured via `netlify.toml`
4. Deploy

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

---

## 📄 License

MIT License. See `LICENSE`.
