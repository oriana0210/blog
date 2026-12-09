import { SITE } from "./site";

/**
 * Language-neutral structure for the three project cards, in display order.
 * All human-readable card text (category, title, description, highlight)
 * lives in the locale dictionaries under lib/i18n/, aligned by array index
 * with `projects.cards` — keep the two in the same order:
 *   0 Pharmacy Guide Japan · 1 Job Hunter · 2 Spring Boot Blog Admin
 * Tags stay language-neutral by design and are shared across locales.
 */
export type ProjectMeta = {
  tags: string[];
  gradient: string;
  repo: string;
  /** Empty string hides the Live Demo button. */
  demo: string;
};

export const projectMeta: ProjectMeta[] = [
  {
    tags: ["Python", "FastAPI", "Streamlit", "RAG", "Tool Calling"],
    gradient: "from-emerald-500/20 via-transparent to-transparent",
    repo: SITE.links.pharmacyRepo,
    demo: SITE.links.pharmacyDemo,
  },
  {
    tags: ["Python", "Streamlit", "Rule Engine"],
    gradient: "from-blue-500/20 via-transparent to-transparent",
    repo: SITE.links.jobHunterRepo,
    demo: SITE.links.jobHunterDemo,
  },
  {
    tags: ["Java", "Spring Boot", "MyBatis", "MySQL"],
    gradient: "from-violet-500/20 via-transparent to-transparent",
    repo: SITE.links.springRepo,
    demo: "",
  },
];
