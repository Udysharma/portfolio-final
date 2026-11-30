import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import { SiPython, SiDocker, SiFastapi, SiPytorch } from "react-icons/si";
import { ChevronLeft, ChevronRight, LayoutGrid, SlidersHorizontal, Mic, Maximize2, X } from "lucide-react";

// 🧠 Tech stack icons
import javascript from "../assets/images/assets/js.png";
import typescript from "../assets/images/assets/ts.png";
import react from "../assets/images/assets/react.png";
import nextjs from "../assets/images/assets/next.png";
import reactnative from "../assets/images/assets/react.png";
import tailwind from "../assets/images/assets/tailwind.png";
import zustand from "../assets/images/assets/zustand.png";
import clerk from "../assets/images/assets/clerk.png";
import authjs from "../assets/images/assets/auth.png";
import supabase from "../assets/images/assets/supabase.png";
import neon from "../assets/images/assets/neon.png";
import postgres from "../assets/images/assets/postgres.png";
import drizzle from "../assets/images/assets/drizzle.png";
import nodejs from "../assets/images/assets/node.png";
import mongodb from "../assets/images/assets/mongo.png";
import express from "../assets/images/assets/express.png";
import gemini from "../assets/images/assets/gemini.png";
import expo from "../assets/images/assets/expo.png";

const projects = [
  {
    id: 1,
    title: "DentSAM 🦷",
    category: "AI & ML",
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
      { src: react, name: "React" },
      { src: typescript, name: "TypeScript" },
      { src: nodejs, name: "Node.js" },
      { src: mongodb, name: "MongoDB" },
      { src: express, name: "Express" },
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
    title: "MediBook 🏥",
    category: "Full-Stack",
    tagline: "Healthcare Booking & Clinic Management SaaS",
    description:
      "Comprehensive healthcare booking platform connecting patients, doctors, and clinics seamlessly — with full admin control and real-time scheduling.",
    features: [
      "Multi-role user ecosystem (Patients, Doctors, Administrators)",
      "Real-time doctor availability and appointment scheduling",
      "Comprehensive admin dashboard for clinic operational oversight",
    ],
    image: "/medibookimage.png",
    tech: [
      { src: typescript, name: "TypeScript" },
      { src: nextjs, name: "Next.js" },
      { src: postgres, name: "PostgreSQL" },
      { src: drizzle, name: "Drizzle ORM" },
      { src: neon, name: "Neon DB" },
      { src: tailwind, name: "Tailwind CSS" },
      { src: authjs, name: "Auth.js" },
    ],
    live: "https://medibook23.vercel.app",
    github: "https://github.com/Udysharma/medibook",
  },
  {
    id: 3,
    title: "Resumind 📄",
    category: "AI & ML",
    tagline: "AI Resume Analyzer & ATS Score Optimizer",
    description:
      "AI-driven resume analyzer that calculates ATS compatibility scores, stores resume history, and provides actionable feedback to optimize job applications.",
    features: [
      "Instant ATS score calculation and keyword optimization checks",
      "Actionable recommendations to improve resume readability",
      "Resume history storage with Zustand client state management",
    ],
    image: "/resumindimage.png",
    tech: [
      { src: react, name: "React" },
      { src: zustand, name: "Zustand" },
      { src: tailwind, name: "Tailwind CSS" },
      { src: javascript, name: "JavaScript" },
    ],
    live: "https://resumind23.vercel.app",
    github: "https://github.com/Udysharma/resume-analyzer-ai",
  },
  {
    id: 4,
    title: "Converso 🧠",
    category: "AI & ML",
    tagline: "Adaptive AI Persona & Companion Chat Platform",
    description:
      "Interactive SaaS platform for creating and conversing with personalized AI companions that dynamically adapt to user learning preferences.",
    features: [
      "Customizable AI companion personas with unique knowledge bases",
      "Real-time voice and text chat interactions",
      "Clerk user authentication and secure Supabase backend",
    ],
    image: "/conversoimage.png",
    tech: [
      { src: nextjs, name: "Next.js" },
      { src: clerk, name: "Clerk Auth" },
      { src: supabase, name: "Supabase" },
      { src: tailwind, name: "Tailwind CSS" },
      { icon: Mic, color: "#38BDF8", name: "Vapi Voice AI" },
    ],
    live: "https://converso23.vercel.app",
    github: "https://github.com/Udysharma/saas-app",
  },
  {
    id: 5,
    title: "Echo AI Chatbot 🤖",
    category: "AI & ML",
    tagline: "Anonymous & Authenticated Google Gemini Assistant",
    description:
      "Chat anonymously or sign in to save your conversations — a modern AI chatbot interface powered by Google Gemini 1.5 and Supabase DB.",
    features: [
      "Dual guest anonymous mode and authenticated user session saving",
      "Powered by Google Gemini 1.5 LLM for fast streaming answers",
      "Persistent conversation threads stored in Supabase",
    ],
    image: "/echoimage.png",
    tech: [
      { src: nextjs, name: "Next.js" },
      { src: gemini, name: "Google Gemini" },
      { src: supabase, name: "Supabase" },
      { src: tailwind, name: "Tailwind CSS" },
      { src: clerk, name: "Clerk Auth" },
    ],
    live: "https://echo23.vercel.app",
    github: "https://github.com/Udysharma/echo-ai-chatbot",
  },
  {
    id: 6,
    title: "MediCare 📱",
    category: "Mobile",
    tagline: "Cross-Platform Mobile Healthcare App",
    description:
      "Mobile app that simplifies medical appointment booking using React Native and Expo for accessible mobile healthcare scheduling.",
    features: [
      "Cross-platform support for iOS and Android built with Expo",
      "Intuitive mobile appointment booking user flow",
      "TypeScript type-safe state and API integrations",
    ],
    image: "/medicareimage.png",
    tech: [
      { src: reactnative, name: "React Native" },
      { src: expo, name: "Expo" },
      { src: typescript, name: "TypeScript" },
      { src: tailwind, name: "Tailwind CSS" },
    ],
    live: "",
    github: "https://github.com/Udysharma/medicare",
  },
];

const projectCategories = ["All", "AI & ML", "Full-Stack", "Mobile"];

const TechBadge = ({ techItem }) => (
  <span
    title={techItem.name}
    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] font-medium text-neutral-300"
  >
    {techItem.src ? (
      <img
        src={techItem.src}
        alt={techItem.name}
        loading="lazy"
        className="w-4 h-4 object-contain"
      />
    ) : (
      <techItem.icon className="w-3.5 h-3.5" style={{ color: techItem.color || "#38bdf8" }} />
    )}
    <span>{techItem.name}</span>
  </span>
);

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState("carousel");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = projects.filter(
    (proj) => activeCategory === "All" || proj.category === activeCategory
  );

  const safeIndex = Math.min(currentIndex, Math.max(0, filteredProjects.length - 1));
  const activeProject = filteredProjects[safeIndex] || projects[0];

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCurrentIndex(0);
  };

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? filteredProjects.length - 1 : prev - 1));
  }, [filteredProjects.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= filteredProjects.length - 1 ? 0 : prev + 1));
  }, [filteredProjects.length]);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleEsc = (event) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleEsc);
    };
  }, [selectedProject]);

  useEffect(() => {
    if (viewMode !== "carousel" || filteredProjects.length <= 1 || selectedProject) return;

    const handleKeyDown = (event) => {
      const tag = event.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (event.key === "ArrowLeft") handlePrev();
      if (event.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewMode, filteredProjects.length, selectedProject, handlePrev, handleNext]);

  return (
    <section id="projects" className="py-20 px-6 sm:px-10 text-white relative">
      {/* Ambient Glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="w-full">

      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-3 tracking-tight text-white">
            Featured Work <span className="text-blue-400 font-normal text-3xl">🚀</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-xl leading-relaxed">
            Production full-stack web applications, AI platforms, and mobile apps built with modern tech stacks.
          </p>
        </div>

        {/* View Toggle & Carousel Navigation Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center rounded-xl bg-zinc-900 border border-zinc-800 p-1">
            <button
              type="button"
              onClick={() => setViewMode("carousel")}
              aria-pressed={viewMode === "carousel"}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === "carousel"
                  ? "bg-blue-600 text-white"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Spotlight</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === "grid"
                  ? "bg-blue-600 text-white"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grid</span>
            </button>
          </div>

          {viewMode === "carousel" && filteredProjects.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="p-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-neutral-300 hover:text-white transition-all shadow-md active:scale-95"
                aria-label="Previous project"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <span className="text-sm font-mono font-semibold text-neutral-400 px-2">
                {safeIndex + 1} / {filteredProjects.length}
              </span>

              <button
                type="button"
                onClick={handleNext}
                className="p-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-neutral-300 hover:text-white transition-all shadow-md active:scale-95"
                aria-label="Next project"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </motion.div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-zinc-800/80 pb-4">
        {projectCategories.map((category) => {
          const isActive = activeCategory === category;
          const count =
            category === "All"
              ? projects.length
              : projects.filter((p) => p.category === category).length;

          return (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryChange(category)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 inline-flex items-center gap-2 ${
                isActive
                  ? "bg-blue-600 text-white border border-blue-500 shadow-sm"
                  : "text-neutral-400 hover:text-neutral-200 hover:bg-zinc-900/60 border border-transparent"
              }`}
            >
              <span>{category}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-zinc-900 text-neutral-300 border border-zinc-800">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {viewMode === "carousel" ? (
        <>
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
                    alt={`${activeProject.title} preview`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-4 left-4 text-[11px] font-semibold px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-zinc-700 text-blue-300">
                    {activeProject.category}
                  </span>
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

                    {/* Tech Stack Badges */}
                    <div className="mb-6">
                      <div className="text-[11px] uppercase font-semibold text-neutral-500 tracking-wider mb-2">
                        Technologies
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {activeProject.tech.map((techItem) => (
                          <TechBadge key={techItem.name} techItem={techItem} />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 border-t border-zinc-900 flex flex-wrap items-center gap-2.5">
                    <a
                      href={activeProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800 transition-colors"
                    >
                      <FaGithub className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>

                    {activeProject.live ? (
                      <a
                        href={activeProject.live}
                        target="_blank"
                        rel="noopener noreferrer"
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

                    <button
                      type="button"
                      onClick={() => setSelectedProject(activeProject)}
                      className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-blue-400 hover:text-blue-300 border border-zinc-800 transition-colors"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Case Study</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Grid Quick Selector Indicator Bar */}
          {filteredProjects.length > 1 && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {filteredProjects.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    safeIndex === idx
                      ? "bg-blue-600 text-white shadow-md scale-105"
                      : "bg-zinc-900 text-neutral-400 hover:text-white border border-zinc-800"
                  }`}
                >
                  {proj.title}
                </button>
              ))}
            </div>
          )}
        </>
      ) : (
        /* Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((proj) => (
            <motion.article
              key={proj.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="group bg-zinc-950 border border-zinc-800/80 hover:border-blue-500/50 rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-lg"
            >
              <div>
                <div className="relative aspect-video bg-zinc-900 overflow-hidden border-b border-zinc-800">
                  <img
                    src={proj.image}
                    alt={`${proj.title} preview`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-black/75 backdrop-blur-md border border-zinc-700 text-blue-300">
                    {proj.category}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-extrabold text-white mb-1">{proj.title}</h3>
                  <p className="text-xs font-medium text-blue-400 mb-3">{proj.tagline}</p>
                  <p className="text-xs text-neutral-300 leading-relaxed mb-4 line-clamp-3">
                    {proj.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tech.slice(0, 5).map((techItem) => (
                      <TechBadge key={techItem.name} techItem={techItem} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-zinc-900 flex flex-wrap items-center gap-2.5">
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800 transition-colors"
                >
                  <FaGithub className="w-3.5 h-3.5" />
                  <span>Code</span>
                </a>
                {proj.live ? (
                  <a
                    href={proj.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-colors"
                  >
                    <span>Live Demo</span>
                    <FaArrowUpRightFromSquare className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-[11px] text-neutral-500 italic">Repo Only</span>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(proj)}
                  className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-blue-400 hover:text-blue-300 border border-zinc-800 transition-colors"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Details</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      )}
      </div>

      {/* Project Case-Study Modal via React Portal */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <div
                className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedProject(null)}
                  className="fixed inset-0 bg-black/80 backdrop-blur-md"
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 16 }}
                  transition={{ type: "spring", duration: 0.35 }}
                  className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl text-white my-auto"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/75 hover:bg-zinc-800 text-neutral-300 hover:text-white border border-zinc-700 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="relative aspect-video bg-zinc-900 border-b border-zinc-800">
                    <img
                      src={selectedProject.image}
                      alt={`${selectedProject.title} full preview`}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-zinc-700 text-blue-300">
                      {selectedProject.category}
                    </span>
                  </div>

                  <div className="p-6 sm:p-8 space-y-6">
                    <div>
                      <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
                        {selectedProject.title}
                      </h3>
                      <p className="text-xs font-semibold text-blue-400">{selectedProject.tagline}</p>
                    </div>

                    <p className="text-sm text-neutral-300 leading-relaxed">
                      {selectedProject.description}
                    </p>

                    <div className="bg-zinc-900/60 rounded-xl p-4 border border-zinc-800">
                      <h4 className="text-xs uppercase font-semibold tracking-wider text-neutral-400 mb-3">
                        Key Engineering Highlights
                      </h4>
                      <ul className="space-y-2">
                        {selectedProject.features.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-neutral-200">
                            <span className="text-blue-400 font-bold">•</span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs uppercase font-semibold tracking-wider text-neutral-400 mb-2.5">
                        Tech Stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tech.map((techItem) => (
                          <TechBadge key={techItem.name} techItem={techItem} />
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-zinc-900 flex flex-wrap items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(null)}
                        className="px-4 py-2.5 rounded-xl text-xs font-medium text-neutral-400 hover:text-white transition-colors"
                      >
                        Close
                      </button>
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800 transition-colors"
                      >
                        <FaGithub className="w-4 h-4" />
                        <span>Source Code</span>
                      </a>
                      {selectedProject.live && (
                        <a
                          href={selectedProject.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-semibold px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white shadow-md transition-colors"
                        >
                          <span>Open Live Demo</span>
                          <FaArrowUpRightFromSquare className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};

export default Projects;
