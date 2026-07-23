<div align="center">

# ATS CV Builder

**A privacy-first resume builder with live preview, explainable ATS guidance, and client-side PDF and LaTeX export.**

[Open the application](https://cvats-generator.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js-120B0A?style=flat-square&logo=nextdotjs&logoColor=FFF7ED)
![TypeScript](https://img.shields.io/badge/TypeScript-120B0A?style=flat-square&logo=typescript&logoColor=5EEAD4)
![Privacy first](https://img.shields.io/badge/Privacy-Client_Side-120B0A?style=flat-square&logo=shield&logoColor=FF7A59)
![PDF and LaTeX](https://img.shields.io/badge/Export-PDF_%2B_LaTeX-120B0A?style=flat-square&logo=latex&logoColor=F6C453)

</div>

![ATS CV Builder preview](docs/preview.png)

## The product problem

Job seekers often move between disconnected editors, generic ATS checkers, PDF converters, and LaTeX templates. That creates formatting drift and encourages users to upload sensitive resume data to multiple services.

ATS CV Builder combines editing, preview, guidance, and export in one browser-only workflow.

## Product evidence

| Capability | Implementation |
|---|---|
| ATS-safe layouts | 3 single-column templates |
| Resume privacy | No backend or database |
| Export formats | Vector PDF · LaTeX · JSON backup |
| Interface languages | Indonesian · English |
| Persistence | Browser `localStorage` |
| ATS explanation | Keyword match + format/content checklist |

## Application architecture

```mermaid
flowchart LR
    A["Resume editor"] --> B["Zustand client state"]
    B --> C["Live React PDF preview"]
    B --> D["ATS scoring engine"]
    B --> E["LaTeX generator"]
    B --> F["JSON import/export"]
    C --> G["Downloadable PDF"]
    D --> H["Matched and missing terms"]
    E --> I["Overleaf-ready .tex"]
    B -. autosave .-> J["Browser localStorage"]
```

No resume content is sent to an application server. Rendering, scoring, storage, and export all happen in the user's browser.

## What the application delivers

- Live, selectable-text PDF preview.
- Classic, modern, and compact single-column templates.
- Instant PDF download through `@react-pdf/renderer`.
- LaTeX generation for Overleaf workflows.
- ATS-oriented keyword and structure feedback.
- Matched and missing keyword explanations.
- Template, typography, and accent controls.
- JSON backup and restore.
- Automatic local saving.
- Instant Indonesian/English switching.

## ATS scoring model

The guidance combines two transparent components:

| Component | Weight | Purpose |
|---|---:|---|
| Keyword alignment | 60% | Compares meaningful job-description terms with resume content |
| Format and content checks | 40% | Reviews contact data, structure, quantified bullets, action verbs, and essential sections |

The result is a practical editing aid, not a claim to reproduce any specific employer's applicant-tracking system.

## Product decisions

- **Single-column templates:** reduce parsing ambiguity for common ATS systems.
- **Standard PDF fonts:** keep generated files consistent without remote font loading.
- **Client-only state:** protects personal information and removes backend dependencies.
- **Explainable feedback:** shows why a score changes instead of returning only a number.
- **Dual export:** supports both immediate applications and LaTeX-based editing.

## Run locally

Requires Node.js 18.18 or newer.

```bash
git clone https://github.com/akbaralqahri/CVATSGenerator.git
cd CVATSGenerator
npm ci
npm run dev
```

Open `http://localhost:3000`.

Useful checks:

```bash
npm run lint
npm run build
```

## Technology choices

| Layer | Technology |
|---|---|
| Framework | Next.js 14 App Router |
| Language | TypeScript |
| UI | React · Tailwind CSS |
| State | Zustand with persistence |
| PDF | `@react-pdf/renderer` |
| Icons | Lucide React |
| Deployment | Vercel |

## Repository map

```text
app/                 Next.js routes, metadata, and global styles
components/          editor, preview, ATS, design, and export interfaces
components/pdf/      resume document variants
lib/store.ts         client state and autosave
lib/atsScore.ts      explainable ATS guidance
lib/latexGenerator.ts
lib/i18n.ts          Indonesian and English interface strings
```

## Privacy and limitations

- Resume content remains in the browser unless the user explicitly exports it.
- Clearing browser storage or choosing “Clear all” removes locally saved content.
- The ATS score is heuristic guidance; real ATS implementations and recruiter workflows vary.
- Users should include job-description terminology only when it truthfully describes their experience.

---

Built by [Muhammad Ali Akbar Al-Qahri](https://github.com/akbaralqahri) as a product-engineering case study for useful, explainable, and privacy-conscious career tooling.
