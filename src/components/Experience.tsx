"use client";

import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Award } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-foreground/[0.02]">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Experience & Achievements</h2>
          <p className="text-foreground/60">My professional journey and academic highlights.</p>
        </motion.div>

        <div className="space-y-12">
          
          {/* Work Experience */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative pl-8 border-l-2 border-foreground/10"
          >
            <div className="absolute -left-[21px] top-0 bg-background border-4 border-blue-500 p-2 rounded-full">
              <Briefcase size={16} className="text-blue-500" />
            </div>
            <div className="glass p-8 rounded-2xl">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold">Developer / Founder</h3>
                  <h4 className="text-lg text-blue-500 font-medium">Veloura (Clothing Brand Website)</h4>
                </div>
                <span className="text-sm font-mono text-foreground/50 mt-2 md:mt-0">2023 - Present</span>
              </div>
              <p className="text-foreground/70 mb-4">
                Architected and developed a complete e-commerce platform for a clothing brand from scratch. Implemented secure payment gateways, inventory management, and a highly optimized, conversion-focused frontend.
              </p>
              <ul className="list-disc list-inside text-foreground/70 space-y-2 marker:text-blue-500">
                <li>Increased user engagement by 40% through responsive design.</li>
                <li>Built a custom CMS for seamless product updates.</li>
              </ul>
            </div>
          </motion.div>

          {/* Education & Achievements */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative pl-8 border-l-2 border-foreground/10"
          >
            <div className="absolute -left-[21px] top-0 bg-background border-4 border-purple-500 p-2 rounded-full">
              <GraduationCap size={16} className="text-purple-500" />
            </div>
            <div className="glass p-8 rounded-2xl">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold">Computer Engineering Student</h3>
                  <h4 className="text-lg text-purple-500 font-medium">Academic Highlights</h4>
                </div>
              </div>
              <p className="text-foreground/70 mb-4">
                Consistently maintaining top academic performance while actively participating in hackathons and building real-world projects. Strong foundation in Data Structures, Algorithms, and System Design.
              </p>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative pl-8 border-l-2 border-foreground/10"
          >
            <div className="absolute -left-[21px] top-0 bg-background border-4 border-green-500 p-2 rounded-full">
              <Award size={16} className="text-green-500" />
            </div>
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-2">Certifications</h3>
              <ul className="list-disc list-inside text-foreground/70 space-y-2 marker:text-green-500">
                <li><span className="font-semibold text-foreground">Udemy Full Stack Web Development Bootcamp</span> - Mastered modern MERN stack development and deployment.</li>
                <li>Various certificates in Python, C++, and AI/ML fundamentals.</li>
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
