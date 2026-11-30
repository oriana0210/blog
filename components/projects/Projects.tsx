"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    category: "AI APPLICATION",
    title: "AI Pharmacy Assistant",
    description:
      "An AI workflow designed to support pharmacy operations, information retrieval and practical business assistance.",
    tags: ["RAG", "AI Workflow", "LLM"],
    gradient: "from-emerald-500/20 via-transparent to-transparent",
  },
  {
    category: "AI CREATIVE",
    title: "Generative Visual System",
    description:
      "An experimental AI content workflow combining prompt engineering, image generation and cinematic video production.",
    tags: ["Prompt Engineering", "AI Video", "Workflow"],
    gradient: "from-violet-500/20 via-transparent to-transparent",
  },
  {
    category: "WEB PRODUCT",
    title: "Language Learning Assistant",
    description:
      "A browser-based learning assistant that provides contextual translation, vocabulary and language analysis while users browse.",
    tags: ["Next.js", "Chrome Extension", "AI"],
    gradient: "from-blue-500/20 via-transparent to-transparent",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-white/10 px-6 py-32"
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
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">
                Selected Projects
              </p>

              <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                Things I&apos;m building.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-zinc-500">
              A selection of experiments and products exploring AI,
              automation, software and digital experiences.
            </p>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -8 }}
                className="group relative min-h-[420px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.06]"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
                />

                <div className="relative flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium tracking-[0.2em] text-zinc-500">
                      {project.category}
                    </span>

                    <ArrowUpRight
                      size={20}
                      className="text-zinc-600 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                    />
                  </div>

                  <div className="mt-auto">
                    <h3 className="text-2xl font-semibold">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-zinc-500">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-zinc-400 backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}