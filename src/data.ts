// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Sharatkumar Kulkarni",
  role: "Software Development Engineer",
  location: "Bengaluru, India",
  summary:
    "I build production React and TypeScript applications, with a focus on SharePoint (SPFx) solutions, reusable component libraries and, increasingly, full-stack development with Node.js.",
  email: "sharatrk59@gmail.com",
  github: "https://github.com/sharatrk07",
  linkedin: "https://www.linkedin.com/in/sharat-kulkarni-7224442a5",
  resume: "/Sharatkumar_Kulkarni_Resume.pdf",
};

export const highlights = [
  { value: "1+", label: "Years of experience" },
  { value: "65+", label: "Production webparts" },
  { value: "40+", label: "Reusable npm packages" },
];

export const about = [
  "I'm a Software Development Engineer at Cubic Logics in Bengaluru, where I own SharePoint webparts end to end, from requirements and implementation through code review, QA and production deployment.",
  "I enjoy building reusable building blocks: I've designed 40+ npm component packages with React and Fluent UI that help teams ship consistent features faster. Outside work I build full-stack projects with Node.js, Express, Firebase and NLP.",
];

export type Job = {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
  tech: string[];
};

export const experience: Job[] = [
  {
    company: "Cubic Logics",
    role: "Software Development Engineer",
    period: "Mar 2025 – Present",
    location: "Bengaluru",
    points: [
      "Engineered and maintained 65+ production-grade SharePoint webparts with React, TypeScript, SPFx and PnPJS, owning the full lifecycle from requirements to production deployment.",
      "Designed and maintained 40+ reusable npm component packages with React and Fluent UI, enabling consistent implementation and faster delivery across projects.",
      "Built the IApps platform, combining reusable components into one application with configurable webparts, flexible layouts and customizable dashboards.",
      "Implemented secure user-based access with SharePoint permissions and wrote technical documentation to support adoption across teams.",
    ],
    tech: ["React", "TypeScript", "SPFx", "PnPJS", "Fluent UI", "npm"],
  },
];

export type Project = {
  name: string;
  tagline: string;
  period: string;
  points: string[];
  tech: string[];
  code?: string;
};

export const projects: Project[] = [
  {
    name: "CricBot",
    tagline: "Intelligent IPL cricket chatbot",
    period: "Nov 2024 – Jun 2025",
    points: [
      "End-to-end chatbot that answers IPL statistics questions in natural language.",
      "Intent recognition and entity extraction with Rasa NLU (DIETClassifier), plus secure Firebase Authentication.",
      "Dual-source data pipeline: Firestore with an automated web-scraping fallback, rendered in a responsive React UI.",
    ],
    tech: ["React", "Node.js", "Express", "Rasa NLU", "Firebase"],
    code: "https://github.com/sharatrk07/CricBot_IPL_ChatBot",
  },
  {
    name: "NewsFlash",
    tagline: "Real-time news website",
    period: "Jul 2024 – Oct 2024",
    points: [
      "Responsive React app delivering real-time news via News API, with sentiment analysis and custom error handling.",
      "Firebase Authentication, user profiles, saved articles and voice-based news search using the Web Speech API.",
      "Clean, accessible interface focused on real-time content delivery.",
    ],
    tech: ["React", "Firebase", "News API", "Web Speech API"],
  },
  {
    name: "PES University Coursework",
    tagline: "MCA projects and labs, semesters 1–4",
    period: "2024 – 2025",
    points: [
      "Organised repository of code, labs and notes across 15+ subjects of the MCA programme.",
      "Covers web development, Python & Flask, Java, machine learning, data engineering (Spark, Flink, Kafka) and NLP.",
      "Documented per subject with READMEs and automated link checks.",
    ],
    tech: ["Python", "JavaScript", "Java", "scikit-learn", "Flink"],
    code: "https://github.com/sharatrk07/PES_UNIVERSITY",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Python", "C", "SQL"] },
  { group: "Frontend", items: ["React", "SPFx", "Fluent UI", "HTML5", "CSS3", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "PnPJS", "SharePoint CRUD"] },
  { group: "Databases", items: ["SharePoint Lists", "Firebase", "MongoDB", "Azure Storage"] },
  { group: "Tools", items: ["Git", "GitHub", "npm", "Postman"] },
];

export const learning = ["DSA (LeetCode)", "System Design", "Backend Architecture", "SQL Optimization"];

export const education = [
  {
    school: "PES University, Bengaluru",
    degree: "Master of Computer Applications (MCA)",
    period: "2024 – 2025",
    score: "CGPA 8.05",
  },
  {
    school: "SMES BCA College, Gadag",
    degree: "Bachelor of Computer Applications (BCA)",
    period: "2020 – 2023",
    score: "CGPA 8.08",
  },
];
