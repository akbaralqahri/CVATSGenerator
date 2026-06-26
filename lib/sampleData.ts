import type { ResumeData } from "./types";

let counter = 0;
/** Small, dependency-free unique id generator. */
export function uid(prefix = "id"): string {
  counter += 1;
  return `${prefix}_${Date.now().toString(36)}_${counter}_${Math.random()
    .toString(36)
    .slice(2, 7)}`;
}

export function emptyResume(): ResumeData {
  return {
    contact: {
      name: "",
      title: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      portfolio: "",
      github: "",
    },
    summary: "",
    education: [
      {
        id: uid("edu"),
        degree: "",
        institution: "",
        location: "",
        period: "",
        gpa: "",
        details: "",
      },
    ],
    experience: [
      {
        id: uid("exp"),
        position: "",
        company: "",
        location: "",
        period: "",
        responsibilities: "",
      },
    ],
    projects: [
      {
        id: uid("proj"),
        title: "",
        tech: "",
        year: "",
        link: "",
        description: "",
      },
    ],
    achievements: [{ id: uid("ach"), value: "" }],
    skills: [{ id: uid("skill"), category: "", details: "" }],
    certifications: [{ id: uid("cert"), value: "" }],
    languages: [{ id: uid("lang"), value: "" }],
  };
}

export function sampleResume(): ResumeData {
  return {
    contact: {
      name: "Budi Santoso",
      title: "Data Analyst",
      email: "budi.santoso@email.com",
      phone: "+62 812-3456-7890",
      location: "Jakarta, Indonesia",
      linkedin: "https://linkedin.com/in/budisantoso",
      portfolio: "https://budisantoso.dev",
      github: "https://github.com/budisantoso",
    },
    summary:
      "Data Analyst with 3+ years turning messy data into clear decisions. Skilled in SQL, Python, and dashboarding, with a track record of cutting reporting time and surfacing revenue opportunities. Comfortable partnering with product, finance, and operations teams.",
    education: [
      {
        id: uid("edu"),
        degree: "B.Sc. in Computer Science",
        institution: "Universitas Indonesia",
        location: "Depok, Indonesia",
        period: "2017 -- 2021",
        gpa: "3.78 / 4.00",
        details: "",
      },
    ],
    experience: [
      {
        id: uid("exp"),
        position: "Data Analyst",
        company: "Tokopedia",
        location: "Jakarta",
        period: "Jan 2022 -- Present",
        responsibilities:
          "Built 12+ automated dashboards in Looker, reducing weekly reporting time by 70%.\nDesigned an SQL anomaly-detection pipeline that flagged Rp 2.1B in mispriced SKUs.\nPartnered with product to run 8 A/B tests, lifting checkout conversion by 4.3%.",
      },
      {
        id: uid("exp"),
        position: "Junior Data Analyst",
        company: "Bukalapak",
        location: "Jakarta",
        period: "2021 -- 2022",
        responsibilities:
          "Cleaned and modeled 5M+ row datasets for the marketing team.\nAutomated monthly KPI reports with Python and Google Sheets API.",
      },
    ],
    projects: [
      {
        id: uid("proj"),
        title: "House Price Prediction",
        tech: "Python, Scikit-Learn, Streamlit",
        year: "2023",
        link: "https://github.com/budisantoso/house-price",
        description:
          "Trained a gradient-boosting model reaching 0.91 R^2 on 20k listings.\nShipped an interactive Streamlit demo used by 300+ visitors.",
      },
    ],
    achievements: [
      { id: uid("ach"), value: "1st Place — National Data Hackathon 2023" },
      { id: uid("ach"), value: "Top 5% — Kaggle Tabular Playground (2022)" },
    ],
    skills: [
      { id: uid("skill"), category: "Languages", details: "Python, SQL, R, JavaScript" },
      {
        id: uid("skill"),
        category: "Data & BI",
        details: "Pandas, NumPy, Looker, Tableau, dbt",
      },
      {
        id: uid("skill"),
        category: "Other",
        details: "Git, Airflow, A/B Testing, Statistics",
      },
    ],
    certifications: [
      { id: uid("cert"), value: "Google Data Analytics Professional Certificate" },
      { id: uid("cert"), value: "AWS Certified Cloud Practitioner" },
    ],
    languages: [
      { id: uid("lang"), value: "Indonesian — Native" },
      { id: uid("lang"), value: "English — Professional (IELTS 7.5)" },
    ],
  };
}
