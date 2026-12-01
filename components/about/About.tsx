"use client";

import { motion } from "framer-motion";

const capabilities = [
  {
    number: "01",
    title: "Data Engineering",
    description:
      "SQL conversion validation, data consistency checks and migration documentation on a core banking system — work where a wrong number is not an option.",
  },
  {
    number: "02",
    title: "Applied AI",
    description:
      "RAG proof-of-concepts and automation tools built end to end, with test sets, documented failure cases and fixes — not demos that only work once.",
  },
  {
    number: "03",
    title: "Engineering + Law",
    description:
      "A computer science degree plus a law double degree: a long-term asset for compliance-aware data work, and a reason I read requirements — and regulations — carefully.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden border-b border-black/10 bg-[#ecece7] px-6 py-24 transition-colors duration-700 dark:border-white/10 dark:bg-[#0b0c10] sm:py-32"
    >
      <motion.div
        className="pointer-events-none absolute -right-40 top-20 z-0 h-[450px] w-[450px] rounded-full bg-violet-400/20 blur-[130px] dark:bg-violet-600/16"
        animate={{
          x: [0, -70, 30, 0],
          y: [0, 40, -30, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-black/40 dark:text-white/40">
            01 — About
          </p>
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Verify first.
            <br />
            <span className="text-black/35 dark:text-white/35">
              Then build.
            </span>
          </h2>
        </div>

        <div>
          <div className="max-w-2xl text-base leading-8 text-black/65 dark:text-white/65 sm:text-lg">
            <p>
              I am an engineer in Tokyo working across data engineering and
              applied AI. My professional experience is in financial data: on
              a Japanese bank&apos;s database migration project, I owned SQL
              conversion validation and data consistency verification, and
              produced the documentation the delivery depended on.
            </p>
            <p className="mt-5">
              I now build the same way I verified: small, complete systems —
              a job-matching automation tool, a citation-backed RAG
              assistant — each with tests and honest records of what failed.
              English is my primary working language; I am based in Tokyo
              and available immediately.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {capabilities.map((item, index) => (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="rounded-3xl border border-black/10 bg-white/60 p-6 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <span className="font-mono text-sm text-black/35 dark:text-white/35">
                  {item.number}
                </span>
                <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-6 text-black/55 dark:text-white/55">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
