"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import Hero3DCanvas from "@/components/3d/Hero3DCanvas";

export default function Hero() {
  const [text, setText] = useState("");
  const fullText = "Building scalable web apps & intelligent 3D experiences.";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 42);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      {/* Subtle cyber grid overlay */}
      <div className="absolute inset-0 cyber-grid-bg opacity-40 dark:opacity-50 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Typography & CTA */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass mb-7 text-xs sm:text-sm font-mono tracking-wide"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-500 dark:bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-600 dark:bg-cyan-500" />
              </span>
              <span className="text-slate-800 dark:text-slate-200 font-medium">
                Computer Engineering &bull; Full Stack Developer
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.2rem] font-extrabold tracking-tighter leading-[0.95] mb-6"
            >
              <span className="block text-foreground">Hi, I&apos;m</span>
              <span className="glow-text">Yashvi.</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-lg sm:text-2xl font-semibold text-sky-700 dark:text-cyan-300/90 mb-5 min-h-[3.5rem] lg:min-h-[2.25rem] font-mono"
            >
              {text}
              <span className="inline-block w-2 h-5 ml-1 bg-sky-600 dark:bg-cyan-400 align-middle animate-pulse" />
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="text-base sm:text-lg text-slate-700 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 mb-9 leading-relaxed"
            >
              I architect production-grade full-stack applications and AI-powered systems, merging clean engineering with interactive 3D web experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10"
            >
              <a
                href="#projects"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-sky-600 via-blue-600 to-purple-600 dark:from-cyan-500 dark:via-blue-600 dark:to-purple-600 text-white font-semibold shadow-[0_10px_28px_-5px_rgba(37,99,235,0.45)] dark:shadow-[0_0_30px_-5px_rgba(6,182,212,0.55)] hover:scale-[1.03] transition-all flex items-center justify-center gap-2"
              >
                View Projects <ArrowRight size={18} />
              </a>
              <a
                href="#contact"
                className="w-full sm:w-auto px-8 py-4 cyber-card text-slate-900 dark:text-white font-semibold rounded-xl hover:scale-[1.03] transition-all flex items-center justify-center gap-2"
              >
                Contact Me <Mail size={18} />
              </a>
            </motion.div>

            {/* Quick Highlight Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 pt-6 border-t border-slate-300 dark:border-white/10"
            >
              <div>
                <div className="text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">6+</div>
                <div className="text-xs font-mono text-slate-600 dark:text-slate-400 uppercase">
                  Shipped Apps
                </div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-sky-700 dark:text-cyan-400 flex items-center justify-center lg:justify-start gap-1">
                  Veloura <Sparkles size={14} />
                </div>
                <div className="text-xs font-mono text-slate-600 dark:text-slate-400 uppercase">
                  Founder & Dev
                </div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-purple-700 dark:text-purple-400">AI / ML</div>
                <div className="text-xs font-mono text-slate-600 dark:text-slate-400 uppercase">
                  + Full Stack
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Cyber Core */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <Hero3DCanvas />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
