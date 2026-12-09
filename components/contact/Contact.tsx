"use client";

import { motion } from "framer-motion";
import { SITE } from "@/lib/site";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-zinc-50 px-6 py-28 transition-colors duration-700 dark:bg-zinc-950 sm:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-black/40 dark:text-white/40">
            {t.contact.kicker}
          </p>

          <h2 className="max-w-4xl text-5xl font-semibold tracking-tight sm:text-7xl">
            {t.contact.headingLine1}
            <br />
            <span className="text-black/35 dark:text-white/35">
              {t.contact.headingLine2}
            </span>
          </h2>

          <p className="mt-7 max-w-xl leading-7 text-black/55 dark:text-white/55">
            {t.contact.body}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex rounded-full bg-black px-7 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-1 dark:bg-white dark:text-black"
            >
              {SITE.email} ↗
            </a>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full border border-black/15 px-7 py-3 text-sm font-medium transition-transform hover:-translate-y-1 dark:border-white/15"
            >
              {t.contact.github}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
