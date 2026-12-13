"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:yashvishingala167@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs font-semibold tracking-widest uppercase text-sky-700 dark:text-cyan-400 block mb-2">
            05 // CONNECT
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Get In <span className="glow-text">Touch</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Open to internships, full-stack roles, and exciting AI/3D collaborations. Drop a message and let&apos;s build something extraordinary!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6 justify-center"
          >
            <a
              href="mailto:yashvishingala167@gmail.com"
              className="cyber-card p-6 rounded-2xl flex items-center gap-4 group"
            >
              <div className="p-4 bg-sky-100 dark:bg-cyan-500/10 text-sky-700 dark:text-cyan-400 rounded-xl group-hover:scale-110 transition-transform border border-sky-200 dark:border-cyan-500/20 shrink-0">
                <Mail size={24} />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider font-semibold">
                  Email
                </h4>
                <span className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-cyan-400 transition-colors break-all">
                  yashvishingala167@gmail.com
                </span>
              </div>
            </a>

            <a
              href="https://github.com/Yashvi-167"
              target="_blank"
              rel="noreferrer"
              className="cyber-card p-6 rounded-2xl flex items-center gap-4 group"
            >
              <div className="p-4 bg-purple-100 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400 rounded-xl group-hover:scale-110 transition-transform border border-purple-200 dark:border-purple-500/20 shrink-0">
                <FaGithub size={24} />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider font-semibold">
                  GitHub
                </h4>
                <span className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white group-hover:text-purple-700 dark:group-hover:text-purple-400 transition-colors break-all">
                  github.com/Yashvi-167
                </span>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/yashvi-shingala1286b3a0/"
              target="_blank"
              rel="noreferrer"
              className="cyber-card p-6 rounded-2xl flex items-center gap-4 group"
            >
              <div className="p-4 bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 rounded-xl group-hover:scale-110 transition-transform border border-blue-200 dark:border-blue-500/20 shrink-0">
                <FaLinkedin size={24} />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider font-semibold">
                  LinkedIn
                </h4>
                <span className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors break-all">
                  linkedin.com/in/yashvi-shingala1286b3a0
                </span>
              </div>
            </a>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="cyber-card p-8 rounded-3xl flex flex-col gap-5"
            onSubmit={handleSubmit}
          >
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
              Send a Message
            </h3>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-slate-50 dark:bg-background/50 border border-slate-300 dark:border-white/15 rounded-xl px-4 py-3 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-600 dark:focus:border-cyan-400 transition-colors"
                placeholder="Alex Morgan"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-slate-50 dark:bg-background/50 border border-slate-300 dark:border-white/15 rounded-xl px-4 py-3 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-600 dark:focus:border-cyan-400 transition-colors"
                placeholder="alex@company.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="w-full bg-slate-50 dark:bg-background/50 border border-slate-300 dark:border-white/15 rounded-xl px-4 py-3 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-600 dark:focus:border-cyan-400 transition-colors resize-none"
                placeholder="Hello Yashvi, I'd love to connect about..."
              />
            </div>

            {submitted ? (
              <div className="mt-2 p-4 rounded-xl bg-emerald-100 dark:bg-emerald-500/15 border border-emerald-300 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-400 flex items-center gap-2 text-sm font-medium">
                <CheckCircle2 size={18} />
                <span>Message prepared in your email app! Thanks for reaching out.</span>
              </div>
            ) : (
              <button
                type="submit"
                className="mt-2 w-full bg-gradient-to-r from-sky-600 via-blue-600 to-purple-600 dark:from-cyan-500 dark:via-blue-600 dark:to-purple-600 text-white font-bold py-4 rounded-xl hover:opacity-95 transition-all shadow-[0_8px_24px_-4px_rgba(37,99,235,0.45)] dark:shadow-[0_0_25px_-5px_rgba(6,182,212,0.5)] flex items-center justify-center gap-2 group cursor-pointer"
              >
                Send Transmission{" "}
                <Send
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
