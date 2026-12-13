"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Sparkles } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Tilt from "react-parallax-tilt";

const projects = [
  {
    title: "AI Resume Analyzer",
    description:
      "An intelligent platform that parses, scores, and provides actionable feedback on resumes using NLP and machine learning models to help candidates pass ATS systems.",
    tech: ["Next.js", "Python", "FastAPI", "OpenAI", "Tailwind"],
    category: "AI/ML",
    highlight: "ATS Scoring + Instant AI Feedback",
    accent: "from-cyan-400 to-blue-500",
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
    accent: "from-emerald-400 to-cyan-500",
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
    accent: "from-purple-400 to-indigo-500",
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
    accent: "from-blue-400 to-violet-500",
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
    accent: "from-pink-400 to-purple-500",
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
          <span className="font-mono text-xs tracking-widest uppercase text-cyan-500 block mb-2">
            03 // WORK
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Featured <span className="glow-text">Projects</span>
          </h2>
          <p className="text-foreground/65 max-w-2xl mx-auto">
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
                className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "text-white"
                    : "cyber-card text-foreground/75 hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 shadow-[0_0_20px_-2px_rgba(6,182,212,0.5)] -z-10"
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
                    <span className="text-xs font-mono text-cyan-600 dark:text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                    <div className="flex gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="p-2 rounded-full bg-foreground/5 text-foreground/60 hover:text-cyan-400 hover:bg-foreground/10 transition-colors"
                      >
                        <FaGithub size={17} />
                      </a>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} Live Demo`}
                        className="p-2 rounded-full bg-foreground/5 text-foreground/60 hover:text-purple-400 hover:bg-foreground/10 transition-colors"
                      >
                        <ExternalLink size={17} />
                      </a>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold mb-2 group-hover:text-cyan-500 dark:group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>

                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-purple-500 dark:text-purple-300 mb-4">
                    <Sparkles size={12} />
                    <span>{project.highlight}</span>
                  </div>

                  <p className="text-sm text-foreground/70 mb-7 flex-grow leading-relaxed">
                    {project.description}
                  </p>

                  <ul className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-foreground/10">
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="text-xs font-mono px-2.5 py-1 bg-foreground/5 rounded-md border border-foreground/10"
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
