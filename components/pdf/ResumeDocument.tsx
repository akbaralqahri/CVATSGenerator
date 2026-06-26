"use client";

import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  Link,
  StyleSheet,
} from "@react-pdf/renderer";
import type { ResumeData, Settings, TemplateId } from "@/lib/types";
import { contactPieces, toBullets } from "./helpers";

interface Variant {
  font: string;
  bold: string;
  italic: string;
  headerAlign: "center" | "left";
  accentName: boolean;
  accentSection: boolean;
  rule: "full" | "accent" | "thin";
  sizeMul: number;
  gapMul: number;
  uppercaseSections: boolean;
}

const VARIANTS: Record<TemplateId, Variant> = {
  classic: {
    font: "Times-Roman",
    bold: "Times-Bold",
    italic: "Times-Italic",
    headerAlign: "center",
    accentName: false,
    accentSection: false,
    rule: "full",
    sizeMul: 1,
    gapMul: 1,
    uppercaseSections: true,
  },
  modern: {
    font: "Helvetica",
    bold: "Helvetica-Bold",
    italic: "Helvetica-Oblique",
    headerAlign: "left",
    accentName: true,
    accentSection: true,
    rule: "accent",
    sizeMul: 1,
    gapMul: 1.05,
    uppercaseSections: true,
  },
  compact: {
    font: "Helvetica",
    bold: "Helvetica-Bold",
    italic: "Helvetica-Oblique",
    headerAlign: "center",
    accentName: false,
    accentSection: true,
    rule: "thin",
    sizeMul: 0.93,
    gapMul: 0.82,
    uppercaseSections: false,
  },
};

function buildStyles(v: Variant, accent: string, scale: number) {
  const s = v.sizeMul * scale;
  const g = v.gapMul;
  return StyleSheet.create({
    page: {
      paddingTop: 34,
      paddingBottom: 34,
      paddingHorizontal: 40,
      fontFamily: v.font,
      fontSize: 9.4 * s,
      color: "#1a1a1a",
      lineHeight: 1.32,
    },
    header: {
      textAlign: v.headerAlign,
      marginBottom: 8 * g,
    },
    name: {
      fontFamily: v.bold,
      fontSize: 21 * s,
      color: v.accentName ? accent : "#111111",
      letterSpacing: 0.3,
    },
    title: {
      fontFamily: v.font,
      fontSize: 11 * s,
      color: v.accentName ? accent : "#333333",
      marginTop: 2,
    },
    contactRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: v.headerAlign === "center" ? "center" : "flex-start",
      marginTop: 5,
      fontSize: 8.9 * s,
      color: "#333333",
    },
    contactItem: { color: "#333333" },
    contactLink: { color: v.accentSection ? accent : "#333333", textDecoration: "none" },
    sep: { color: "#999999", marginHorizontal: 4 },
    section: { marginTop: 9 * g },
    sectionTitle: {
      fontFamily: v.bold,
      fontSize: 11 * s,
      color: v.accentSection ? accent : "#111111",
      textTransform: v.uppercaseSections ? "uppercase" : "none",
      letterSpacing: v.uppercaseSections ? 0.8 : 0,
      paddingBottom: 2,
      marginBottom: 4 * g,
      borderBottomWidth: v.rule === "thin" ? 0.6 : 1,
      borderBottomColor:
        v.rule === "accent" ? accent : v.rule === "thin" ? "#cccccc" : "#222222",
    },
    entry: { marginBottom: 5 * g },
    entryRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
    },
    entryLeft: { fontFamily: v.bold, fontSize: 9.9 * s, color: "#111111", flex: 1, paddingRight: 8 },
    entryRight: { fontSize: 9.2 * s, color: "#444444" },
    entrySubRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginTop: 1,
    },
    entrySubLeft: { fontFamily: v.italic, fontSize: 9.2 * s, color: "#444444", flex: 1, paddingRight: 8 },
    entrySubRight: { fontFamily: v.italic, fontSize: 9.2 * s, color: "#444444" },
    bulletRow: { flexDirection: "row", marginTop: 1.6, paddingLeft: 4 },
    bulletDot: { width: 9, fontSize: 9.2 * s, color: "#222222" },
    bulletText: { flex: 1, fontSize: 9.2 * s, color: "#222222" },
    summary: { fontSize: 9.4 * s, color: "#222222", textAlign: "justify" },
    skillRow: { flexDirection: "row", marginTop: 1.4 },
    skillCat: { fontFamily: v.bold, fontSize: 9.3 * s, color: "#111111" },
    skillVal: { fontSize: 9.3 * s, color: "#222222", flex: 1 },
    projHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
    projTitle: { fontSize: 9.9 * s, color: "#111111", flex: 1, paddingRight: 8 },
  });
}

function SectionTitle({ children, style }: { children: string; style: any }) {
  return <Text style={style}>{children}</Text>;
}

function Bullets({ items, st }: { items: string[]; st: any }) {
  if (!items.length) return null;
  return (
    <View>
      {items.map((b, i) => (
        <View style={st.bulletRow} key={i} wrap={false}>
          <Text style={st.bulletDot}>{"•"}</Text>
          <Text style={st.bulletText}>{b}</Text>
        </View>
      ))}
    </View>
  );
}

export interface ResumeDocumentProps {
  data: ResumeData;
  settings: Settings;
}

export function ResumeDocument({ data, settings }: ResumeDocumentProps) {
  const v = VARIANTS[settings.template] ?? VARIANTS.classic;
  const st = buildStyles(v, settings.accent, settings.fontScale);
  const c = data.contact;

  const edu = data.education.filter((e) => e.degree || e.institution);
  const exp = data.experience.filter((e) => e.position || e.company);
  const proj = data.projects.filter((p) => p.title);
  const skills = data.skills.filter((s) => s.details.trim());
  const ach = data.achievements.map((a) => a.value.trim()).filter(Boolean);
  const certs = data.certifications.map((a) => a.value.trim()).filter(Boolean);
  const langs = data.languages.map((a) => a.value.trim()).filter(Boolean);
  const pieces = contactPieces(c);

  return (
    <Document
      title={`${c.name || "Resume"} CV`}
      author={c.name || "ATS CV Builder"}
    >
      <Page size="A4" style={st.page}>
        {/* HEADER */}
        <View style={st.header}>
          <Text style={st.name}>{c.name || "Your Name"}</Text>
          {c.title ? <Text style={st.title}>{c.title}</Text> : null}
          <View style={st.contactRow}>
            {pieces.map((p, i) => (
              <View key={i} style={{ flexDirection: "row" }}>
                {i > 0 ? <Text style={st.sep}>{"|"}</Text> : null}
                {p.href ? (
                  <Link src={p.href} style={st.contactLink}>
                    {p.label}
                  </Link>
                ) : (
                  <Text style={st.contactItem}>{p.label}</Text>
                )}
              </View>
            ))}
          </View>
        </View>

        {/* SUMMARY */}
        {data.summary.trim() ? (
          <View style={st.section}>
            <SectionTitle style={st.sectionTitle}>Summary</SectionTitle>
            <Text style={st.summary}>{data.summary.trim()}</Text>
          </View>
        ) : null}

        {/* EXPERIENCE */}
        {exp.length ? (
          <View style={st.section}>
            <SectionTitle style={st.sectionTitle}>
              Professional Experience
            </SectionTitle>
            {exp.map((e) => (
              <View style={st.entry} key={e.id} wrap={false}>
                <View style={st.entryRow}>
                  <Text style={st.entryLeft}>{e.position || e.company}</Text>
                  <Text style={st.entryRight}>{e.period}</Text>
                </View>
                <View style={st.entrySubRow}>
                  <Text style={st.entrySubLeft}>
                    {e.position ? e.company : ""}
                  </Text>
                  <Text style={st.entrySubRight}>{e.location}</Text>
                </View>
                <Bullets items={toBullets(e.responsibilities)} st={st} />
              </View>
            ))}
          </View>
        ) : null}

        {/* EDUCATION */}
        {edu.length ? (
          <View style={st.section}>
            <SectionTitle style={st.sectionTitle}>Education</SectionTitle>
            {edu.map((e) => (
              <View style={st.entry} key={e.id} wrap={false}>
                <View style={st.entryRow}>
                  <Text style={st.entryLeft}>{e.degree || e.institution}</Text>
                  <Text style={st.entryRight}>{e.period}</Text>
                </View>
                <View style={st.entrySubRow}>
                  <Text style={st.entrySubLeft}>
                    {e.degree
                      ? e.institution + (e.gpa ? `  |  GPA: ${e.gpa}` : "")
                      : e.gpa
                      ? `GPA: ${e.gpa}`
                      : ""}
                  </Text>
                  <Text style={st.entrySubRight}>{e.location}</Text>
                </View>
                <Bullets items={toBullets(e.details)} st={st} />
              </View>
            ))}
          </View>
        ) : null}

        {/* PROJECTS */}
        {proj.length ? (
          <View style={st.section}>
            <SectionTitle style={st.sectionTitle}>Projects</SectionTitle>
            {proj.map((p) => (
              <View style={st.entry} key={p.id} wrap={false}>
                <View style={st.projHead}>
                  <Text style={st.projTitle}>
                    <Text style={{ fontFamily: v.bold }}>{p.title}</Text>
                    {p.tech ? (
                      <Text style={{ fontFamily: v.italic, color: "#444444" }}>
                        {"  |  " + p.tech}
                      </Text>
                    ) : null}
                  </Text>
                  <Text style={st.entryRight}>{p.year}</Text>
                </View>
                <Bullets items={toBullets(p.description)} st={st} />
              </View>
            ))}
          </View>
        ) : null}

        {/* SKILLS */}
        {skills.length ? (
          <View style={st.section}>
            <SectionTitle style={st.sectionTitle}>
              Technical Skills
            </SectionTitle>
            {skills.map((g) => (
              <View style={st.skillRow} key={g.id}>
                <Text style={st.skillVal}>
                  {g.category ? (
                    <Text style={st.skillCat}>{g.category + ": "}</Text>
                  ) : null}
                  {g.details}
                </Text>
              </View>
            ))}
          </View>
        ) : null}

        {/* ACHIEVEMENTS */}
        {ach.length ? (
          <View style={st.section}>
            <SectionTitle style={st.sectionTitle}>Achievements</SectionTitle>
            <Bullets items={ach} st={st} />
          </View>
        ) : null}

        {/* CERTIFICATIONS */}
        {certs.length ? (
          <View style={st.section}>
            <SectionTitle style={st.sectionTitle}>
              Certifications & Honors
            </SectionTitle>
            <Bullets items={certs} st={st} />
          </View>
        ) : null}

        {/* LANGUAGES */}
        {langs.length ? (
          <View style={st.section}>
            <SectionTitle style={st.sectionTitle}>Languages</SectionTitle>
            <Bullets items={langs} st={st} />
          </View>
        ) : null}
      </Page>
    </Document>
  );
}

export default ResumeDocument;
