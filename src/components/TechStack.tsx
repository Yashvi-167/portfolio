"use client";

import { motion } from 'framer-motion';
import { Database, Layout, Server, Settings, Code2 } from 'lucide-react';
import Tilt from 'react-parallax-tilt';

const skills = [
  {
    category: "Languages",
    icon: <Code2 className="mb-4 text-blue-500" size={32} />,
    items: ["C", "C++", "JavaScript", "TypeScript", "Python"]
  },
  {
    category: "Frontend",
    icon: <Layout className="mb-4 text-pink-500" size={32} />,
    items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "HTML/CSS"]
  },
  {
    category: "Backend",
    icon: <Server className="mb-4 text-green-500" size={32} />,
    items: ["Node.js", "Express.js", "REST APIs", "Authentication"]
  },
  {
    category: "Database",
    icon: <Database className="mb-4 text-purple-500" size={32} />,
    items: ["PostgreSQL", "Prisma", "MongoDB", "SQL"]
  },
  {
    category: "Tools & DevOps",
    icon: <Settings className="mb-4 text-orange-500" size={32} />,
    items: ["Git", "GitHub", "Vercel", "Postman", "Linux"]
  }
];

export default function TechStack() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300 } }
  };

  return (
    <section id="tech" className="py-24 bg-foreground/[0.02]">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Tech Stack</h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">Technologies I use to bring ideas to life.</p>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div 
              key={index}
              variants={item}
              className="group"
            >
              <Tilt 
                glareEnable={true} 
                glareMaxOpacity={0.1} 
                glarePosition="all" 
                scale={1.05}
                className="glass p-8 rounded-2xl h-full transition-transform duration-300"
              >
                <div className="transform group-hover:scale-110 transition-transform duration-300 origin-left">
                {skill.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{skill.category}</h3>
              <ul className="flex flex-wrap gap-2">
                {skill.items.map((tech, i) => (
                  <li 
                    key={i}
                    className="px-3 py-1 text-sm bg-foreground/5 hover:bg-foreground/10 border border-foreground/10 rounded-full transition-colors"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              </Tilt>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
