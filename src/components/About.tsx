"use client";

import { motion } from "framer-motion";
import { Cpu, Layers, Rocket } from "lucide-react";

const highlights = [
  {
    icon: <Layers size={18} className="text-cyan-400" />,
    title: "Full-Stack Systems",
    desc: "Next.js, TypeScript, Node.js, PostgreSQL & Prisma.",
  },
  {
    icon: <Cpu size={18} className="text-purple-400" />,
    title: "AI / ML Engineering",
    desc: "Intelligent NLP & automation pipelines integrated in web apps.",
  },
  {
    icon: <Rocket size={18} className="text-blue-400" />,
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
          <span className="font-mono text-xs tracking-widest uppercase text-cyan-500 block mb-2">
            01 // IDENTITY
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            About <span className="glow-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 space-y-6 text-base sm:text-lg text-foreground/75 leading-relaxed"
          >
            <p>
              Hello! I&apos;m{" "}
              <span className="font-semibold text-foreground">Yashvi</span>, a
              Computer Engineering student and Full Stack Developer passionate
              about crafting fast, scalable, and visually memorable web
              products.
            </p>
            <p>
              From launching{" "}
              <span className="text-cyan-500 font-medium">Veloura</span> as
              Founder &amp; Developer to engineering platforms like an{" "}
              <span className="text-foreground font-medium">
                AI Resume Analyzer
              </span>
              ,{" "}
              <span className="text-foreground font-medium">AgriBridge</span>,
              and{" "}
              <span className="text-foreground font-medium">BizManager</span>, I
              love owning the entire stack from database schema to 3D frontend
              polish.
            </p>
            <p>
              My focus is bridging{" "}
              <span className="font-semibold text-foreground">
                Full-Stack Architecture
              </span>{" "}
              with{" "}
              <span className="font-semibold text-purple-400">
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
                  <div className="p-2 w-fit rounded-lg bg-foreground/5 border border-foreground/10">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold text-sm text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-xs text-foreground/60 leading-relaxed">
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
              <div className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-cyan-400 z-20 rounded-tl-md" />
              <div className="pointer-events-none absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-purple-400 z-20 rounded-tr-md" />
              <div className="pointer-events-none absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-purple-400 z-20 rounded-bl-md" />
              <div className="pointer-events-none absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-cyan-400 z-20 rounded-br-md" />

              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/15 via-transparent to-purple-500/20 z-10 opacity-40 group-hover:opacity-75 transition-opacity duration-500 rounded-3xl pointer-events-none" />

              <img
                src="/profile.png"
                alt="Yashvi Profile"
                className="w-full h-full object-cover rounded-2xl group-hover:scale-[1.03] transition-transform duration-500"
              />

              <div className="absolute bottom-5 left-5 right-5 z-20 glass px-4 py-2.5 rounded-xl flex items-center justify-between text-xs font-mono">
                <span className="text-cyan-400">DEV // YASHVI</span>
                <span className="text-foreground/70">OPEN TO ROLES</span>
              </div>
            </div>

            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 rounded-[2rem] opacity-20 group-hover:opacity-40 blur-2xl transition-opacity duration-500 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
