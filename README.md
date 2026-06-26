# ATS CV Builder

A modern, **ATS-friendly resume/CV builder** with a live preview, multiple templates, an ATS score checker, instant **PDF** download, and **LaTeX (.tex)** export for Overleaf. Built with **Next.js + React + Tailwind CSS** and ready to deploy on **Vercel**.

This is a full rewrite of the original Streamlit LaTeX generator — same idea, much more capable, and deployable as a real web app.

---

## ✨ Features

- **Live PDF preview** — your CV re-renders as you type (real, selectable text, not an image).
- **3 ATS-safe templates** — Classic (serif), Modern (accent header), Compact (fits more on one page). All single-column so applicant tracking systems parse them cleanly.
- **Instant PDF download** — generated entirely in your browser, no server, no Overleaf required.
- **LaTeX export** — download a clean `.tex` file or copy the code to paste into Overleaf, just like the original tool.
- **ATS score checker** — paste a job description and get a 0–100 match score, matched/missing keywords, a content checklist, and concrete suggestions. Runs 100% locally.
- **Design controls** — pick a template, accent color, and font size.
- **Autosave** — your work is saved to your browser automatically (localStorage). Refresh-safe.
- **Import / export** — back up or move your data as a JSON file.
- **Bilingual UI** — switch between Indonesian 🇮🇩 and English 🇬🇧 instantly.
- **Privacy-first** — nothing is ever uploaded to a server. All processing happens in your browser.

---

## 🧱 Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| State | Zustand (with `persist` for autosave) |
| PDF | `@react-pdf/renderer` (vector PDF, selectable text) |
| Icons | lucide-react |
| Deploy | Vercel |

---

## 🚀 Getting started (local)

Requires **Node.js 18.18+** (Node 20 LTS recommended).

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open the app
# http://localhost:3000
```

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build locally
npm run lint    # lint
```

---

## ▲ Deploy to Vercel

### Option A — Git (recommended)

1. Push this folder to a GitHub/GitLab/Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and **Import** the repo.
3. Vercel auto-detects Next.js. Leave the defaults:
   - **Framework Preset:** Next.js
   - **Build Command:** `next build`
   - **Output Directory:** (leave empty / default)
   - **Install Command:** `npm install`
4. Click **Deploy**. Done — you'll get a live URL.

No environment variables are required. Everything runs client-side.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

---

## 📁 Project structure

```
.
├── app/
│   ├── globals.css        # Tailwind + design tokens
│   ├── layout.tsx         # root layout, fonts, metadata
│   └── page.tsx           # renders <AppShell/>
├── components/
│   ├── AppShell.tsx       # layout, tabs, header, preview pane
│   ├── Editor.tsx         # all form sections
│   ├── DesignPanel.tsx    # template / accent / font controls
│   ├── ATSPanel.tsx       # ATS score checker UI
│   ├── Preview.tsx        # live PDF preview (client-only)
│   ├── ExportBar.tsx      # PDF / .tex / copy actions
│   ├── DataActions.tsx    # sample / clear / import / export
│   ├── LanguageToggle.tsx
│   ├── ui.tsx             # shared inputs, cards, buttons
│   └── pdf/
│       ├── ResumeDocument.tsx  # the react-pdf document (3 variants)
│       └── helpers.ts
├── lib/
│   ├── types.ts           # data model
│   ├── store.ts           # zustand store + autosave
│   ├── i18n.ts            # ID/EN strings
│   ├── useT.ts            # translation hook
│   ├── useDebounced.ts
│   ├── constants.ts       # templates, accent colors
│   ├── sampleData.ts      # sample + empty resume
│   ├── latexGenerator.ts  # ResumeData -> .tex
│   ├── atsScore.ts        # ATS scoring engine
│   └── download.ts        # file save helpers
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🧠 How the ATS score works

The checker runs fully in your browser:

1. **Keyword match (60%)** — it extracts the most frequent meaningful terms from the job description (stopwords removed), then checks how many appear in your CV. Matched and missing keywords are listed so you can fix gaps.
2. **Format & content (40%)** — a checklist of ATS best practices: valid contact info, a summary, quantified bullets, action verbs, education/skills present, concise lines, and more.

The two combine into an overall score out of 100. No data leaves your device.

> Tip: real ATS platforms vary. Use the score as guidance, and mirror the exact wording from the job post where it's truthful.

---

## 🔒 Privacy

There is no backend and no database. Your resume data is only stored locally in your browser (`localStorage`) so you don't lose your work, and it is cleared whenever you choose "Clear all". PDFs and LaTeX are generated on-device.

---

## 📝 Notes & roadmap ideas

- Templates are intentionally single-column for maximum ATS compatibility.
- Fonts use the PDF standard families (Helvetica / Times) so PDFs always render identically without external downloads.
- Possible future additions: cover-letter generator, multi-page support, more templates, optional AI bullet rewriting (would require an API key + serverless route).

---

Originally a Streamlit app by **@akbaralqahri**; rebuilt as a Next.js web app.
