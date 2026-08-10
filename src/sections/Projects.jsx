import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import { SiPython, SiDocker, SiFastapi, SiPytorch } from "react-icons/si";
import { ChevronLeft, ChevronRight, Layers } from "lucide-react";

// 🧠 Tech stack icons
import javascript from "../assets/images/assets/js.png";
import typescript from "../assets/images/assets/ts.png";
import react from "../assets/images/assets/react.png";
import nextjs from "../assets/images/assets/next.png";
import reactnative from "../assets/images/assets/react.png";
import tailwind from "../assets/images/assets/tailwind.png";
import zustand from "../assets/images/assets/zustand.png";
import vercelai from "../assets/images/assets/vercel.png";
import clerk from "../assets/images/assets/clerk.png";
import authjs from "../assets/images/assets/auth.png";
import supabase from "../assets/images/assets/supabase.png";
import neon from "../assets/images/assets/neon.png";
import postgres from "../assets/images/assets/postgres.png";
import drizzle from "../assets/images/assets/drizzle.png";
import nodejs from "../assets/images/assets/node.png";
import mongodb from "../assets/images/assets/mongo.png";
import express from "../assets/images/assets/express.png";

const vapi = vercelai;
const gemini = vercelai;
const expo = reactnative;

const projects = [
  {
    id: 1,
    title: "DentSAM 🦷",
    tagline: "AI Dental Diagnostic & X-Ray Analysis Platform",
    description:
      "AI-powered dental X-Ray & OPG analysis platform that detects 6 dental anomalies using YOLO11 deep learning, generates automated PDF diagnostic reports, and manages patient records.",
    features: [
      "YOLO11 deep learning model trained for 6 dental anomaly detections",
      "Automated clinical PDF diagnostic report generation",
      "Containerized backend powered by PyTorch, FastAPI, and Docker",
    ],
    image: "/dentsamimage.png",
    tech: [
      react,
      typescript,
      nodejs,
      mongodb,
      express,
      { icon: SiPython, color: "#3776AB", name: "Python" },
      { icon: SiFastapi, color: "#009688", name: "FastAPI" },
      { icon: SiPytorch, color: "#EE4C2C", name: "PyTorch" },
      { icon: SiDocker, color: "#2496ED", name: "Docker" },
    ],
    live: "https://dent-sam-two.vercel.app/",
    github: "https://github.com/Udysharma/DentSAM",
  },
  {
    id: 2,
    title: "Interview SideKick 💬",
    tagline: "AI Real-Time Voice Interview Prep Platform",
    description:
      "AI-powered interview prep assistant that generates tailored questions, provides instant feedback, and integrates live real-time voice interview sessions.",
    features: [
      "Real-time voice AI interview simulation powered by Vapi",
      "Tailored question sets adapted to candidate role & experience level",
      "High-performance database using PostgreSQL, Neon DB, and Drizzle ORM",
    ],
    image: "/interviewimage.png",
    tech: [typescript, postgres, drizzle, neon, tailwind, nextjs, authjs, vapi],
    live: "https://interviewsidekick25.vercel.app/",
    github: "https://github.com/Udysharma/ai-interview-prep",
  },
  {
    id: 3,
    title: "MediBook 🏥",
    tagline: "Healthcare Booking & Clinic Management SaaS",
    description:
      "Comprehensive healthcare booking platform connecting patients, doctors, and clinics seamlessly — with full admin control and real-time scheduling.",
    features: [
      "Multi-role user ecosystem (Patients, Doctors, Administrators)",
      "Real-time doctor availability and appointment scheduling",
      "Comprehensive admin dashboard for clinic operational oversight",
    ],
    image: "/medibookimage.png",
    tech: [typescript, postgres, drizzle, neon, tailwind, nextjs, authjs],
    live: "https://medibook23.vercel.app",
    github: "https://github.com/Udysharma/medibook",
  },
  {
    id: 4,
    title: "Resumind 📄",
    tagline: "AI Resume Analyzer & ATS Score Optimizer",
    description:
      "AI-driven resume analyzer that calculates ATS compatibility scores, stores resume history, and provides actionable feedback to optimize job applications.",
    features: [
      "Instant ATS score calculation and keyword optimization checks",
      "Actionable recommendations to improve resume readability",
      "Resume history storage with Zustand client state management",
    ],
    image: "/resumindimage.png",
    tech: [react, zustand, tailwind, javascript],
    live: "https://resumind23.vercel.app",
    github: "https://github.com/Udysharma/resume-analyzer-ai",
  },
  {
    id: 5,
    title: "Converso 🧠",
    tagline: "Adaptive AI Persona & Companion Chat Platform",
    description:
      "Interactive SaaS platform for creating and conversing with personalized AI companions that dynamically adapt to user learning preferences.",
    features: [
      "Customizable AI companion personas with unique knowledge bases",
      "Real-time voice and text chat interactions",
      "Clerk user authentication and secure Supabase backend",
    ],
    image: "/conversoimage.png",
    tech: [nextjs, clerk, supabase, tailwind, vapi],
    live: "https://converso23.vercel.app",
    github: "https://github.com/Udysharma/saas-app",
  },
  {
    id: 6,
    title: "Echo AI Chatbot 🤖",
    tagline: "Anonymous & Authenticated Google Gemini Assistant",
    description:
      "Chat anonymously or sign in to save your conversations — a modern AI chatbot interface powered by Google Gemini 1.5 and Supabase DB.",
    features: [
      "Dual guest anonymous mode and authenticated user session saving",
      "Powered by Google Gemini 1.5 LLM for fast streaming answers",
      "Persistent conversation threads stored in Supabase",
    ],
    image: "/echoimage.png",
    tech: [supabase, tailwind, gemini, nextjs, clerk],
    live: "https://echo23.vercel.app",
    github: "https://github.com/Udysharma/echo-ai-chatbot",
  },
  {
    id: 7,
    title: "MediCare 📱",
    tagline: "Cross-Platform Mobile Healthcare App",
    description:
      "Mobile app that simplifies medical appointment booking using React Native and Expo for accessible mobile healthcare scheduling.",
    features: [
      "Cross-platform support for iOS and Android built with Expo",
      "Intuitive mobile appointment booking user flow",
      "TypeScript type-safe state and API integrations",
    ],
    image: "/medicareimage.png",
    tech: [reactnative, tailwind, typescript, expo],
    live: "",
    github: "https://github.com/Udysharma/medicare",
  },
];

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  const activeProject = projects[currentIndex];

  return (
    <section id="projects" className="py-20 px-6 sm:px-10 text-white relative">
      {/* Ambient Glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-600/10 blur-[140px] rounded-full pointer-events-none" />

      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-3 tracking-tight text-white">
            Featured Work <span className="text-blue-400 font-normal text-3xl">🚀</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-xl leading-relaxed">
            Production full-stack web applications, AI platforms, and mobile apps built with modern tech stacks.
          </p>
        </div>

        {/* Carousel Navigation Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrev}
            className="p-3 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-neutral-300 hover:text-white transition-all shadow-md active:scale-95"
            aria-label="Previous project"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="text-sm font-mono font-semibold text-neutral-400 px-2">
            {currentIndex + 1} / {projects.length}
          </span>

          <button
            onClick={handleNext}
            className="p-3 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-neutral-300 hover:text-white transition-all shadow-md active:scale-95"
            aria-label="Next project"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </motion.div>

      {/* Showcase Card Frame */}
      <div className="bg-zinc-950 border border-zinc-800/80 rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 hover:border-blue-500/50">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-0"
          >
            {/* Screenshot Preview (Left / Top - 7 Cols) */}
            <div className="lg:col-span-7 relative aspect-video bg-zinc-900 overflow-hidden border-b lg:border-b-0 lg:border-r border-zinc-800">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Project Details (Right / Bottom - 5 Cols) */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                  {activeProject.title}
                </h3>
                <p className="text-xs font-medium text-blue-400 mb-4">
                  {activeProject.tagline}
                </p>

                <p className="text-sm text-neutral-300 leading-relaxed mb-6">
                  {activeProject.description}
                </p>

                {/* Key Features Bullet List */}
                <div className="mb-6 space-y-2">
                  {activeProject.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-neutral-400">
                      <span className="text-blue-400 font-bold">•</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Icons */}
                <div className="mb-6">
                  <div className="text-[11px] uppercase font-semibold text-neutral-500 tracking-wider mb-2">
                    Technologies
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tech.map((techItem, i) => (
                      <div key={i}>
                        {typeof techItem === "string" ? (
                          <img
                            src={techItem}
                            alt="tech"
                            className="w-7 h-7 object-contain p-1 rounded-md bg-zinc-900 border border-zinc-800"
                          />
                        ) : (
                          <div className="w-7 h-7 flex items-center justify-center p-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs">
                            <techItem.icon style={{ color: techItem.color || "#38bdf8" }} />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-zinc-900 flex items-center gap-3">
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800 transition-colors"
                >
                  <FaGithub className="w-4 h-4" />
                  <span>Source Code</span>
                </a>

                {activeProject.live ? (
                  <a
                    href={activeProject.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-colors shadow-md"
                  >
                    <span>Live Demo</span>
                    <FaArrowUpRightFromSquare className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-xs text-neutral-500 italic">
                    Mobile App / Repo Only
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Grid Quick Selector Indicator Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        {projects.map((proj, idx) => (
          <button
            key={proj.id}
            onClick={() => setCurrentIndex(idx)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${currentIndex === idx
                ? "bg-blue-600 text-white shadow-md scale-105"
                : "bg-zinc-900 text-neutral-400 hover:text-white border border-zinc-800"
              }`}
          >
            {proj.title}
          </button>
        ))}
      </div>
    </section>
  );
};

export default Projects;
