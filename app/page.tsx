import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import Projects from "@/components/projects/Projects";
import Experience from "@/components/experience/Experience";
import Contact from "@/components/contact/Contact";
import { SITE } from "@/lib/site";

export default function Home() {
  return (
    <main className="bg-white text-black transition-colors duration-500 dark:bg-black dark:text-white">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Contact />

      <footer className="border-t border-black/10 px-6 py-7 dark:border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 text-xs text-black/40 dark:text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <span>
            {SITE.name} · {SITE.role} · {SITE.location}
          </span>
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-black dark:hover:text-white"
          >
            GitHub ↗
          </a>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </main>
  );
}
