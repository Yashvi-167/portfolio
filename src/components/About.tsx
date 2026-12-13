"use client";

import { motion } from "framer-motion";
import { Cpu, Layers, Rocket } from "lucide-react";

const highlights = [
  {
    icon: <Layers size={18} className="text-sky-700 dark:text-cyan-400" />,
    title: "Full-Stack Systems",
    desc: "Next.js, TypeScript, Node.js, PostgreSQL & Prisma.",
  },
  {
    icon: <Cpu size={18} className="text-purple-700 dark:text-purple-400" />,
    title: "AI / ML Engineering",
    desc: "Intelligent NLP & automation pipelines integrated in web apps.",
  },
  {
    icon: <Rocket size={18} className="text-blue-700 dark:text-blue-400" />,
    title: "Product Builder",
    desc: "Founder & lead developer behind Veloura e-commerce.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="font-mono text-xs font-semibold tracking-widest uppercase text-sky-700 dark:text-cyan-400 block mb-2">
            01 // IDENTITY
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            About <span className="glow-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-600 to-purple-600 dark:from-cyan-400 dark:to-purple-500 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 space-y-6 text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed"
          >
            <p>
              Hello! I&apos;m{" "}
              <span className="font-semibold text-slate-950 dark:text-white">
                Yashvi Shingala
              </span>
              , a Computer Engineering student and Full Stack Developer
              passionate about crafting fast, scalable, and visually memorable
              web products.
            </p>
            <p>
              From launching{" "}
              <a
                href="https://www.thevelouraofficial.in/"
                target="_blank"
                rel="noreferrer"
                className="text-sky-700 dark:text-cyan-400 font-semibold hover:underline"
              >
                Veloura
              </a>{" "}
              as Founder &amp; Developer to engineering platforms like an{" "}
              <span className="text-slate-950 dark:text-white font-semibold">
                AI Resume Analyzer
              </span>
              ,{" "}
              <span className="text-slate-950 dark:text-white font-semibold">
                AgriBridge
              </span>
              , and{" "}
              <span className="text-slate-950 dark:text-white font-semibold">
                BizManager
              </span>
              , I love owning the entire stack from database schema to 3D
              frontend polish.
            </p>
            <p>
              My focus is bridging{" "}
              <span className="font-semibold text-slate-950 dark:text-white">
                Full-Stack Architecture
              </span>{" "}
              with{" "}
              <span className="font-semibold text-purple-700 dark:text-purple-400">
                AI &amp; Machine Learning
              </span>{" "}
              to build intelligent software that solves real-world problems.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="cyber-card p-4 rounded-2xl space-y-2"
                >
                  <div className="p-2 w-fit rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Cyber Holographic Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="lg:col-span-5 w-full max-w-sm mx-auto relative group"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden cyber-card p-2.5">
              {/* HUD Corner Accents */}
              <div className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-sky-600 dark:border-cyan-400 z-20 rounded-tl-md" />
              <div className="pointer-events-none absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-purple-600 dark:border-purple-400 z-20 rounded-tr-md" />
              <div className="pointer-events-none absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-purple-600 dark:border-purple-400 z-20 rounded-bl-md" />
              <div className="pointer-events-none absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-sky-600 dark:border-cyan-400 z-20 rounded-br-md" />

              <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/10 via-transparent to-purple-500/15 z-10 opacity-30 group-hover:opacity-65 transition-opacity duration-500 rounded-3xl pointer-events-none" />

              <img
                src="/profile.png"
                alt="Yashvi Shingala Profile"
                className="w-full h-full object-cover rounded-2xl group-hover:scale-[1.03] transition-transform duration-500"
              />

              <div className="absolute bottom-5 left-5 right-5 z-20 bg-slate-900/85 dark:bg-[#0b0724]/85 backdrop-blur-md border border-white/15 px-4 py-2.5 rounded-xl flex items-center justify-between text-xs font-mono text-white">
                <span className="text-cyan-300">DEV // YASHVI</span>
                <span className="text-slate-200">OPEN TO ROLES</span>
              </div>
            </div>

            <div className="absolute -inset-4 bg-gradient-to-r from-sky-500 via-blue-600 to-purple-600 rounded-[2rem] opacity-20 dark:opacity-25 group-hover:opacity-40 blur-2xl transition-opacity duration-500 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
