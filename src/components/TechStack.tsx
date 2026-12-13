"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Database, Layout, Server, Settings, Code2 } from "lucide-react";
import Tilt from "react-parallax-tilt";
import TechSphereCanvas from "@/components/3d/TechSphereCanvas";

const skills = [
  {
    category: "Languages",
    accent: "from-sky-600 to-blue-600 dark:from-cyan-500 dark:to-blue-500",
    icon: <Code2 className="text-sky-700 dark:text-cyan-400" size={24} />,
    items: ["C", "C++", "JavaScript", "TypeScript", "Python"],
  },
  {
    category: "Frontend",
    accent: "from-pink-600 to-purple-600 dark:from-pink-500 dark:to-purple-500",
    icon: <Layout className="text-pink-700 dark:text-pink-400" size={24} />,
    items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Three.js"],
  },
  {
    category: "Backend",
    accent: "from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-cyan-500",
    icon: <Server className="text-emerald-700 dark:text-emerald-400" size={24} />,
    items: ["Node.js", "Express.js", "REST APIs", "Authentication"],
  },
  {
    category: "Database",
    accent: "from-purple-600 to-indigo-600 dark:from-purple-500 dark:to-indigo-500",
    icon: <Database className="text-purple-700 dark:text-purple-400" size={24} />,
    items: ["PostgreSQL", "Prisma", "MongoDB", "SQL"],
  },
  {
    category: "Tools & DevOps",
    accent: "from-orange-600 to-amber-600 dark:from-orange-400 dark:to-amber-500",
    icon: <Settings className="text-orange-700 dark:text-orange-400" size={24} />,
    items: ["Git", "GitHub", "Vercel", "Postman", "Linux"],
  },
];

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  return (
    <section id="tech" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <span className="font-mono text-xs font-semibold tracking-widest uppercase text-sky-700 dark:text-cyan-400 block mb-2">
            02 // ARSENAL
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Interactive <span className="glow-text">Tech Stack</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Spin the 3D tech constellation or click any node to inspect my core engineering stack.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive 3D Tech Sphere */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <TechSphereCanvas
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              hoveredTech={hoveredTech}
              onHoverTech={(tech) => setHoveredTech(tech)}
            />
          </motion.div>

          {/* Categorized Skill Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {skills.map((skill, index) => {
              const isSelected = activeCategory === skill.category;
              const isDimmed = activeCategory !== null && !isSelected;

              return (
                <motion.div
                  key={skill.category}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  onClick={() =>
                    setActiveCategory(isSelected ? null : skill.category)
                  }
                  className={`cursor-pointer transition-opacity duration-300 ${
                    index === skills.length - 1 ? "sm:col-span-2" : ""
                  } ${isDimmed ? "opacity-50" : "opacity-100"}`}
                >
                  <Tilt
                    glareEnable={true}
                    glareMaxOpacity={0.12}
                    glarePosition="all"
                    scale={1.02}
                    transitionSpeed={1600}
                    className={`cyber-card p-6 rounded-2xl h-full relative overflow-hidden ${
                      isSelected
                        ? "ring-2 ring-sky-600 dark:ring-cyan-400/70 border-sky-600 dark:border-cyan-400/60"
                        : ""
                    }`}
                  >
                    <div
                      className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${skill.accent}`}
                    />

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                          {skill.icon}
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                          {skill.category}
                        </h3>
                      </div>
                      <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {skill.items.length} TOOLS
                      </span>
                    </div>

                    <ul className="flex flex-wrap gap-2">
                      {skill.items.map((tech) => {
                        const isHoveredMatch =
                          hoveredTech &&
                          tech.toLowerCase().includes(hoveredTech.toLowerCase());
                        return (
                          <li
                            key={tech}
                            className={`px-3 py-1 text-xs sm:text-sm font-mono rounded-full border transition-all ${
                              isHoveredMatch
                                ? "bg-sky-600 text-white border-sky-700 dark:bg-cyan-500/20 dark:border-cyan-400 dark:text-cyan-300 scale-105"
                                : "bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-200 dark:border-white/10 dark:hover:bg-white/10"
                            }`}
                          >
                            {tech}
                          </li>
                        );
                      })}
                    </ul>
                  </Tilt>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
