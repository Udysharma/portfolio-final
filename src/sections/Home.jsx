import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { LeetCode, GitHub, LinkedIn, Gmail } from "../components/Navbar";
import Switch from "../components/Switch";
import { resumeUrl } from "../constants/resume";

import ParticleNetwork from "../components/ParticleNetwork";

import wavingHand from "../images/waving-hand.png";

const Home = ({ onOpenResume }) => {
  const [isGameActive, setIsGameActive] = useState(false);

  return (
    <section className="relative w-full min-h-screen bg-black overflow-hidden pb-10 flex flex-col justify-between" id="home">
      <ParticleNetwork
        isGameActive={isGameActive}
        onToggleGame={() => setIsGameActive((prev) => !prev)}
      />

      {/* Subtle radial contrast vignette behind hero typography (fades out while driving) */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.6)_0%,rgba(0,0,0,0.2)_55%,transparent_80%)] pointer-events-none z-[1] transition-opacity duration-500 ${
          isGameActive ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Compact Top-Left Docked Bar While Playing Game */}
      <AnimatePresence>
        {isGameActive && (
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-24 left-4 sm:left-6 z-20 flex flex-wrap items-center gap-2 bg-transparent backdrop-blur-sm border border-white/15 rounded-2xl px-3.5 py-2 shadow-lg max-w-[calc(100vw-11rem)]"
          >
            <div className="flex items-center gap-2 pr-1">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
              <span className="text-xs font-bold text-white whitespace-nowrap">Uday Sharma</span>
              <span className="hidden md:inline text-[11px] text-blue-300 font-medium whitespace-nowrap">
                • Full Stack Dev
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <a
                href={resumeUrl}
                onClick={(event) => {
                  event.preventDefault();
                  onOpenResume();
                }}
                className="px-2.5 py-1 rounded-lg bg-blue-600/80 hover:bg-blue-500 text-white text-[11px] font-semibold transition-colors"
              >
                Resume
              </a>
              <a
                href="#contact"
                className="px-2.5 py-1 rounded-lg border border-white/20 hover:border-white/40 text-neutral-200 hover:text-white text-[11px] font-semibold transition-colors"
              >
                Contact
              </a>
              <a
                href="https://github.com/Udysharma"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="hidden sm:inline-flex p-1 hover:scale-110 transition-transform"
              >
                <GitHub className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/udayxharma/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="hidden sm:inline-flex p-1 hover:scale-110 transition-transform"
              >
                <LinkedIn className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Centered Hero Content (glides up & out of the road view when Game is ON) */}
      <motion.div
        animate={
          isGameActive
            ? { opacity: 0, y: -120, scale: 0.94 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden={isGameActive}
        className={`relative w-full h-full px-6 sm:px-10 flex flex-col items-center pt-24 md:pt-28 pb-6 z-10 ${
          isGameActive ? "pointer-events-none select-none" : "pointer-events-auto"
        }`}
      >
        <div className="flex items-center gap-2 text-sm sm:text-base md:mt-6">
          <Switch />
          <p>Available for new opportunities.</p>
        </div>

        {/* Name + Hand */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-bold text-3xl text-[32px] md:text-5xl lg:text-7xl flex mt-8 items-center justify-center"
        >
          Hi, I&apos;m Uday Sharma{" "}
          <img
            src={wavingHand}
            className="w-12 lg:w-16 h-12 lg:h-16"
            alt="👋"
          />
          .
        </motion.h1>

        {/* Role */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          className="font-semibold text-2xl text-[23px] lg:text-4xl mt-1 flex items-center justify-center"
        >
          I&apos;m a Full Stack Developer
        </motion.p>

        {/* Taglines */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="font-semibold text-blue-400 lg:text-lg my-1"
        >
          Building Dynamic Web Applications
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="font-semibold text-blue-400 lg:text-lg text-center"
        >
          Transforming ideas into robust digital solutions.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          className="flex gap-2 mt-6 md:mt-10"
        >
          <div className="flex flex-wrap gap-4 mt-6">
            <a
              href={resumeUrl}
              onClick={(event) => {
                event.preventDefault();
                onOpenResume();
              }}
              className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 px-8 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
            >
              My Resume
            </a>

            <a
              href="#contact"
              className="bg-neutral-800 hover:bg-neutral-700 text-white font-semibold py-2.5 px-8 rounded-xl transition-all duration-300 border border-neutral-600 hover:border-neutral-400"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
          className="flex flex-wrap justify-center items-center gap-6 mt-10 text-white"
        >
          <a
            href="https://www.linkedin.com/in/udayxharma/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <LinkedIn className="w-10 sm:w-12 hover:scale-110 duration-300" />
          </a>
          <a
            href="https://github.com/Udysharma"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <GitHub className="w-10 sm:w-12 hover:scale-110 duration-300" />
          </a>
          <a
            href="https://leetcode.com/u/udaysharma0707/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode profile"
          >
            <LeetCode className="w-10 sm:w-12 hover:scale-110 duration-300" />
          </a>
          <a
            href="mailto:udysharma@outlook.com"
            aria-label="Send email to Uday Sharma"
          >
            <Gmail className="w-10 sm:w-12 hover:scale-110 duration-300" />
          </a>
        </motion.div>

        {/* Scroll to Explore Cue */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          aria-label="Scroll to About section"
          className="mt-5 inline-flex flex-col items-center gap-1 text-xs font-medium text-neutral-400 hover:text-blue-400 transition-colors group"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4 text-blue-400" />
          </motion.span>
        </motion.a>
      </motion.div>
    </section>
  );
};

export default Home;
