"use client";

import { motion } from "framer-motion";

const capabilities = [
  {
    number: "01",
    title: "AI Workflow",
    description:
      "Design practical AI workflows that connect models, tools and business processes.",
  },
  {
    number: "02",
    title: "RAG & AI Agent",
    description:
      "Build knowledge-driven applications with retrieval, tools and agentic workflows.",
  },
  {
    number: "03",
    title: "Enterprise AI",
    description:
      "Turn business requirements into usable AI solutions, PoCs and production-ready systems.",
  },
];

export default function About() {
  return (
    <section
  id="about"
  className="relative scroll-mt-24 overflow-hidden border-b border-black/10 bg-[#ecece7] px-6 py-32 transition-colors duration-700 dark:border-white/10 dark:bg-[#0b0c10]"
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

  <div className="relative z-10 mx-auto grid max-w-7xl gap-16 md:grid-cols-[0.8fr_1.2fr]">