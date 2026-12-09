"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

const factNumbers = ["01", "02", "03"];

export default function About() {
  const { t } = useLanguage();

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
            {t.about.kicker}
          </p>
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            {t.about.heading}
          </h2>
        </div>

        <div>
          <div className="max-w-2xl text-base leading-8 text-black/65 dark:text-white/65 sm:text-lg">
            {t.about.paragraphs.map((paragraph, index) => (
              <p key={index} className={index > 0 ? "mt-5" : undefined}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {t.about.facts.map((item, index) => (
              <motion.article
                key={factNumbers[index]}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="rounded-3xl border border-black/10 bg-white/60 p-6 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <span className="font-mono text-sm text-black/35 dark:text-white/35">
                  {factNumbers[index]}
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
