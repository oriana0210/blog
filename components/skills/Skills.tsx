"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

const groupNumbers = ["01", "02", "03"];

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section
      id="skills"
      className="scroll-mt-24 border-b border-black/10 bg-white px-6 py-24 transition-colors duration-700 dark:border-white/10 dark:bg-black sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-black/40 dark:text-white/40">
            {t.skills.kicker}
          </p>

          <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            {t.skills.heading}
          </h2>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {t.skills.groups.map((group, index) => (
              <motion.article
                key={groupNumbers[index]}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="rounded-3xl border border-black/10 bg-zinc-50 p-7 dark:border-white/10 dark:bg-zinc-950 sm:p-8"
              >
                <span className="font-mono text-sm text-black/35 dark:text-white/35">
                  {groupNumbers[index]}
                </span>
                <h3 className="mt-5 text-xl font-semibold">{group.title}</h3>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-black/10 px-3 py-1 text-xs text-black/55 dark:border-white/10 dark:text-white/55"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <p className="mt-5 text-sm leading-7 text-black/55 dark:text-white/55">
                  {group.description}
                </p>
              </motion.article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="mr-2 text-xs font-medium uppercase tracking-[0.2em] text-black/40 dark:text-white/40">
              {t.skills.alsoUsedLabel}
            </span>
            {t.skills.alsoUsed.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-black/10 px-3 py-1 text-xs text-black/55 dark:border-white/10 dark:text-white/55"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
