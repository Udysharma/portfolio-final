import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaArrowUp, FaGithub, FaLinkedin } from "react-icons/fa6";
import { Mail, ArrowUpRight, Code2 } from "lucide-react";
import logo from "../assets/mmm.png";

const Footer = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 350) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Tech Stack", href: "#tech-stack" },
    { name: "Projects", href: "#projects" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="relative border-t border-zinc-800/80 bg-zinc-950 px-6 sm:px-12 pt-14 pb-10 text-neutral-400 overflow-hidden">
      {/* Background Ambient Blue Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-blue-600/10 blur-[140px] pointer-events-none rounded-full" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="w-full max-w-none relative z-10"
      >
        {/* Main Grid Section (Even 3-Column Distribution) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12 pb-12 border-b border-zinc-800/80 items-start">
          
          {/* Column 1: Brand & Bio */}
          <div className="space-y-4 max-w-md">
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 400 }}
              className="flex items-center gap-3 cursor-pointer w-fit"
            >
              <img src={logo} alt="Uday Sharma Logo" className="rounded-full w-9 h-9 border border-zinc-800" />
              <span className="font-extrabold text-xl text-white tracking-tight">Uday Sharma</span>
            </motion.div>

            <p className="text-neutral-400 text-sm leading-relaxed">
              Full Stack Engineer passionate about building high-performance web applications, intelligent AI tools, and scalable cloud systems.
            </p>

            {/* Live Status Indicator */}
            <div className="inline-flex items-center gap-2 text-xs font-medium text-neutral-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Available for full-time opportunities & projects</span>
            </div>
          </div>

          {/* Column 2: Quick Navigation Links */}
          <div className="space-y-3 md:justify-self-center">
            <div className="text-xs font-semibold uppercase tracking-wider text-white">Quick Navigation</div>
            <ul className="space-y-2 text-sm font-medium">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="hover:text-blue-400 transition-colors duration-200 inline-flex items-center gap-1"
                  >
                    <span>{link.name}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Connect & Social Links */}
          <div className="space-y-4 md:justify-self-end">
            <div className="text-xs font-semibold uppercase tracking-wider text-white">Connect & Socials</div>

            <div className="grid grid-cols-2 md:flex md:flex-col gap-2.5 sm:gap-3 text-sm font-medium text-neutral-300">
              <motion.a
                href="https://github.com/Udysharma/portfolio-final"
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 4 }}
                className="hover:text-blue-400 transition-colors inline-flex items-center gap-2 group w-fit"
              >
                <FaGithub className="w-4 h-4 text-neutral-400 group-hover:text-blue-400 transition-colors" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover:text-blue-400 transition-colors" />
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/in/udysharma/"
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 4 }}
                className="hover:text-blue-400 transition-colors inline-flex items-center gap-2 group w-fit"
              >
                <FaLinkedin className="w-4 h-4 text-blue-400" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover:text-blue-400 transition-colors" />
              </motion.a>

              <motion.a
                href="https://leetcode.com/u/1amG9NZMqo/"
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 4 }}
                className="hover:text-blue-400 transition-colors inline-flex items-center gap-2 group w-fit"
              >
                <Code2 className="w-4 h-4 text-amber-400" />
                <span>LeetCode</span>
                <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover:text-blue-400 transition-colors" />
              </motion.a>

              <motion.a
                href="mailto:udysharma@outlook.com"
                whileHover={{ x: 4 }}
                className="hover:text-blue-400 transition-colors inline-flex items-center gap-2 group w-fit"
              >
                <Mail className="w-4 h-4 text-blue-400" />
                <span>Email</span>
                <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover:text-blue-400 transition-colors" />
              </motion.a>
            </div>

            <div className="pt-2">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="text-blue-400 hover:text-blue-300 font-semibold text-sm inline-flex items-center gap-1.5 transition-colors group"
              >
                <span>Start a Project Conversation</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </motion.a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400 font-medium">
          <div>
            <span>© {new Date().getFullYear()} Uday Sharma. Designed & Built with precision.</span>
          </div>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            className="hover:text-blue-400 transition-colors inline-flex items-center gap-1.5"
          >
            <span>Back to top</span>
            <FaArrowUp className="w-3 h-3" />
          </motion.button>
        </div>
      </motion.div>

      {/* Floating Scroll-to-Top Button */}
      {showScroll && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-lg transition-all duration-300 z-50"
          aria-label="Scroll to top"
        >
          <FaArrowUp className="w-4 h-4" />
        </motion.button>
      )}
    </footer>
  );
};

export default Footer;