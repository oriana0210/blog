"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projectMeta } from "@/lib/projects";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-b border-black/10 bg-white px-6 py-24 transition-colors duration-700 dark:border-white/10 dark:bg-black sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-black/40 dark:text-white/40">
                {t.projects.kicker}
              </p>

              <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
                {t.projects.headingLine1}
                <br />
                <span className="text-black/35 dark:text-white/35">
                  {t.projects.headingLine2}
                </span>
              </h2>
            </div>

            <p className="max-w-md leading-7 text-black/55 dark:text-white/55">
              {t.projects.intro}
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {t.projects.cards.map((card, index) => {
              const meta = projectMeta[index];
              return (
                <motion.article
                  key={card.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                  whileHover={{ y: -8 }}
                  className="group relative flex min-h-[380px] flex-col overflow-hidden rounded-3xl border border-black/10 bg-zinc-50 p-7 transition-colors duration-300 hover:border-black/20 dark:border-white/10 dark:bg-zinc-950 sm:p-8 dark:hover:border-white/20"
                >
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${meta.gradient} opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
                  />

                  <div className="relative flex h-full flex-col">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium tracking-[0.2em] text-black/40 dark:text-white/40">
                        {card.category}
                      </span>

                      <ArrowUpRight
                        size={20}
                        className="text-black/30 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-black dark:text-white/30 dark:group-hover:text-white"
                      />
                    </div>

                    <h3 className="mt-8 text-2xl font-semibold leading-snug">
                      {card.title}
                    </h3>

                    <p className="mt-4 flex-1 text-sm leading-7 text-black/60 dark:text-white/60">
                      {card.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {meta.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-black/10 px-3 py-1 text-xs text-black/55 dark:border-white/10 dark:text-white/55"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <p className="mt-6 border-t border-black/10 pt-4 text-xs leading-5 text-black/45 dark:border-white/10 dark:text-white/45">
                      {card.highlight}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={meta.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-black px-5 py-2 text-xs font-medium text-white transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-black"
                      >
                        {t.projects.sourceCode}
                      </a>
                      {meta.demo && (
                        <a
                          href={meta.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-black/15 px-5 py-2 text-xs font-medium transition-transform hover:-translate-y-0.5 dark:border-white/15"
                        >
                          {t.projects.liveDemo}
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
