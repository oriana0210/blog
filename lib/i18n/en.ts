/**
 * English dictionary — the source of truth for all site copy.
 * The Chinese (zh) and Japanese (ja) dictionaries are typed against this
 * object, so every locale must carry exactly the same keys, numbers and
 * claims. Tags and other language-neutral labels stay in the components /
 * lib/projects.ts and are not translated.
 */
export const en = {
  nav: {
    about: "About",
    projects: "Projects",
    experience: "Experience",
    skills: "Skills",
    contact: "Contact",
    toggleTheme: "Toggle theme",
    toggleMenu: "Toggle menu",
    languageLabel: "Language",
  },
  hero: {
    location: "Tokyo, Japan",
    availability: "Available immediately",
    role: "Junior Engineer — Backend / Data / AI Applications",
    intro:
      "Bank database migration experience — SQL conversion validation, data consistency checks and migration documentation — and personal projects in Java and Python, each tested and documented.",
    languages:
      "English — working language · Japanese — daily conversation · Chinese — native",
    viewProjects: "View projects",
    github: "GitHub ↗",
    scroll: "Scroll",
  },
  about: {
    kicker: "01 — About",
    heading: "About me.",
    paragraphs: [
      "I am Yongjia Wang, a junior engineer based in Tokyo. I graduated from Qilu University of Technology with a B.Eng. in Blockchain Engineering and a second degree in Law, and during my studies I also completed an AI micro-major at Shandong University.",
      "My professional experience is on a Japanese bank's database migration project at AgentSolution, where I owned SQL conversion validation and data consistency verification and wrote migration documentation. Outside work I build small, complete systems — a job-matching automation tool, a citation-backed RAG assistant, a Spring Boot blog system — each with tests and honest records of what failed and how it was fixed.",
      "English is my primary working language and my Japanese is at daily-conversation level and improving. I am now looking for a junior role in backend development, data management or AI applications.",
    ],
    facts: [
      {
        title: "Education",
        description:
          "B.Eng. in Blockchain Engineering and a second degree in Law at Qilu University of Technology (2021–2025), plus an AI micro-major at Shandong University — machine learning, NLP and computer vision.",
      },
      {
        title: "Experience",
        description:
          "Database migration for a Japanese bank at AgentSolution: SQL conversion validation, data consistency verification, and the migration documentation the delivery depended on.",
      },
      {
        title: "Now",
        description:
          "Based in Tokyo. English is my working language, Japanese is daily conversation and improving. Looking for junior roles in backend development, data management and AI applications.",
      },
    ],
  },
  projects: {
    kicker: "02 — Projects",
    headingLine1: "Real projects,",
    headingLine2: "verifiable results.",
    intro:
      "Each project links to its source code. What is claimed here is what the code actually does — including the defects found along the way.",
    sourceCode: "Source code ↗",
    liveDemo: "Live demo ↗",
    cards: [
      {
        category: "AI APPLICATION · RAG / AGENT",
        title: "Pharmacy Guide Japan — Symptom Search for Foreign Users",
        description:
          "A symptom-first search tool for foreign residents and visitors in Japan: describe symptoms in English, Chinese or Japanese and see which over-the-counter medicine categories Japanese pharmacies carry for them, with official label information from PMDA (Pharmaceuticals and Medical Devices Agency) package inserts. A red-flag triage layer routes emergency symptoms to urgent care before any drug information is shown, and answers stay extractive with citations — reference only, never a diagnosis or personal dosage advice. The interface switches fully between Japanese, English and Chinese, and search results are available in all three languages.",
        highlight:
          "The PMDA over-the-counter catalogue crawl is complete: 9,352 products are served from official PMDA package inserts (the full enumerated catalogue is 9,919 products), each transcribed record labelled pharmacist-review-pending with its source link. In English and Chinese modes the insert text is machine translated and marked “for reference only”, with the Japanese PMDA original shown alongside as the authoritative text. Tool-calling agent (triage → symptom search → PMDA lookup) with a visible call trace; retrieval, triage and symptom test suites documented.",
      },
      {
        category: "AUTOMATION · PYTHON",
        title: "Job Hunter — Config-Driven Job Screening Engine",
        description:
          "A screening engine for job postings, rebuilt in V4 around a config-driven rule layer: the screening rules live in configuration, not in code. Hard gates (required experience, Japanese-language level, employment type, location) run first, then fuzzy and synonym matching scores the postings that pass. Negation-aware detection reads “no remote work” correctly instead of matching the word “remote”.",
        highlight:
          "Rule engine covered by an automated test suite; every rejection carries a traceable, rule-based reason, and personal thresholds stay out of the reusable base layer.",
      },
      {
        category: "WEB BACKEND · JAVA",
        title: "Spring Boot Blog Admin",
        description:
          "A blog administration system with session-based login, user and post management, paginated fuzzy search, rich-text editing with image upload, and category statistics charts.",
        highlight:
          "Diagnosed a login interceptor that silently never ran — three stacked causes — fixed it, and moved passwords to BCrypt hashing. The rebuilt version, including the comment feature, is implemented and under local verification.",
      },
    ],
  },
  experience: {
    kicker: "03 — Experience",
    heading: "Experience.",
    items: [
      {
        period: "Feb 2026 — Sep 2026",
        role: "Engineer — Database Migration Project",
        org: "AgentSolution · Client: Japanese bank",
        points: [
          "SQL conversion validation between the source system and the Oracle target, confirming query-result consistency after migration.",
          "Data consistency verification: aggregate checks, sampling comparison, anomaly analysis and reporting.",
          "Wrote and maintained migration SOPs, test records and technical documentation in Japanese.",
        ],
        note: null,
      },
      {
        period: "2021 — 2025",
        role: "AI Micro-major",
        org: "Shandong University · alongside undergraduate studies",
        points: [
          "Coursework in machine learning, deep learning, natural language processing and computer vision.",
          "Hands-on practice in Python data analysis and model deployment.",
        ],
        note: null,
      },
      {
        period: "2024",
        role: "Spring Boot Blog — Training Project",
        org: "Personal training project",
        points: [
          "Blog admin system on Spring Boot + MyBatis + MySQL: session login, user and post management, paginated fuzzy search, rich-text editing with image upload, category statistics.",
          "Later review: diagnosed and fixed a login interceptor that never ran — three stacked causes — and moved passwords to BCrypt (details in the project card above).",
        ],
        note: null,
      },
      {
        period: "Nov 2023 — Dec 2023",
        role: "Cybersecurity Elite Training Camp",
        org: "Deloitte",
        points: [
          "Simulated consulting engagement for an EV maker's export to Europe: GDPR / WP.29 analysis, cross-border data compliance risks, and data-protection solution design.",
        ],
        note: null,
      },
      {
        period: "Apr 2022 — Sep 2022",
        role: "Embedded Developer",
        org: "RoboMaster Robotics Competition",
        points: [
          "STM32 embedded development and hardware debugging: motor control, sensor data acquisition and CAN communication.",
        ],
        note: null,
      },
      {
        period: "Sep 2021 — Jun 2025",
        role: "B.Eng., Blockchain Engineering",
        org: "Qilu University of Technology",
        points: [
          "Bachelor of Engineering in Blockchain Engineering.",
          "Second degree in Law (double degree / minor).",
        ],
        note: null,
      },
    ],
  },
  skills: {
    kicker: "04 — Skills",
    heading: "Skills.",
    groups: [
      {
        title: "Backend",
        skills: ["Java", "Spring Boot", "MyBatis", "MySQL"],
        description:
          "Web backend development: session-based login and interceptors, user and content management, XML dynamic SQL, paginated fuzzy search.",
      },
      {
        title: "Data",
        skills: ["SQL", "Python", "Data validation"],
        description:
          "Production data work: SQL conversion validation between source and Oracle target systems, data consistency checks, sampling comparison, anomaly reporting and migration documentation.",
      },
      {
        title: "AI Applications",
        skills: ["Python", "RAG", "LLM applications"],
        description:
          "Applied AI: retrieval-augmented question answering with source citations and safety refusal rules, rule-based matching and scoring, test sets with documented failure cases.",
      },
    ],
    alsoUsedLabel: "Also used",
    alsoUsed: [
      "Git",
      "GitHub",
      "Linux basics",
      "Streamlit",
      "SQLite",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  contact: {
    kicker: "05 — Contact",
    headingLine1: "Let's build",
    headingLine2: "something useful.",
    body: "I am looking for data engineering, junior engineer and AI solution roles in Tokyo, Japan. The fastest way to reach me is email — or browse the code first and ask me about it.",
    github: "GitHub ↗",
  },
  footer: {
    builtWith: "Built with Next.js · Source on GitHub ↗",
  },
};

export type Dictionary = typeof en;
