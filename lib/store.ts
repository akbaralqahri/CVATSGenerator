import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  ContactInfo,
  EducationItem,
  ExperienceItem,
  ProjectItem,
  ResumeData,
  Settings,
  SimpleItem,
  SkillGroup,
} from "./types";
import { emptyResume, sampleResume, uid } from "./sampleData";
import { MAX_ITEMS } from "./constants";

// Map of array-based sections to their item type, for type-safe generic helpers.
interface ListSections {
  education: EducationItem;
  experience: ExperienceItem;
  projects: ProjectItem;
  achievements: SimpleItem;
  skills: SkillGroup;
  certifications: SimpleItem;
  languages: SimpleItem;
}

type ListKey = keyof ListSections;

function blankItem(section: ListKey): ListSections[ListKey] {
  switch (section) {
    case "education":
      return {
        id: uid("edu"),
        degree: "",
        institution: "",
        location: "",
        period: "",
        gpa: "",
        details: "",
      };
    case "experience":
      return {
        id: uid("exp"),
        position: "",
        company: "",
        location: "",
        period: "",
        responsibilities: "",
      };
    case "projects":
      return {
        id: uid("proj"),
        title: "",
        tech: "",
        year: "",
        link: "",
        description: "",
      };
    case "skills":
      return { id: uid("skill"), category: "", details: "" };
    default:
      // achievements, certifications, languages
      return { id: uid(section), value: "" };
  }
}

const DEFAULT_SETTINGS: Settings = {
  template: "classic",
  accent: "#1f43f5",
  fontScale: 1,
  lang: "id",
  theme: "light",
};

interface StoreState {
  resume: ResumeData;
  settings: Settings;
  _hasHydrated: boolean;

  setHasHydrated: (v: boolean) => void;

  setContactField: (field: keyof ContactInfo, value: string) => void;
  setSummary: (value: string) => void;

  addItem: (section: ListKey) => void;
  updateItem: <K extends ListKey>(
    section: K,
    id: string,
    patch: Partial<ListSections[K]>
  ) => void;
  removeItem: (section: ListKey, id: string) => void;
  moveItem: (section: ListKey, id: string, dir: -1 | 1) => void;

  setSettings: (patch: Partial<Settings>) => void;

  loadSample: () => void;
  resetAll: () => void;
  importData: (resume: ResumeData, settings?: Partial<Settings>) => void;
}

export const useResumeStore = create<StoreState>()(
  persist(
    (set, get) => ({
      resume: emptyResume(),
      settings: DEFAULT_SETTINGS,
      _hasHydrated: false,

      setHasHydrated: (v) => set({ _hasHydrated: v }),

      setContactField: (field, value) =>
        set((s) => ({
          resume: { ...s.resume, contact: { ...s.resume.contact, [field]: value } },
        })),

      setSummary: (value) => set((s) => ({ resume: { ...s.resume, summary: value } })),

      addItem: (section) =>
        set((s) => {
          const list = s.resume[section] as { id: string }[];
          if (list.length >= MAX_ITEMS) return {};
          return {
            resume: { ...s.resume, [section]: [...list, blankItem(section)] },
          };
        }),

      updateItem: (section, id, patch) =>
        set((s) => {
          const list = s.resume[section] as { id: string }[];
          return {
            resume: {
              ...s.resume,
              [section]: list.map((it) =>
                it.id === id ? { ...it, ...patch } : it
              ),
            },
          };
        }),

      removeItem: (section, id) =>
        set((s) => {
          const list = s.resume[section] as { id: string }[];
          const next = list.filter((it) => it.id !== id);
          // Keep at least one empty row so the UI never goes fully blank.
          return {
            resume: {
              ...s.resume,
              [section]: next.length ? next : [blankItem(section)],
            },
          };
        }),

      moveItem: (section, id, dir) =>
        set((s) => {
          const list = [...(s.resume[section] as { id: string }[])];
          const i = list.findIndex((it) => it.id === id);
          const j = i + dir;
          if (i < 0 || j < 0 || j >= list.length) return {};
          [list[i], list[j]] = [list[j], list[i]];
          return { resume: { ...s.resume, [section]: list } };
        }),

      setSettings: (patch) =>
        set((s) => ({ settings: { ...s.settings, ...patch } })),

      loadSample: () =>
        set((s) => ({ resume: sampleResume(), settings: s.settings })),

      resetAll: () => set((s) => ({ resume: emptyResume(), settings: s.settings })),

      importData: (resume, settings) =>
        set((s) => ({
          resume,
          settings: { ...s.settings, ...(settings ?? {}) },
        })),
    }),
    {
      name: "cv-ats-builder-v2",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ resume: s.resume, settings: s.settings }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
