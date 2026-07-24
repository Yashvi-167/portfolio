"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import Tilt from 'react-parallax-tilt';

const projects = [
  {
    title: "AI Resume Analyzer",
    description: "An intelligent platform that parses, scores, and provides actionable feedback on resumes using NLP and machine learning models to help candidates pass ATS systems.",
    tech: ["Next.js", "Python", "FastAPI", "OpenAI", "Tailwind"],
    category: "AI/ML",
    github: "#",
    live: "#"
  },
  {
    title: "AgriBridge",
    description: "A comprehensive solution connecting farmers directly with buyers, eliminating middlemen. Features real-time market prices, weather forecasting, and secure transactions.",
    tech: ["React", "Node.js", "PostgreSQL", "Express"],
    category: "Full Stack",
    github: "#",
    live: "#"
  },
  {
    title: "BizManager",
    description: "An all-in-one business management dashboard featuring employee tracking, payroll management, and interactive data visualization for analytics.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "Recharts"],
    category: "Full Stack",
    github: "#",
    live: "#"
  },
  {
    title: "Finance Tracker",
    description: "A personal finance application allowing users to track expenses, set budgets, and visualize their financial health with beautiful interactive charts.",
    tech: ["React", "TypeScript", "Tailwind", "Firebase"],
    category: "Frontend",
    github: "#",
    live: "#"
  },
  {
    title: "E-commerce Platform",
    description: "A highly optimized, scalable online store with secure authentication, Stripe payment integration, and a custom admin CMS for product management.",
    tech: ["Next.js", "Stripe", "MongoDB", "Redux"],
    category: "Full Stack",
    github: "#",
    live: "#"
  }
];

const categories = ["All", "Full Stack", "AI/ML", "Frontend"];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const filteredProjects = projects.filter(project => 
    filter === "All" ? true : project.category === filter
  );

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Featured Projects</h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">A selection of my strongest real-world work.</p>
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === cat 
                  ? 'bg-foreground text-background shadow-lg' 
                  : 'glass hover:bg-foreground/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.title}
                className="group relative glass p-8 rounded-3xl overflow-hidden hover:-translate-y-2 transition-transform duration-300 flex flex-col h-full"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
                
                <Tilt 
                  glareEnable={true} 
                  glareMaxOpacity={0.15} 
                  glarePosition="all" 
                  scale={1.02} 
                  transitionSpeed={2000}
                  className="relative z-10 flex flex-col h-full w-full"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="text-sm font-mono text-blue-500 bg-blue-500/10 px-3 py-1 rounded-full">
                      {project.category}
                    </div>
                    <div className="flex gap-4">
                      <a href={project.github} className="text-foreground/50 hover:text-foreground transition-colors">
                        <FaGithub size={20} />
                      </a>
                      <a href={project.live} className="text-foreground/50 hover:text-foreground transition-colors">
                        <ExternalLink size={20} />
                      </a>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-500 transition-colors">{project.title}</h3>
                  <p className="text-foreground/70 mb-8 flex-grow">{project.description}</p>
                  
                  <ul className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((tech) => (
                      <li key={tech} className="text-xs font-mono px-2 py-1 bg-foreground/5 rounded border border-foreground/10">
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
