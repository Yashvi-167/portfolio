"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Award, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const contributionGrid = [
  [1, 3, 2, 0, 2, 4, 3, 1, 2, 3, 4, 2, 1, 0, 2, 3, 4, 2, 3, 4],
  [2, 1, 4, 3, 1, 2, 4, 3, 0, 2, 3, 4, 2, 3, 1, 2, 3, 4, 2, 3],
  [0, 2, 3, 4, 2, 1, 2, 4, 3, 1, 2, 3, 4, 2, 3, 4, 2, 1, 3, 4],
  [3, 4, 2, 1, 3, 4, 2, 1, 2, 4, 3, 2, 1, 3, 4, 2, 3, 4, 2, 1],
  [1, 2, 3, 2, 4, 3, 1, 2, 4, 3, 1, 2, 3, 4, 2, 1, 4, 3, 2, 4],
];

const levelColors = [
  "bg-slate-200 dark:bg-white/5",
  "bg-sky-200 dark:bg-cyan-500/25",
  "bg-sky-400 dark:bg-cyan-500/45",
  "bg-blue-600 dark:bg-cyan-400/75",
  "bg-purple-600 shadow-[0_0_6px_rgba(147,51,234,0.35)] dark:bg-purple-400 dark:shadow-[0_0_8px_rgba(168,85,247,0.65)]",
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="font-mono text-xs font-semibold tracking-widest uppercase text-sky-700 dark:text-cyan-400 block mb-2">
            04 // JOURNEY
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Experience &amp; <span className="glow-text">Achievements</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Real-world product building, academic excellence, and open-source momentum.
          </p>
        </motion.div>

        <div className="space-y-10">
          {/* Work Experience: Veloura */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative pl-8 border-l-2 border-sky-600/35 dark:border-cyan-500/30"
          >
            <div className="absolute -left-[21px] top-0 bg-background border-4 border-sky-600 dark:border-cyan-400 p-2 rounded-full shadow-[0_0_14px_rgba(2,132,199,0.35)] dark:shadow-[0_0_16px_rgba(34,211,238,0.5)]">
              <Briefcase size={16} className="text-sky-700 dark:text-cyan-400" />
            </div>
            <div className="cyber-card p-8 rounded-2xl">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3 mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Developer / Founder
                  </h3>
                  <a
                    href="https://www.thevelouraofficial.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-lg text-sky-700 dark:text-cyan-400 font-semibold hover:underline"
                  >
                    <span>Veloura (Clothing Brand Website)</span>
                    <ExternalLink size={16} />
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono font-semibold text-sky-800 dark:text-cyan-300 bg-sky-100 dark:bg-cyan-500/10 border border-sky-200 dark:border-cyan-500/20 px-3 py-1 rounded-full">
                    2023 - Present
                  </span>
                  <a
                    href="https://www.thevelouraofficial.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-white bg-gradient-to-r from-sky-600 to-purple-600 dark:from-cyan-500 dark:to-purple-600 px-3 py-1 rounded-full hover:opacity-90 transition-opacity"
                  >
                    Visit Live Site <ExternalLink size={12} />
                  </a>
                </div>
              </div>
              <p className="text-slate-700 dark:text-slate-300 mb-4 leading-relaxed">
                Architected and launched a complete e-commerce brand platform from scratch at{" "}
                <a
                  href="https://www.thevelouraofficial.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-700 dark:text-cyan-400 font-medium underline underline-offset-4"
                >
                  thevelouraofficial.in
                </a>{" "}
                &mdash; owning storefront UX, payment checkout flows, inventory management, and performance optimization.
              </p>
              <ul className="list-disc list-inside text-slate-700 dark:text-slate-300 space-y-2 marker:text-sky-600 dark:marker:text-cyan-400 text-sm sm:text-base">
                <li>
                  Boosted user engagement by 40% through mobile-first responsive UI and fast page loads.
                </li>
                <li>
                  Built a custom product &amp; order CMS for seamless catalog updates.
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Education & Academic Highlights */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative pl-8 border-l-2 border-purple-600/35 dark:border-purple-500/30"
          >
            <div className="absolute -left-[21px] top-0 bg-background border-4 border-purple-600 dark:border-purple-400 p-2 rounded-full shadow-[0_0_14px_rgba(147,51,234,0.35)] dark:shadow-[0_0_16px_rgba(168,85,247,0.5)]">
              <GraduationCap size={16} className="text-purple-700 dark:text-purple-400" />
            </div>
            <div className="cyber-card p-8 rounded-2xl">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Computer Engineering Student
                  </h3>
                  <h4 className="text-lg text-purple-700 dark:text-purple-400 font-semibold">
                    Academic Highlights &amp; Core CS
                  </h4>
                </div>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                Maintaining strong academic performance while building full-stack and AI/ML projects, participating in hackathons, and mastering Data Structures, Algorithms, DBMS, and System Design.
              </p>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative pl-8 border-l-2 border-emerald-600/35 dark:border-emerald-500/30"
          >
            <div className="absolute -left-[21px] top-0 bg-background border-4 border-emerald-600 dark:border-emerald-400 p-2 rounded-full shadow-[0_0_14px_rgba(5,150,105,0.35)] dark:shadow-[0_0_16px_rgba(52,211,153,0.45)]">
              <Award size={16} className="text-emerald-700 dark:text-emerald-400" />
            </div>
            <div className="cyber-card p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                Certifications
              </h3>
              <ul className="list-disc list-inside text-slate-700 dark:text-slate-300 space-y-2 marker:text-emerald-600 dark:marker:text-emerald-400">
                <li>
                  <span className="font-semibold text-slate-950 dark:text-white">
                    Udemy Full Stack Web Development Bootcamp
                  </span>{" "}
                  &mdash; End-to-end modern web development, APIs, databases, and cloud deployment.
                </li>
                <li>
                  Additional coursework in Python, C++, and AI/ML fundamentals.
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* GitHub Contribution Matrix Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 cyber-card p-7 rounded-3xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-sky-100 dark:bg-cyan-500/10 text-sky-700 dark:text-cyan-400 border border-sky-200 dark:border-cyan-500/20">
                <FaGithub size={22} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  GitHub Activity &amp; Code
                </h3>
                <p className="text-xs font-mono text-slate-600 dark:text-slate-400">
                  @Yashvi-167 &bull; Continuous Shipping
                </p>
              </div>
            </div>
            <a
              href="https://github.com/Yashvi-167"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-sky-100 dark:bg-white/5 dark:hover:bg-cyan-500/15 border border-slate-300 dark:border-white/10 hover:border-sky-600 dark:hover:border-cyan-400/40 text-sm font-mono font-medium text-slate-800 dark:text-slate-200 transition-all w-fit"
            >
              View Profile <ExternalLink size={14} />
            </a>
          </div>

          <div className="overflow-x-auto pb-1">
            <div className="grid grid-rows-5 gap-1.5 min-w-[540px]">
              {contributionGrid.map((row, rIdx) => (
                <div
                  key={rIdx}
                  className="grid gap-1.5"
                  style={{ gridTemplateColumns: "repeat(20, minmax(0, 1fr))" }}
                >
                  {row.map((level, cIdx) => (
                    <div
                      key={`${rIdx}-${cIdx}`}
                      className={`h-3.5 rounded-[3px] transition-transform hover:scale-125 ${levelColors[level]}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
