import { SITE } from "./site";

export type Project = {
  category: string;
  title: string;
  description: string;
  /** Verifiable result / evidence line shown at the bottom of the card. */
  highlight: string;
  tags: string[];
  gradient: string;
  repo: string;
  /** Empty string hides the Live Demo button. */
  demo: string;
};

export const projects: Project[] = [
  {
    category: "AUTOMATION · PYTHON",
    title: "Job Hunter — AI Job-Matching Assistant",
    description:
      "A screening tool I built for my own job search: it imports postings, applies hard-rule filters (required experience, Japanese-language level, location), then fuzzy-matches skills and scores each posting against my profile to produce a ranked shortlist.",
    highlight:
      "Verified run: screened 14 real postings — 12 passed, 2 rejected, every rejection with a traceable rule-based reason.",
    tags: ["Python", "SQLite", "Streamlit"],
    gradient: "from-blue-500/20 via-transparent to-transparent",
    repo: SITE.links.jobHunterRepo,
    demo: SITE.links.jobHunterDemo,
  },
  {
    category: "AI APPLICATION · RAG",
    title: "Pharmacy AI Assistant — RAG PoC",
    description:
      "A question-answering assistant for a retail pharmacy scenario: a curated knowledge base with TF-IDF retrieval, answers that cite their sources, and safety rules that refuse personal medical advice instead of guessing.",
    highlight:
      "Full 20-question test log; two real defects found with out-of-set probes and fixed — failure cases documented, not hidden.",
    tags: ["Python", "RAG", "TF-IDF"],
    gradient: "from-emerald-500/20 via-transparent to-transparent",
    repo: SITE.links.pharmacyRepo,
    demo: SITE.links.pharmacyDemo,
  },
  {
    category: "WEB BACKEND · JAVA",
    title: "Spring Boot Blog Admin",
    description:
      "A blog administration system with session-based login, user and post management, paginated fuzzy search, rich-text editing with image upload, and category statistics charts.",
    highlight:
      "Diagnosed a login interceptor that silently never ran — three stacked causes — fixed it, and moved passwords to BCrypt hashing.",
    tags: ["Java", "Spring Boot", "MyBatis", "MySQL"],
    gradient: "from-violet-500/20 via-transparent to-transparent",
    repo: SITE.links.springRepo,
    demo: "",
  },
  {
    category: "WEB PRODUCT · THIS SITE",
    title: "Portfolio Site — Design & Delivery",
    description:
      "This website itself: designed and built as a small product, with a component architecture, dark/light themes, motion design, and a single source of truth for content and links so it stays easy to keep truthful.",
    highlight:
      "Next.js App Router, deployed on Vercel; every project above links to real code from here.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    gradient: "from-cyan-500/20 via-transparent to-transparent",
    repo: SITE.links.blogRepo,
    demo: "",
  },
];
