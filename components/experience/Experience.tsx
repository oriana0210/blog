"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section
      id="experience"
      className="scroll-mt-24 border-b border-black/10 bg-zinc-50 px-6 py-24 transition-colors duration-700 dark:border-white/10 dark:bg-zinc-950 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-black/40 dark:text-white/40">
            {t.experience.kicker}
          </p>

          <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            {t.experience.heading}
          </h2>

          <div className="mt-14 flex flex-col gap-6">
            {t.experience.items.map((item, index) => (
              <motion.article
                key={item.role}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="grid gap-4 rounded-3xl border border-black/10 bg-white p-7 dark:border-white/10 dark:bg-black sm:p-8 md:grid-cols-[220px_1fr] md:gap-10"
              >
                <p className="font-mono text-sm text-black/40 dark:text-white/40">
                  {item.period}
                </p>

                <div>
                  <h3 className="text-xl font-semibold leading-snug">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-black/45 dark:text-white/45">
                    {item.org}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {item.points.map((point) => (
                      <li
                        key={point.slice(0, 32)}
                        className="flex gap-3 text-sm leading-7 text-black/60 dark:text-white/60"
                      >
                        <span className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-black/30 dark:bg-white/30" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {item.note && (
                    <p className="mt-4 border-t border-black/10 pt-4 text-xs leading-5 text-black/40 dark:border-white/10 dark:text-white/40">
                      {item.note}
                    </p>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
