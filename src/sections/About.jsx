import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, ArrowUpRight } from "lucide-react";

import grid1 from "../assets/grid1.png";
import grid3 from "../assets/grid3.png";
import grid4 from "../assets/grid4.png";

import Glowing from "../components/Glowing";
import Earth from "../components/Earth";
import GitHubContributions from "../components/GitHubContributions";

const About = () => {
  const [copied, setCopied] = useState(false);
  const email = "udysharma@outlook.com";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy email:", error);
    }
  };

  return (
    <section id="about" className="py-16 px-6 sm:px-10 text-white relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="w-full">
        {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-10"
      >
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-3 tracking-tight text-white">
          About Me
        </h2>
        <p className="text-neutral-400 text-base sm:text-lg max-w-2xl leading-relaxed">
          Full Stack Engineer building web applications, AI platforms, and cloud infrastructure.
        </p>
      </motion.div>

      {/* Bento Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* CARD 1: Bio & Core Experience (With Profile Picture grid1) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="group bg-zinc-950 border border-zinc-800/80 hover:border-blue-500/50 rounded-3xl p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between"
        >
          <div>
            {/* Profile Image Header */}
            <div className="h-44 sm:h-48 rounded-2xl overflow-hidden mb-6 relative bg-black border border-zinc-800 flex items-center justify-center">
              <img
                src={grid1}
                alt="Uday Sharma Profile"
                loading="lazy"
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-85 pointer-events-none" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">
              Hi, I’m Uday Sharma 👋
            </h3>

            <p className="text-neutral-300 text-sm leading-relaxed mb-6">
              I’m a Full Stack Engineer dedicated to transforming complex ideas into intuitive, performant, and user-centric digital products. Specializing in frontend architecture, AI-powered applications, and robust backend systems, I build everything from medical diagnostic platforms to real-time voice tools.
            </p>
          </div>

          {/* Skill Tag Pills */}
          <div className="pt-4 border-t border-zinc-900 flex flex-wrap gap-1.5">
            {["TypeScript", "React", "Next.js", "Python", "Node.js", "AWS", "Docker"].map((skill, i) => (
              <span
                key={i}
                className="text-xs font-medium px-2.5 py-1 rounded-md bg-zinc-900 text-neutral-300 border border-zinc-800"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* CARD 2: Remote Work & Global Timezones (Full Square 3D Earth Frame) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="group bg-zinc-950 border border-zinc-800/80 hover:border-blue-500/50 rounded-3xl p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between"
        >
          <div>
            {/* 3D Earth Canvas in Full Square Frame */}
            <div className="relative h-64 sm:h-72 w-full my-2 overflow-hidden rounded-2xl bg-black border border-zinc-800 flex items-center justify-center shadow-inner">
              <Earth />
            </div>

            <h3 className="text-xl font-bold text-white mb-2 mt-4">
              Flexible with Time Zones & Remote Work 🌐
            </h3>

            <p className="text-neutral-300 text-sm leading-relaxed mb-6">
              I collaborate seamlessly across global time zones (US, Europe, Asia). Open to remote full-time positions, freelance projects, and tech partnerships worldwide.
            </p>
          </div>

          <a
            href="#contact"
            className="w-full flex items-center justify-center gap-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-semibold py-3 transition-all duration-200 border border-zinc-700/80 group/btn"
          >
            <Glowing />
            <span>Contact Me</span>
            <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover/btn:text-white transition-colors" />
          </a>
        </motion.div>

        {/* COLUMN 3: Engineering Approach & Direct Contact (Dark Mode Optimized Asset Banners) */}
        <div className="flex flex-col gap-6">

          {/* CARD 3: Engineering Approach (grid3 image with dark mode vignette) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="group bg-zinc-950 border border-zinc-800/80 hover:border-blue-500/50 rounded-3xl p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between flex-1"
          >
            <div>
              <div className="h-44 sm:h-48 rounded-2xl overflow-hidden mb-4 relative bg-black border border-zinc-800/90 shadow-inner flex items-center justify-center p-2">
                <img
                  src={grid3}
                  alt="Why I code"
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:scale-105 transition-all duration-500"
                />
              </div>

              <h3 className="text-xl font-bold text-white mb-2">
                Why I Code 💡
              </h3>

              <p className="text-neutral-300 text-sm leading-relaxed">
                Code is my creative outlet. I love solving complex technical challenges, experimenting with cutting-edge AI technologies, and crafting clean, maintainable software.
              </p>
            </div>
          </motion.div>

          {/* CARD 4: 1-Click Direct Email Copy (grid4 image full display) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="group bg-zinc-950 border border-zinc-800/80 hover:border-blue-500/50 rounded-3xl p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="h-36 sm:h-40 rounded-2xl overflow-hidden mb-4 relative bg-black border border-zinc-800/90 shadow-inner flex items-center justify-center p-2">
                <img
                  src={grid4}
                  alt="Contact Uday"
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:scale-105 transition-all duration-500"
                />
              </div>

              <div className="bg-zinc-900 rounded-xl p-3 border border-zinc-800 flex items-center justify-between gap-2">
                <span className="text-xs font-mono text-neutral-200 font-semibold truncate">
                  {email}
                </span>

                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy email address to clipboard"
                  className="flex-shrink-0 inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white transition-colors"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-blue-400" />
                      <span className="text-blue-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>

        </div>

      </div>

      {/* Engineering Stats & Highlights Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <div className="bg-zinc-950 border border-zinc-800/80 rounded-2xl p-5 text-center group hover:border-blue-500/50 transition-all shadow-md">
          <div className="text-3xl sm:text-4xl font-extrabold text-blue-400 mb-1 group-hover:scale-105 transition-transform">
            15+
          </div>
          <div className="text-xs font-semibold text-neutral-300 uppercase tracking-wider">
            Projects Built
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800/80 rounded-2xl p-5 text-center group hover:border-blue-500/50 transition-all shadow-md">
          <div className="text-3xl sm:text-4xl font-extrabold text-blue-400 mb-1 group-hover:scale-105 transition-transform">
            4
          </div>
          <div className="text-xs font-semibold text-neutral-300 uppercase tracking-wider">
            AWS Certifications
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800/80 rounded-2xl p-5 text-center group hover:border-blue-500/50 transition-all shadow-md">
          <div className="text-3xl sm:text-4xl font-extrabold text-blue-400 mb-1 group-hover:scale-105 transition-transform">
            99.9%
          </div>
          <div className="text-xs font-semibold text-neutral-300 uppercase tracking-wider">
            Architecture Uptime
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800/80 rounded-2xl p-5 text-center group hover:border-blue-500/50 transition-all shadow-md">
          <div className="text-3xl sm:text-4xl font-extrabold text-blue-400 mb-1 group-hover:scale-105 transition-transform">
            100%
          </div>
          <div className="text-xs font-semibold text-neutral-300 uppercase tracking-wider">
            Clean Type-Safe Code
          </div>
        </div>
      </motion.div>

      {/* Live GitHub Contribution Graph */}
      <GitHubContributions />
      </div>
    </section>
  );
};

export default About;
