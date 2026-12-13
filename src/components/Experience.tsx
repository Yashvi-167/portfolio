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
  "bg-foreground/5",
  "bg-cyan-500/25",
  "bg-cyan-500/45",
  "bg-cyan-400/75",
  "bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.65)]",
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
          <span className="font-mono text-xs tracking-widest uppercase text-cyan-500 block mb-2">
            04 // JOURNEY
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Experience &amp; <span className="glow-text">Achievements</span>
          </h2>
          <p className="text-foreground/65">
            Real-world product building, academic excellence, and open-source momentum.
          </p>
        </motion.div>

        <div className="space-y-10">
          {/* Work Experience: Veloura */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative pl-8 border-l-2 border-cyan-500/30"
          >
            <div className="absolute -left-[21px] top-0 bg-background border-4 border-cyan-400 p-2 rounded-full shadow-[0_0_16px_rgba(34,211,238,0.5)]">
              <Briefcase size={16} className="text-cyan-400" />
            </div>
            <div className="cyber-card p-8 rounded-2xl">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold">Developer / Founder</h3>
                  <h4 className="text-lg text-cyan-500 font-medium">
                    Veloura (Clothing Brand Website)
                  </h4>
                </div>
                <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full mt-2 md:mt-0 w-fit">
                  2023 - Present
                </span>
              </div>
              <p className="text-foreground/75 mb-4 leading-relaxed">
                Architected and launched a complete e-commerce brand platform from scratch — owning storefront UX, payment checkout flows, inventory management, and performance optimization.
              </p>
              <ul className="list-disc list-inside text-foreground/70 space-y-2 marker:text-cyan-400 text-sm sm:text-base">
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
            className="relative pl-8 border-l-2 border-purple-500/30"
          >
            <div className="absolute -left-[21px] top-0 bg-background border-4 border-purple-400 p-2 rounded-full shadow-[0_0_16px_rgba(168,85,247,0.5)]">
              <GraduationCap size={16} className="text-purple-400" />
            </div>
            <div className="cyber-card p-8 rounded-2xl">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold">
                    Computer Engineering Student
                  </h3>
                  <h4 className="text-lg text-purple-400 font-medium">
                    Academic Highlights &amp; Core CS
                  </h4>
                </div>
              </div>
              <p className="text-foreground/75 leading-relaxed">
                Maintaining strong academic performance while building full-stack and AI/ML projects, participating in hackathons, and mastering Data Structures, Algorithms, DBMS, and System Design.
              </p>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative pl-8 border-l-2 border-emerald-500/30"
          >
            <div className="absolute -left-[21px] top-0 bg-background border-4 border-emerald-400 p-2 rounded-full shadow-[0_0_16px_rgba(52,211,153,0.45)]">
              <Award size={16} className="text-emerald-400" />
            </div>
            <div className="cyber-card p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-3">Certifications</h3>
              <ul className="list-disc list-inside text-foreground/75 space-y-2 marker:text-emerald-400">
                <li>
                  <span className="font-semibold text-foreground">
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
              <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <FaGithub size={22} />
              </div>
              <div>
                <h3 className="text-lg font-bold">GitHub Activity &amp; Code</h3>
                <p className="text-xs font-mono text-foreground/60">
                  @Yashvi-167 &bull; Continuous Shipping
                </p>
              </div>
            </div>
            <a
              href="https://github.com/Yashvi-167"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-foreground/5 hover:bg-cyan-500/15 border border-foreground/10 hover:border-cyan-400/40 text-sm font-mono transition-all w-fit"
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
