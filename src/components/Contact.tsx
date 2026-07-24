"use client";

import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Get In Touch</h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Currently looking for new opportunities. Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8 justify-center"
          >
            <div className="glass p-6 rounded-2xl flex items-center gap-4 group cursor-pointer hover:bg-foreground/5 transition-colors">
              <div className="p-4 bg-blue-500/10 text-blue-500 rounded-full group-hover:scale-110 transition-transform">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="text-sm text-foreground/60 uppercase tracking-wider font-semibold">Email</h4>
                <a href="mailto:hello@yashvi.dev" className="text-lg font-medium hover:underline">hello@yashvi.dev</a>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl flex items-center gap-4 group cursor-pointer hover:bg-foreground/5 transition-colors">
              <div className="p-4 bg-purple-500/10 text-purple-500 rounded-full group-hover:scale-110 transition-transform">
                <FaGithub size={24} />
              </div>
              <div>
                <h4 className="text-sm text-foreground/60 uppercase tracking-wider font-semibold">GitHub</h4>
                <a href="https://github.com/yashvi" target="_blank" rel="noreferrer" className="text-lg font-medium hover:underline">github.com/yashvi</a>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl flex items-center gap-4 group cursor-pointer hover:bg-foreground/5 transition-colors">
              <div className="p-4 bg-blue-600/10 text-blue-600 rounded-full group-hover:scale-110 transition-transform">
                <FaLinkedin size={24} />
              </div>
              <div>
                <h4 className="text-sm text-foreground/60 uppercase tracking-wider font-semibold">LinkedIn</h4>
                <a href="https://linkedin.com/in/yashvi" target="_blank" rel="noreferrer" className="text-lg font-medium hover:underline">linkedin.com/in/yashvi</a>
              </div>
            </div>
          </motion.div>

          <motion.form 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-3xl flex flex-col gap-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <h3 className="text-2xl font-bold mb-2">Send a Message</h3>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-foreground/80">Name</label>
              <input type="text" id="name" className="w-full bg-background/50 border border-foreground/10 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors" placeholder="John Doe" />
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-foreground/80">Email</label>
              <input type="email" id="email" className="w-full bg-background/50 border border-foreground/10 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors" placeholder="john@example.com" />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-medium text-foreground/80">Message</label>
              <textarea id="message" rows={4} className="w-full bg-background/50 border border-foreground/10 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors resize-none" placeholder="Hello Yashvi, I'd like to discuss..."></textarea>
            </div>

            <button type="submit" className="mt-4 w-full bg-foreground text-background font-bold py-4 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 group">
              Send Message <Send size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
