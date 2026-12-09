"use client";

import { motion } from "framer-motion";
import { SITE } from "@/lib/site";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden border-b border-black/10 bg-[#f5f5f2] px-6 transition-colors duration-700 dark:border-white/10 dark:bg-[#050505]"
    >
      {/* 光晕层：不使用负 z-index */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <motion.div
          className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400/25 blur-[120px] dark:bg-blue-600/20"
          animate={{
            x: [-40, 50, -20, -40],
            y: [-20, 40, -30, -20],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute left-[10%] top-[20%] h-[320px] w-[320px] rounded-full bg-violet-400/20 blur-[110px] dark:bg-violet-600/18"
          animate={{
            x: [0, 80, -30, 0],
            y: [0, -40, 40, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-[10%] right-[10%] h-[300px] w-[300px] rounded-full bg-cyan-400/18 blur-[110px] dark:bg-cyan-600/15"
          animate={{
            x: [0, -70, 30, 0],
            y: [0, 30, -20, 0],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* 内容层 */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 flex max-w-6xl flex-col items-center pt-20 text-center"
      >
        <p className="mb-7 text-sm font-medium uppercase tracking-[0.32em] text-black/45 dark:text-white/45">
          {t.hero.location} · {t.hero.availability}
        </p>

        <h1 className="text-5xl font-semibold leading-[1.03] tracking-[-0.04em] text-black sm:text-6xl md:text-7xl lg:text-8xl dark:text-white">
          {SITE.name}
        </h1>

        <p className="mt-6 text-xl font-medium tracking-tight text-black/70 dark:text-white/70 sm:text-2xl">
          {t.hero.role}
        </p>

        <p className="mt-8 max-w-2xl text-base leading-7 text-black/50 dark:text-white/50 sm:text-lg">
          {t.hero.intro}
        </p>

        <p className="mt-5 text-sm font-medium text-black/45 dark:text-white/45">
          {t.hero.languages}
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <motion.a
            href="#projects"
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-black px-7 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/85"
          >
            {t.hero.viewProjects}
          </motion.a>

          <motion.a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full border border-black/10 bg-white/60 px-7 py-3 text-sm font-medium text-black shadow-sm backdrop-blur-xl transition hover:bg-white/80 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
          >
            {t.hero.github}
          </motion.a>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-9 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-black/35 dark:text-white/35"
        animate={{ y: [0, 7, 0] }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
        }}
      >
        <span>{t.hero.scroll}</span>
        <span className="h-8 w-px bg-black/20 dark:bg-white/20" />
      </motion.div>
    </section>
  );
}
