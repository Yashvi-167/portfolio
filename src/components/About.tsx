"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">About Me</h2>
          <div className="w-20 h-1 bg-foreground rounded-full"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex-1 space-y-6 text-lg text-foreground/70"
          >
            <p>
              Hello! I'm <span className="font-semibold text-foreground">Yashvi</span>, a passionate Computer Engineering student and Full Stack Developer. I thrive on architecting and developing scalable, efficient, and beautifully designed web applications.
            </p>
            <p>
              My journey began with a deep curiosity about how digital products are built from the ground up. Today, I've had the privilege of developing solutions like AI Resume Analyzers, E-commerce platforms, and sophisticated management systems.
            </p>
            <p>
              My ultimate career goal is to seamlessly merge Full-Stack development with <span className="font-semibold text-foreground">AI & Machine Learning</span>, creating intelligent applications that solve real-world problems and push the boundaries of what the web can do.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex-1 w-full max-w-sm relative group"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden glass p-2">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
              {/* Note: Using standard img for layout simplicity without requiring configured next/image domains, but you can swap to next/image easily */}
              <img 
                src="/profile.png" 
                alt="Yashvi Profile" 
                className="w-full h-full object-cover rounded-xl filter grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
            {/* Decorative background blob */}
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl opacity-20 group-hover:opacity-40 blur-xl transition-opacity duration-500 -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
