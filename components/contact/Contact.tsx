"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-white/10 px-6 py-32"
    >
      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">
            Contact
          </p>

          <h2 className="text-5xl font-semibold tracking-tight md:text-7xl">
            Let&apos;s build
            <br />
            something useful.
          </h2>

          <p className="mx-auto mt-8 max-w-xl text-lg leading-8 text-zinc-500">
            Interested in AI products, engineering, collaboration or just
            exchanging ideas? Let&apos;s talk.
          </p>

          <a
            href="mailto:hello@example.com"
            className="mt-10 inline-flex rounded-full bg-white px-8 py-4 font-medium text-black transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.15)]"
          >
            Get in touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}