"use client";

import React from "react";
import {
  User,
  FileText,
  GraduationCap,
  Briefcase,
  FolderGit2,
  Award,
  Wrench,
  BadgeCheck,
  Languages as LangIcon,
} from "lucide-react";
import { useResumeStore } from "@/lib/store";
import { useT } from "@/lib/useT";
import { MAX_ITEMS } from "@/lib/constants";
import {
  Field,
  TextArea,
  SectionCard,
  RepeatBlock,
  AddButton,
} from "./ui";

export default function Editor() {
  const t = useT();
  const resume = useResumeStore((s) => s.resume);
  const setContactField = useResumeStore((s) => s.setContactField);
  const setSummary = useResumeStore((s) => s.setSummary);
  const addItem = useResumeStore((s) => s.addItem);
  const updateItem = useResumeStore((s) => s.updateItem);
  const removeItem = useResumeStore((s) => s.removeItem);
  const moveItem = useResumeStore((s) => s.moveItem);

  const tb = { up: t("moveUp"), down: t("moveDown"), remove: t("remove") };

  return (
    <div className="space-y-4">
      {/* BASIC INFO */}
      <SectionCard icon={<User size={18} />} title={t("secBasics")}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field
            label={t("fName")}
            value={resume.contact.name}
            onChange={(v) => setContactField("name", v)}
            placeholder="Budi Santoso"
            required
          />
          <Field
            label={t("fTitle")}
            value={resume.contact.title}
            onChange={(v) => setContactField("title", v)}
            placeholder="Data Analyst"
          />
          <Field
            label={t("fEmail")}
            value={resume.contact.email}
            onChange={(v) => setContactField("email", v)}
            placeholder="budi@email.com"
            type="email"
            required
          />
          <Field
            label={t("fPhone")}
            value={resume.contact.phone}
            onChange={(v) => setContactField("phone", v)}
            placeholder="+62 812-3456-7890"
            required
          />
          <Field
            label={t("fLocation")}
            value={resume.contact.location}
            onChange={(v) => setContactField("location", v)}
            placeholder="Jakarta, Indonesia"
          />
          <Field
            label={t("fLinkedin")}
            value={resume.contact.linkedin}
            onChange={(v) => setContactField("linkedin", v)}
            placeholder="linkedin.com/in/budi"
          />
          <Field
            label={t("fGithub")}
            value={resume.contact.github}
            onChange={(v) => setContactField("github", v)}
            placeholder="github.com/budi"
          />
          <Field
            label={t("fPortfolio")}
            value={resume.contact.portfolio}
            onChange={(v) => setContactField("portfolio", v)}
            placeholder="budi.dev"
          />
        </div>
      </SectionCard>

      {/* SUMMARY */}
      <SectionCard icon={<FileText size={18} />} title={t("secSummary")}>
        <TextArea
          label={t("fSummary")}
          value={resume.summary}
          onChange={setSummary}
          rows={4}
          placeholder="2-3 sentences highlighting your strengths for the target role..."
        />
      </SectionCard>

      {/* EXPERIENCE */}
      <SectionCard icon={<Briefcase size={18} />} title={t("secExperience")}>
        {resume.experience.map((e, i) => (
          <RepeatBlock
            key={e.id}
            title={t("secExperience")}
            index={i}
            total={resume.experience.length}
            onUp={() => moveItem("experience", e.id, -1)}
            onDown={() => moveItem("experience", e.id, 1)}
            onRemove={() => removeItem("experience", e.id)}
            labels={tb}
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field
                label={t("fPosition")}
                value={e.position}
                onChange={(v) => updateItem("experience", e.id, { position: v })}
                placeholder="Junior Developer"
              />
              <Field
                label={t("fCompany")}
                value={e.company}
                onChange={(v) => updateItem("experience", e.id, { company: v })}
                placeholder="Tokopedia"
              />
              <Field
                label={t("fLocation")}
                value={e.location}
                onChange={(v) => updateItem("experience", e.id, { location: v })}
                placeholder="Jakarta"
              />
              <Field
                label={t("fPeriod")}
                value={e.period}
                onChange={(v) => updateItem("experience", e.id, { period: v })}
                placeholder="Jan 2023 -- Present"
              />
            </div>
            <TextArea
              label={t("fResponsibilities")}
              value={e.responsibilities}
              onChange={(v) =>
                updateItem("experience", e.id, { responsibilities: v })
              }
              rows={4}
              placeholder={"Built X that improved Y by Z%\nLed a team of N to ship ..."}
            />
          </RepeatBlock>
        ))}
        <AddButton
          onClick={() => addItem("experience")}
          label={`${t("add")} ${t("secExperience")}`}
          disabled={resume.experience.length >= MAX_ITEMS}
        />
      </SectionCard>

      {/* EDUCATION */}
      <SectionCard icon={<GraduationCap size={18} />} title={t("secEducation")}>
        {resume.education.map((e, i) => (
          <RepeatBlock
            key={e.id}
            title={t("secEducation")}
            index={i}
            total={resume.education.length}
            onUp={() => moveItem("education", e.id, -1)}
            onDown={() => moveItem("education", e.id, 1)}
            onRemove={() => removeItem("education", e.id)}
            labels={tb}
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field
                label={t("fDegree")}
                value={e.degree}
                onChange={(v) => updateItem("education", e.id, { degree: v })}
                placeholder="B.Sc. Computer Science"
              />
              <Field
                label={t("fInstitution")}
                value={e.institution}
                onChange={(v) => updateItem("education", e.id, { institution: v })}
                placeholder="Universitas Indonesia"
              />
              <Field
                label={t("fLocation")}
                value={e.location}
                onChange={(v) => updateItem("education", e.id, { location: v })}
                placeholder="Depok, Indonesia"
              />
              <Field
                label={t("fPeriod")}
                value={e.period}
                onChange={(v) => updateItem("education", e.id, { period: v })}
                placeholder="2020 -- 2024"
              />
              <Field
                label={t("fGpa")}
                value={e.gpa}
                onChange={(v) => updateItem("education", e.id, { gpa: v })}
                placeholder="3.78 / 4.00"
              />
            </div>
            <TextArea
              label={t("fDetails")}
              value={e.details}
              onChange={(v) => updateItem("education", e.id, { details: v })}
              rows={2}
              placeholder="Relevant coursework, thesis, honors..."
            />
          </RepeatBlock>
        ))}
        <AddButton
          onClick={() => addItem("education")}
          label={`${t("add")} ${t("secEducation")}`}
          disabled={resume.education.length >= MAX_ITEMS}
        />
      </SectionCard>

      {/* PROJECTS */}
      <SectionCard icon={<FolderGit2 size={18} />} title={t("secProjects")}>
        {resume.projects.map((p, i) => (
          <RepeatBlock
            key={p.id}
            title={t("secProjects")}
            index={i}
            total={resume.projects.length}
            onUp={() => moveItem("projects", p.id, -1)}
            onDown={() => moveItem("projects", p.id, 1)}
            onRemove={() => removeItem("projects", p.id)}
            labels={tb}
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field
                label={t("fProjectName")}
                value={p.title}
                onChange={(v) => updateItem("projects", p.id, { title: v })}
                placeholder="House Price Prediction"
              />
              <Field
                label={t("fYear")}
                value={p.year}
                onChange={(v) => updateItem("projects", p.id, { year: v })}
                placeholder="2024"
              />
              <Field
                label={t("fTech")}
                value={p.tech}
                onChange={(v) => updateItem("projects", p.id, { tech: v })}
                placeholder="Python, Scikit-Learn"
              />
              <Field
                label={t("fLink")}
                value={p.link}
                onChange={(v) => updateItem("projects", p.id, { link: v })}
                placeholder="github.com/you/project"
              />
            </div>
            <TextArea
              label={t("fProjectDesc")}
              value={p.description}
              onChange={(v) => updateItem("projects", p.id, { description: v })}
              rows={3}
              placeholder={"Built a model with 95% accuracy\nDeployed a demo used by 300+ users"}
            />
          </RepeatBlock>
        ))}
        <AddButton
          onClick={() => addItem("projects")}
          label={`${t("add")} ${t("secProjects")}`}
          disabled={resume.projects.length >= MAX_ITEMS}
        />
      </SectionCard>

      {/* SKILLS */}
      <SectionCard icon={<Wrench size={18} />} title={t("secSkills")}>
        {resume.skills.map((g, i) => (
          <RepeatBlock
            key={g.id}
            title={t("secSkills")}
            index={i}
            total={resume.skills.length}
            onUp={() => moveItem("skills", g.id, -1)}
            onDown={() => moveItem("skills", g.id, 1)}
            onRemove={() => removeItem("skills", g.id)}
            labels={tb}
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Field
                label={t("fCategory")}
                value={g.category}
                onChange={(v) => updateItem("skills", g.id, { category: v })}
                placeholder="Languages"
              />
              <Field
                className="sm:col-span-2"
                label={t("fSkillList")}
                value={g.details}
                onChange={(v) => updateItem("skills", g.id, { details: v })}
                placeholder="Python, SQL, React, Git"
              />
            </div>
          </RepeatBlock>
        ))}
        <AddButton
          onClick={() => addItem("skills")}
          label={`${t("add")} ${t("secSkills")}`}
          disabled={resume.skills.length >= MAX_ITEMS}
        />
      </SectionCard>

      {/* ACHIEVEMENTS */}
      <SectionCard icon={<Award size={18} />} title={t("secAchievements")}>
        {resume.achievements.map((a, i) => (
          <RepeatBlock
            key={a.id}
            title={t("secAchievements")}
            index={i}
            total={resume.achievements.length}
            onUp={() => moveItem("achievements", a.id, -1)}
            onDown={() => moveItem("achievements", a.id, 1)}
            onRemove={() => removeItem("achievements", a.id)}
            labels={tb}
          >
            <Field
              label={t("fAchievement")}
              value={a.value}
              onChange={(v) => updateItem("achievements", a.id, { value: v })}
              placeholder="1st Place — National Hackathon 2024"
            />
          </RepeatBlock>
        ))}
        <AddButton
          onClick={() => addItem("achievements")}
          label={`${t("add")} ${t("secAchievements")}`}
          disabled={resume.achievements.length >= MAX_ITEMS}
        />
      </SectionCard>

      {/* CERTIFICATIONS */}
      <SectionCard icon={<BadgeCheck size={18} />} title={t("secCertifications")}>
        {resume.certifications.map((a, i) => (
          <RepeatBlock
            key={a.id}
            title={t("secCertifications")}
            index={i}
            total={resume.certifications.length}
            onUp={() => moveItem("certifications", a.id, -1)}
            onDown={() => moveItem("certifications", a.id, 1)}
            onRemove={() => removeItem("certifications", a.id)}
            labels={tb}
          >
            <Field
              label={t("fCertification")}
              value={a.value}
              onChange={(v) => updateItem("certifications", a.id, { value: v })}
              placeholder="AWS Certified Cloud Practitioner"
            />
          </RepeatBlock>
        ))}
        <AddButton
          onClick={() => addItem("certifications")}
          label={`${t("add")} ${t("secCertifications")}`}
          disabled={resume.certifications.length >= MAX_ITEMS}
        />
      </SectionCard>

      {/* LANGUAGES */}
      <SectionCard icon={<LangIcon size={18} />} title={t("secLanguages")}>
        {resume.languages.map((a, i) => (
          <RepeatBlock
            key={a.id}
            title={t("secLanguages")}
            index={i}
            total={resume.languages.length}
            onUp={() => moveItem("languages", a.id, -1)}
            onDown={() => moveItem("languages", a.id, 1)}
            onRemove={() => removeItem("languages", a.id)}
            labels={tb}
          >
            <Field
              label={t("fLanguage")}
              value={a.value}
              onChange={(v) => updateItem("languages", a.id, { value: v })}
              placeholder="English — Professional"
            />
          </RepeatBlock>
        ))}
        <AddButton
          onClick={() => addItem("languages")}
          label={`${t("add")} ${t("secLanguages")}`}
          disabled={resume.languages.length >= MAX_ITEMS}
        />
      </SectionCard>
    </div>
  );
}
