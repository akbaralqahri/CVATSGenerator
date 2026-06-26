import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ATS CV Builder — Resume Generator with Live Preview",
  description:
    "Build a clean, ATS-friendly CV/resume with live preview, multiple templates, an ATS score checker, instant PDF download, and LaTeX export. Free and privacy-first — your data never leaves your browser.",
  keywords: [
    "CV",
    "resume",
    "ATS",
    "resume builder",
    "CV generator",
    "LaTeX resume",
    "PDF resume",
  ],
  authors: [{ name: "akbaralqahri" }],
  openGraph: {
    title: "ATS CV Builder",
    description:
      "Build a clean, ATS-friendly CV with live preview, multiple templates, ATS scoring, and instant PDF export.",
    type: "website",
  },
};

// Applies the saved theme before first paint to avoid a flash of the wrong theme.
const noFlashTheme = `(function(){try{var s=localStorage.getItem('cv-ats-builder-v2');if(s){var t=JSON.parse(s);var th=t&&t.state&&t.state.settings&&t.state.settings.theme;if(th==='dark'){document.documentElement.classList.add('dark');}}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
