"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Sparkles } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Tilt from "react-parallax-tilt";

const projects = [
  {
    title: "Veloura",
    description:
      "Production clothing brand storefront and e-commerce experience built from scratch with modern product showcases, responsive checkout, and custom catalog CMS.",
    tech: ["Next.js", "Tailwind CSS", "E-commerce", "CMS"],
    category: "Full Stack",
    highlight: "Live Production Brand • 40% Engagement Lift",
    accent: "from-sky-600 to-purple-600 dark:from-cyan-400 dark:to-purple-500",
    github: "https://github.com/Yashvi-167",
    live: "https://www.thevelouraofficial.in/",
  },
  {
    title: "AI Resume Analyzer",
    description:
      "An intelligent platform that parses, scores, and provides actionable feedback on resumes using NLP and machine learning models to help candidates pass ATS systems.",
    tech: ["Next.js", "Python", "FastAPI", "OpenAI", "Tailwind"],
    category: "AI/ML",
    highlight: "ATS Scoring + Instant AI Feedback",
    accent: "from-sky-600 to-blue-600 dark:from-cyan-400 dark:to-blue-500",
    github: "https://github.com/Yashvi-167",
    live: "https://github.com/Yashvi-167",
  },
  {
    title: "AgriBridge",
    description:
      "A comprehensive solution connecting farmers directly with buyers, eliminating middlemen. Features real-time market prices, weather forecasting, and secure transactions.",
    tech: ["React", "Node.js", "PostgreSQL", "Express"],
    category: "Full Stack",
    highlight: "Direct Farmer-to-Buyer Marketplace",
    accent: "from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-cyan-500",
    github: "https://github.com/Yashvi-167",
    live: "https://github.com/Yashvi-167",
  },
  {
    title: "BizManager",
    description:
      "An all-in-one business management dashboard featuring employee tracking, payroll management, and interactive data visualization for operations analytics.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "Recharts"],
    category: "Full Stack",
    highlight: "Role-Based Ops & Payroll Analytics",
    accent: "from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-indigo-500",
    github: "https://github.com/Yashvi-167",
    live: "https://github.com/Yashvi-167",
  },
  {
    title: "Finance Tracker",
    description:
      "A personal finance application allowing users to track expenses, set budgets, and visualize their financial health with responsive interactive charts.",
    tech: ["React", "TypeScript", "Tailwind", "Firebase"],
    category: "Frontend",
    highlight: "Real-Time Budget Telemetry",
    accent: "from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-500",
    github: "https://github.com/Yashvi-167",
    live: "https://github.com/Yashvi-167",
  },
  {
    title: "E-commerce Platform",
    description:
      "A highly optimized, scalable online store with secure authentication, Stripe payment integration, and a custom admin CMS for product management.",
    tech: ["Next.js", "Stripe", "MongoDB", "Redux"],
    category: "Full Stack",
    highlight: "Stripe Checkout + Custom CMS",
    accent: "from-pink-600 to-purple-600 dark:from-pink-400 dark:to-purple-500",
    github: "https://github.com/Yashvi-167",
    live: "https://github.com/Yashvi-167",
  },
];

const categories = ["All", "Full Stack", "AI/ML", "Frontend"];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const filteredProjects = projects.filter((project) =>
    filter === "All" ? true : project.category === filter
  );

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="font-mono text-xs font-semibold tracking-widest uppercase text-sky-700 dark:text-cyan-400 block mb-2">
            03 // WORK
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Featured <span className="glow-text">Projects</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Production-ready applications engineered with modern full-stack and AI technologies.
          </p>
        </motion.div>

        {/* Animated Sliding Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`relative px-6 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? "text-white"
                    : "cyber-card text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-600 to-purple-600 dark:from-cyan-500 dark:to-purple-600 shadow-[0_6px_20px_-2px_rgba(37,99,235,0.4)] dark:shadow-[0_0_20px_-2px_rgba(6,182,212,0.5)] -z-10"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.28 }}
                key={project.title}
                className="h-full"
              >
                <Tilt
                  glareEnable={true}
                  glareMaxOpacity={0.14}
                  glarePosition="all"
                  scale={1.02}
                  transitionSpeed={1800}
                  className="group relative cyber-card p-7 rounded-3xl overflow-hidden flex flex-col h-full"
                >
                  {/* Top Neon Accent Strip */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.accent}`}
                  />

                  <div className="flex justify-between items-start mb-5">
                    <span className="text-xs font-mono font-semibold text-sky-800 dark:text-cyan-300 bg-sky-100 dark:bg-cyan-500/10 border border-sky-200 dark:border-cyan-500/20 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-2">
                      {project.live !== project.github && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-white bg-gradient-to-r from-sky-600 to-purple-600 dark:from-cyan-500 dark:to-purple-600 px-3 py-1.5 rounded-full hover:opacity-90 transition-opacity"
                        >
                          <span>Live</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="p-2 rounded-full bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:text-sky-700 dark:hover:text-cyan-400 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
                      >
                        <FaGithub size={17} />
                      </a>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} Live Demo`}
                        className="p-2 rounded-full bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:text-purple-700 dark:hover:text-purple-400 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
                      >
                        <ExternalLink size={17} />
                      </a>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-sky-700 dark:group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>

                  <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-purple-700 dark:text-purple-300 mb-4">
                    <Sparkles size={12} />
                    <span>{project.highlight}</span>
                  </div>

                  <p className="text-sm text-slate-700 dark:text-slate-300 mb-7 flex-grow leading-relaxed">
                    {project.description}
                  </p>

                  <ul className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-slate-200 dark:border-white/10">
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="text-xs font-mono px-2.5 py-1 bg-slate-100 text-slate-800 border-slate-200 dark:bg-white/5 dark:text-slate-200 rounded-md border dark:border-white/10"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </Tilt>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
