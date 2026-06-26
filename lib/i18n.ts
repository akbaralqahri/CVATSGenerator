import type { Lang } from "./types";

// Flat translation dictionary. Keep keys identical across languages.
export const STRINGS = {
  en: {
    appTitle: "ATS CV Builder",
    appTagline: "Build a clean, ATS-ready resume in minutes.",

    // Top bar / actions
    sample: "Load sample",
    reset: "Clear all",
    importJson: "Import",
    exportJson: "Export data",
    downloadPdf: "Download PDF",
    downloadTex: "Download .tex",
    copyTex: "Copy LaTeX",
    copied: "Copied!",
    saved: "Saved",
    savedHint: "Auto-saved in this browser",
    lightMode: "Light",
    darkMode: "Dark",
    toggleTheme: "Toggle theme",

    // Tabs
    tabEditor: "Editor",
    tabDesign: "Design",
    tabAts: "ATS Check",
    tabPreview: "Preview",

    // Sections
    secBasics: "Basic information",
    secSummary: "Professional summary",
    secEducation: "Education",
    secExperience: "Work experience",
    secProjects: "Projects",
    secAchievements: "Achievements",
    secSkills: "Skills",
    secCertifications: "Certifications",
    secLanguages: "Languages",

    // Fields
    fName: "Full name",
    fTitle: "Title / target role",
    fEmail: "Email",
    fPhone: "Phone",
    fLocation: "Location",
    fLinkedin: "LinkedIn URL",
    fPortfolio: "Portfolio / website",
    fGithub: "GitHub URL",
    fSummary: "Summary",
    fDegree: "Degree",
    fInstitution: "Institution",
    fGpa: "GPA (optional)",
    fPeriod: "Period",
    fDetails: "Details (one per line, optional)",
    fPosition: "Position",
    fCompany: "Company",
    fResponsibilities: "Responsibilities & impact (one bullet per line)",
    fProjectName: "Project name",
    fTech: "Tech stack",
    fYear: "Year",
    fLink: "Link (optional)",
    fProjectDesc: "Description (one bullet per line)",
    fAchievement: "Achievement",
    fCategory: "Category (optional)",
    fSkillList: "Skills (comma separated)",
    fCertification: "Certification or honor",
    fLanguage: "Language & level",

    // Buttons
    add: "Add",
    remove: "Remove",
    moveUp: "Move up",
    moveDown: "Move down",
    required: "required",
    maxReached: "Maximum reached",

    // Design
    chooseTemplate: "Template",
    accentColor: "Accent color",
    fontSize: "Font size",
    smaller: "Smaller",
    larger: "Larger",
    atsSafe: "ATS-safe",

    // ATS
    atsTitle: "ATS Score Checker",
    atsIntro:
      "Paste the job description you're targeting. We compare it with your CV — fully in your browser — and score keyword match plus formatting health.",
    jobDescription: "Job description",
    jobPlaceholder: "Paste the full job posting here...",
    analyze: "Analyze",
    overallScore: "Overall score",
    keywordMatch: "Keyword match",
    formatHealth: "Format & content",
    matchedKeywords: "Matched keywords",
    missingKeywords: "Missing keywords",
    noJob: "Add a job description above to score keyword match.",
    checklist: "Content checklist",
    tips: "Suggestions",

    // Preview
    previewTitle: "Live preview",
    previewHint: "Updates as you type",
    rendering: "Rendering preview...",
    page: "Page",

    // Privacy
    privacyTitle: "Privacy",
    privacyBody:
      "Everything runs in your browser. Your data is never uploaded to a server — it's only auto-saved locally so you don't lose your work.",

    // Misc
    emptyPreview: "Start filling the form to see your CV here.",
    confirmReset: "Clear all fields? This cannot be undone.",
    importError: "Could not read that file. Make sure it's a CV export JSON.",
    guideTitle: "How it works",
    guide1: "Fill the form on the left.",
    guide2: "Pick a template and accent under Design.",
    guide3: "Check your match in ATS Check.",
    guide4: "Download a PDF, or export .tex for Overleaf.",
    untitled: "Untitled",
  },

  id: {
    appTitle: "ATS CV Builder",
    appTagline: "Buat CV rapi yang ramah ATS dalam hitungan menit.",

    sample: "Muat contoh",
    reset: "Hapus semua",
    importJson: "Impor",
    exportJson: "Ekspor data",
    downloadPdf: "Unduh PDF",
    downloadTex: "Unduh .tex",
    copyTex: "Salin LaTeX",
    copied: "Tersalin!",
    saved: "Tersimpan",
    savedHint: "Tersimpan otomatis di browser ini",
    lightMode: "Terang",
    darkMode: "Gelap",
    toggleTheme: "Ganti tema",

    tabEditor: "Editor",
    tabDesign: "Desain",
    tabAts: "Cek ATS",
    tabPreview: "Pratinjau",

    secBasics: "Informasi dasar",
    secSummary: "Ringkasan profesional",
    secEducation: "Pendidikan",
    secExperience: "Pengalaman kerja",
    secProjects: "Proyek",
    secAchievements: "Prestasi",
    secSkills: "Keahlian",
    secCertifications: "Sertifikasi",
    secLanguages: "Bahasa",

    fName: "Nama lengkap",
    fTitle: "Posisi yang dilamar",
    fEmail: "Email",
    fPhone: "Telepon",
    fLocation: "Lokasi",
    fLinkedin: "URL LinkedIn",
    fPortfolio: "Portfolio / website",
    fGithub: "URL GitHub",
    fSummary: "Ringkasan",
    fDegree: "Gelar / jurusan",
    fInstitution: "Institusi",
    fGpa: "IPK (opsional)",
    fPeriod: "Periode",
    fDetails: "Detail (satu per baris, opsional)",
    fPosition: "Jabatan",
    fCompany: "Perusahaan",
    fResponsibilities: "Tanggung jawab & dampak (satu poin per baris)",
    fProjectName: "Nama proyek",
    fTech: "Teknologi",
    fYear: "Tahun",
    fLink: "Tautan (opsional)",
    fProjectDesc: "Deskripsi (satu poin per baris)",
    fAchievement: "Prestasi",
    fCategory: "Kategori (opsional)",
    fSkillList: "Keahlian (pisahkan dengan koma)",
    fCertification: "Sertifikat atau penghargaan",
    fLanguage: "Bahasa & tingkat",

    add: "Tambah",
    remove: "Hapus",
    moveUp: "Naik",
    moveDown: "Turun",
    required: "wajib",
    maxReached: "Batas maksimum",

    chooseTemplate: "Template",
    accentColor: "Warna aksen",
    fontSize: "Ukuran font",
    smaller: "Lebih kecil",
    larger: "Lebih besar",
    atsSafe: "Aman ATS",

    atsTitle: "Pemeriksa Skor ATS",
    atsIntro:
      "Tempel deskripsi pekerjaan yang kamu incar. Kami bandingkan dengan CV-mu — sepenuhnya di browser — lalu menilai kecocokan kata kunci dan kesehatan format.",
    jobDescription: "Deskripsi pekerjaan",
    jobPlaceholder: "Tempel lowongan kerja lengkap di sini...",
    analyze: "Analisis",
    overallScore: "Skor keseluruhan",
    keywordMatch: "Kecocokan kata kunci",
    formatHealth: "Format & konten",
    matchedKeywords: "Kata kunci cocok",
    missingKeywords: "Kata kunci hilang",
    noJob: "Tambahkan deskripsi pekerjaan di atas untuk menilai kecocokan.",
    checklist: "Daftar periksa konten",
    tips: "Saran",

    previewTitle: "Pratinjau langsung",
    previewHint: "Berubah saat kamu mengetik",
    rendering: "Merender pratinjau...",
    page: "Halaman",

    privacyTitle: "Privasi",
    privacyBody:
      "Semua berjalan di browser-mu. Datamu tidak pernah diunggah ke server — hanya tersimpan otomatis secara lokal agar pekerjaanmu tidak hilang.",

    emptyPreview: "Mulai isi form untuk melihat CV-mu di sini.",
    confirmReset: "Hapus semua kolom? Tindakan ini tidak bisa dibatalkan.",
    importError: "Tidak bisa membaca file itu. Pastikan itu JSON ekspor CV.",
    guideTitle: "Cara kerja",
    guide1: "Isi formulir di sebelah kiri.",
    guide2: "Pilih template dan aksen di tab Desain.",
    guide3: "Periksa kecocokan di Cek ATS.",
    guide4: "Unduh PDF, atau ekspor .tex untuk Overleaf.",
    untitled: "Tanpa judul",
  },
} as const;

export type StringKey = keyof typeof STRINGS.en;

export function translator(lang: Lang) {
  const dict = STRINGS[lang] ?? STRINGS.en;
  return (key: StringKey): string => dict[key] ?? STRINGS.en[key] ?? key;
}
