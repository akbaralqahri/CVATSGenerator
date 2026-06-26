import type { ResumeData } from "./types";

export interface AtsCheck {
  id: string;
  label: string;
  passed: boolean;
}

export interface AtsResult {
  hasJob: boolean;
  overall: number; // 0-100
  keywordScore: number; // 0-100
  formatScore: number; // 0-100
  matched: string[];
  missing: string[];
  checks: AtsCheck[];
  tips: string[];
}

const STOPWORDS = new Set<string>([
  // English function words & posting boilerplate
  "the","and","for","are","but","not","in","on","to","of","at","by","or","an","as","is","it","we","be","if","so","up","an","you","your","with","this","that","from","they","will","have","has","had","was","were","our","their","can","all","any","who","what","when","where","which","while","into","than","then","them","its","also","may","such","via","per","etc","able","ability","work","working","role","job","jobs","position","candidate","candidates","applicant","applicants","company","team","teams","looking","join","including","include","includes","strong","good","great","excellent","plus","years","year","experience","required","requirement","requirements","responsibility","responsibilities","preferred","must","should","would","across","within","using","use","used","help","ensure","provide","support","new","well","like","other","more","most","over","out","about","being","been","both","each","few","how","both",
  // Indonesian function words
  "dan","atau","yang","untuk","dengan","ini","itu","dari","pada","akan","adalah","kami","kamu","anda","mereka","sebagai","dalam","oleh","ke","di","para","serta","agar","juga","bisa","dapat","harus","memiliki","pengalaman","tahun","posisi","perusahaan","tim","kerja","tugas","tanggung","jawab","kandidat","minimal","mampu",
]);

const ACTION_VERBS = [
  "led","built","designed","developed","created","improved","increased","reduced","managed","launched","implemented","analyzed","automated","optimized","delivered","drove","achieved","built","spearheaded","streamlined","engineered","architected","shipped","scaled","mentored","negotiated","generated","cut","grew","owned","established",
  "membangun","mengembangkan","merancang","meningkatkan","mengurangi","mengelola","memimpin","membuat","menganalisis","mengoptimalkan","meluncurkan","mengotomatiskan","menerapkan","mencapai","merintis",
];

function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9][a-z0-9+#.]*[a-z0-9+#]|[a-z0-9]/g) ?? [])
    .map((t) => t.replace(/\.+$/, ""))
    .filter(Boolean);
}

function isMeaningful(token: string): boolean {
  if (STOPWORDS.has(token)) return false;
  if (/^\d+$/.test(token)) return false; // pure numbers
  if (token.length < 2) return false;
  return true;
}

/** Full plain-text of the resume, used both for matching and content checks. */
export function resumeToText(d: ResumeData): string {
  const parts: string[] = [];
  const c = d.contact;
  parts.push(c.name, c.title, c.location, d.summary);
  d.education.forEach((e) =>
    parts.push(e.degree, e.institution, e.location, e.gpa, e.details)
  );
  d.experience.forEach((e) =>
    parts.push(e.position, e.company, e.location, e.responsibilities)
  );
  d.projects.forEach((p) => parts.push(p.title, p.tech, p.description));
  d.skills.forEach((s) => parts.push(s.category, s.details));
  d.achievements.forEach((a) => parts.push(a.value));
  d.certifications.forEach((a) => parts.push(a.value));
  d.languages.forEach((a) => parts.push(a.value));
  return parts.filter(Boolean).join("\n");
}

function extractKeywords(job: string, limit = 32): string[] {
  const freq = new Map<string, number>();
  for (const tok of tokenize(job)) {
    if (!isMeaningful(tok)) continue;
    freq.set(tok, (freq.get(tok) ?? 0) + 1);
  }
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([w]) => w);
}

function clamp(n: number): number {
  return Math.max(0, Math.min(100, Math.round(n)));
}

export function scoreResume(
  d: ResumeData,
  jobDescription: string,
  lang: "id" | "en" = "en"
): AtsResult {
  const resumeText = resumeToText(d);
  const resumeTokens = new Set(tokenize(resumeText));
  const resumeLower = resumeText.toLowerCase();
  const hasJob = jobDescription.trim().length > 20;

  // ---- Keyword match ----
  let matched: string[] = [];
  let missing: string[] = [];
  let keywordScore = 0;
  if (hasJob) {
    const keywords = extractKeywords(jobDescription);
    for (const kw of keywords) {
      const hit = resumeTokens.has(kw) || resumeLower.includes(kw);
      if (hit) matched.push(kw);
      else missing.push(kw);
    }
    keywordScore = keywords.length
      ? (matched.length / keywords.length) * 100
      : 0;
  }

  // ---- Content / format checks ----
  const allBullets = [
    ...d.experience.flatMap((e) => e.responsibilities.split("\n")),
    ...d.projects.flatMap((p) => p.description.split("\n")),
  ]
    .map((b) => b.replace(/^[-•\s]+/, "").trim())
    .filter(Boolean);

  const hasNumbers = allBullets.some((b) => /\d/.test(b));
  const startsWithVerb = allBullets.some((b) => {
    const first = b.toLowerCase().split(/\s+/)[0] ?? "";
    return ACTION_VERBS.includes(first);
  });
  const longBullets = allBullets.filter((b) => b.length > 240).length;

  const L = (en: string, id: string) => (lang === "id" ? id : en);

  const checks: AtsCheck[] = [
    {
      id: "name",
      label: L("Includes your full name", "Mencantumkan nama lengkap"),
      passed: d.contact.name.trim().length > 1,
    },
    {
      id: "email",
      label: L("Has a valid email", "Memiliki email valid"),
      passed: /\S+@\S+\.\S+/.test(d.contact.email),
    },
    {
      id: "phone",
      label: L("Has a phone number", "Memiliki nomor telepon"),
      passed: d.contact.phone.replace(/\D/g, "").length >= 7,
    },
    {
      id: "links",
      label: L(
        "Has LinkedIn / portfolio / GitHub",
        "Ada LinkedIn / portfolio / GitHub"
      ),
      passed: Boolean(
        d.contact.linkedin || d.contact.portfolio || d.contact.github
      ),
    },
    {
      id: "summary",
      label: L(
        "Summary is present (40+ chars)",
        "Ada ringkasan (40+ karakter)"
      ),
      passed: d.summary.trim().length >= 40,
    },
    {
      id: "experience",
      label: L(
        "Has experience or projects",
        "Ada pengalaman atau proyek"
      ),
      passed:
        d.experience.some((e) => e.position || e.company) ||
        d.projects.some((p) => p.title),
    },
    {
      id: "education",
      label: L("Has education", "Ada pendidikan"),
      passed: d.education.some((e) => e.degree || e.institution),
    },
    {
      id: "skills",
      label: L("Lists skills", "Mencantumkan keahlian"),
      passed: d.skills.some((s) => s.details.trim()),
    },
    {
      id: "bullets",
      label: L(
        "Has at least 3 achievement bullets",
        "Minimal 3 poin pencapaian"
      ),
      passed: allBullets.length >= 3,
    },
    {
      id: "verbs",
      label: L(
        "Bullets start with action verbs",
        "Poin diawali kata kerja aksi"
      ),
      passed: startsWithVerb,
    },
    {
      id: "numbers",
      label: L(
        "Quantifies impact with numbers",
        "Menunjukkan dampak dengan angka"
      ),
      passed: hasNumbers,
    },
    {
      id: "concise",
      label: L(
        "Bullets are concise (no walls of text)",
        "Poin ringkas (tidak bertele-tele)"
      ),
      passed: longBullets === 0 && allBullets.length > 0,
    },
  ];

  const passedCount = checks.filter((c) => c.passed).length;
  const formatScore = (passedCount / checks.length) * 100;

  const overall = hasJob
    ? clamp(0.6 * keywordScore + 0.4 * formatScore)
    : clamp(formatScore);

  // ---- Tips ----
  const tips: string[] = [];
  if (hasJob && missing.length) {
    tips.push(
      L(
        `Weave in missing keywords where they're truthful: ${missing
          .slice(0, 8)
          .join(", ")}.`,
        `Sisipkan kata kunci yang hilang jika relevan: ${missing
          .slice(0, 8)
          .join(", ")}.`
      )
    );
  }
  for (const c of checks) {
    if (c.passed) continue;
    switch (c.id) {
      case "summary":
        tips.push(
          L(
            "Add a 2-3 sentence summary tuned to the target role.",
            "Tambahkan ringkasan 2-3 kalimat yang sesuai posisi."
          )
        );
        break;
      case "numbers":
        tips.push(
          L(
            "Quantify results (%, Rp, time saved, users) — recruiters scan for numbers.",
            "Kuantifikasi hasil (%, Rp, waktu hemat, pengguna) — perekrut mencari angka."
          )
        );
        break;
      case "verbs":
        tips.push(
          L(
            'Start bullets with action verbs ("Built", "Led", "Reduced").',
            'Mulai poin dengan kata kerja aksi ("Membangun", "Memimpin", "Mengurangi").'
          )
        );
        break;
      case "concise":
        tips.push(
          L(
            "Split very long bullets into shorter, scannable lines.",
            "Pecah poin yang terlalu panjang menjadi baris yang ringkas."
          )
        );
        break;
      case "links":
        tips.push(
          L(
            "Add a LinkedIn or portfolio link so recruiters can verify you.",
            "Tambahkan tautan LinkedIn atau portfolio agar mudah diverifikasi."
          )
        );
        break;
      default:
        break;
    }
  }
  if (!tips.length) {
    tips.push(
      L(
        "Looking strong. Mirror the exact phrasing from the job post for the best parse.",
        "Sudah kuat. Tiru frasa persis dari lowongan untuk hasil parsing terbaik."
      )
    );
  }

  return {
    hasJob,
    overall,
    keywordScore: clamp(keywordScore),
    formatScore: clamp(formatScore),
    matched,
    missing,
    checks,
    tips,
  };
}
