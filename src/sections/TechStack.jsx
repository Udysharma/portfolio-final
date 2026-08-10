import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Code2, Cpu, Database, Server, Cloud, Layers, Terminal, ShieldCheck } from "lucide-react";

import javascript from "../assets/images/assets/js.png";
import typescript from "../assets/images/assets/ts.png";
import sql from "../assets/images/assets/sql.png";
import scss from "../assets/images/assets/scss.png";
import react from "../assets/images/assets/react.png";
import nextjs from "../assets/images/assets/next.png";
import vue from "../assets/images/assets/vue.png";
import reactnative from "../assets/images/assets/react.png";
import html from "../assets/images/assets/html.png";
import shadcn from "../assets/images/assets/shadcn.png";
import tailwind from "../assets/images/assets/tailwind.png";
import css from "../assets/images/assets/css.png";
import zustand from "../assets/images/assets/zustand.png";
import figma from "../assets/images/assets/figma.png";
import nodejs from "../assets/images/assets/node.png";
import vercelai from "../assets/images/assets/vercel.png";
import clerk from "../assets/images/assets/clerk.png";
import authjs from "../assets/images/assets/auth.png";
import express from "../assets/images/assets/express.png";
import mongodb from "../assets/images/assets/mongo.png";
import supabase from "../assets/images/assets/supabase.png";
import neon from "../assets/images/assets/neon.png";
import postgres from "../assets/images/assets/postgres.png";
import firebase from "../assets/images/assets/firebase.png";
import drizzle from "../assets/images/assets/drizzle.png";
import prisma from "../assets/images/assets/prisma.png";
import git from "../assets/images/assets/git.png";
import github from "../assets/images/assets/github.png";
import { SiAmazonwebservices, SiDocker, SiJenkins, SiKubernetes, SiLinux, SiPython, SiFastapi, SiPytorch } from "react-icons/si";

const techstack = [
  // Languages
  { id: 101, name: "JavaScript", category: "Languages", icon: javascript, level: "Advanced" },
  { id: 102, name: "TypeScript", category: "Languages", icon: typescript, level: "Expert" },
  { id: 103, name: "Python", category: "Languages", icon: SiPython, color: "#3776AB", level: "Advanced" },
  { id: 104, name: "SQL", category: "Languages", icon: sql, level: "Advanced" },
  { id: 105, name: "SCSS", category: "Languages", icon: scss, level: "Proficient" },

  // Frontend
  { id: 201, name: "React.js", category: "Front-End", icon: react, level: "Expert" },
  { id: 202, name: "Next.js", category: "Front-End", icon: nextjs, level: "Expert" },
  { id: 203, name: "Vue.js", category: "Front-End", icon: vue, level: "Proficient" },
  { id: 204, name: "React Native", category: "Front-End", icon: reactnative, level: "Proficient" },
  { id: 205, name: "Tailwind", category: "Front-End", icon: tailwind, level: "Expert" },
  { id: 206, name: "Shadcn UI", category: "Front-End", icon: shadcn, level: "Expert" },
  { id: 207, name: "Zustand", category: "Front-End", icon: zustand, level: "Advanced" },
  { id: 208, name: "Figma", category: "Front-End", icon: figma, level: "Design" },
  { id: 209, name: "HTML5", category: "Front-End", icon: html, level: "Expert" },
  { id: 210, name: "CSS3", category: "Front-End", icon: css, level: "Expert" },

  // Backend & AI
  { id: 301, name: "Node.js", category: "Back-End", icon: nodejs, level: "Advanced" },
  { id: 302, name: "Express.js", category: "Back-End", icon: express, level: "Advanced" },
  { id: 303, name: "FastAPI", category: "Back-End", icon: SiFastapi, color: "#009688", level: "Advanced" },
  { id: 304, name: "PyTorch", category: "Back-End", icon: SiPytorch, color: "#EE4C2C", level: "AI / ML" },
  { id: 305, name: "Vercel AI SDK", category: "Back-End", icon: vercelai, level: "AI SDK" },
  { id: 306, name: "Clerk Auth", category: "Back-End", icon: clerk, level: "Auth" },
  { id: 307, name: "Auth.js", category: "Back-End", icon: authjs, level: "Auth" },

  // Databases & ORMs
  { id: 401, name: "MongoDB", category: "Database & ORM", icon: mongodb, level: "NoSQL" },
  { id: 402, name: "Supabase", category: "Database & ORM", icon: supabase, level: "BaaS" },
  { id: 403, name: "PostgreSQL", category: "Database & ORM", icon: postgres, level: "Relational" },
  { id: 404, name: "Neon DB", category: "Database & ORM", icon: neon, level: "Serverless" },
  { id: 405, name: "Firebase", category: "Database & ORM", icon: firebase, level: "BaaS" },
  { id: 406, name: "Drizzle ORM", category: "Database & ORM", icon: drizzle, level: "Type-Safe" },
  { id: 407, name: "Prisma", category: "Database & ORM", icon: prisma, level: "ORM" },

  // Infrastructure & DevOps
  { id: 501, name: "AWS", category: "DevOps & Cloud", icon: SiAmazonwebservices, color: "#FF9900", level: "Cloud" },
  { id: 502, name: "Docker", category: "DevOps & Cloud", icon: SiDocker, color: "#2496ED", level: "Containers" },
  { id: 503, name: "Kubernetes", category: "DevOps & Cloud", icon: SiKubernetes, color: "#326CE5", level: "Orchestration" },
  { id: 504, name: "Linux", category: "DevOps & Cloud", icon: SiLinux, color: "#FCC624", level: "OS Kernel" },
  { id: 505, name: "Git", category: "DevOps & Cloud", icon: git, level: "VCS" },
  { id: 506, name: "GitHub", category: "DevOps & Cloud", icon: github, level: "CI / CD" },
  { id: 507, name: "Jenkins", category: "DevOps & Cloud", icon: SiJenkins, color: "#D24939", level: "CI / CD" },
];

const categoryIcons = {
  Languages: Code2,
  "Front-End": Layers,
  "Back-End": Server,
  "Database & ORM": Database,
  "DevOps & Cloud": Cloud,
};

const filterTabs = ["All", "Languages", "Front-End", "Back-End", "Database & ORM", "DevOps & Cloud"];

export const TechStack = () => {
  const [activeTab, setActiveTab] = useState("All");

  const filteredTech = techstack.filter(
    (item) => activeTab === "All" || item.category === activeTab
  );

  // Group by category if "All" is selected
  const groupedTech = techstack.reduce((acc, item) => {
    acc[item.category] = acc[item.category] ? [...acc[item.category], item] : [item];
    return acc;
  }, {});

  return (
    <section id="tech-stack" className="pt-10 pb-6 px-6 sm:px-10 text-white relative">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />

      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-8"
      >
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-3 tracking-tight text-white">
          My Tech <span className="text-blue-400 font-normal text-3xl">Stack ⚡</span>
        </h2>

        <p className="text-neutral-400 text-base sm:text-lg max-w-3xl leading-relaxed">
          Languages, frameworks, databases, and cloud infrastructure engineered to build scalable web applications and AI-driven platforms.
        </p>
      </motion.div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-10 border-b border-zinc-800/80 pb-4">
        {filterTabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                isActive
                  ? "text-white"
                  : "text-neutral-400 hover:text-neutral-200 hover:bg-zinc-900/50"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTechTab"
                  className="absolute inset-0 bg-blue-600 border border-blue-500 rounded-xl shadow-sm"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {tab}
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-zinc-900 text-neutral-400 border border-zinc-800">
                  {tab === "All"
                    ? techstack.length
                    : techstack.filter((t) => t.category === tab).length}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Tech Cards Display */}
      {activeTab === "All" ? (
        <div className="space-y-10">
          {Object.entries(groupedTech).map(([category, items], catIdx) => {
            const IconComponent = categoryIcons[category] || Code2;
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: catIdx * 0.08 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl font-bold mb-4 text-neutral-300 flex items-center gap-2">
                  <IconComponent className="w-4 h-4 text-blue-400" />
                  <span>{category}</span>
                  <span className="text-xs font-normal text-neutral-500">
                    ({items.length})
                  </span>
                </h3>

                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 sm:gap-4">
                  {items.map((tech) => (
                    <motion.div
                      key={tech.id}
                      whileHover={{ scale: 1.05, y: -3 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="group relative bg-zinc-950/80 backdrop-blur-xl border border-zinc-800/80 hover:border-blue-500/50 hover:bg-zinc-900/80 rounded-2xl p-3 sm:p-4 flex flex-col items-center justify-center transition-all duration-300 shadow-md hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] cursor-pointer"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center mb-2">
                        {typeof tech.icon === "string" ? (
                          <img
                            src={tech.icon}
                            alt={tech.name}
                            className="w-8 h-8 sm:w-10 sm:h-10 object-contain group-hover:scale-110 transition-transform duration-300"
                          />
                        ) : (
                          <tech.icon
                            className="w-8 h-8 sm:w-10 sm:h-10 group-hover:scale-110 transition-transform duration-300"
                            style={{ color: tech.color || "#38bdf8" }}
                          />
                        )}
                      </div>
                      <span className="text-xs font-semibold text-neutral-200 group-hover:text-white text-center leading-tight truncate w-full">
                        {tech.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 sm:gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredTech.map((tech) => (
              <motion.div
                layout
                key={tech.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ scale: 1.05, y: -3 }}
                transition={{ duration: 0.2 }}
                className="group relative bg-zinc-950/80 backdrop-blur-xl border border-zinc-800/80 hover:border-blue-500/50 hover:bg-zinc-900/80 rounded-2xl p-3 sm:p-4 flex flex-col items-center justify-center transition-all duration-300 shadow-md hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] cursor-pointer"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center mb-2">
                  {typeof tech.icon === "string" ? (
                    <img
                      src={tech.icon}
                      alt={tech.name}
                      className="w-8 h-8 sm:w-10 sm:h-10 object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <tech.icon
                      className="w-8 h-8 sm:w-10 sm:h-10 group-hover:scale-110 transition-transform duration-300"
                      style={{ color: tech.color || "#38bdf8" }}
                    />
                  )}
                </div>
                <span className="text-xs font-semibold text-neutral-200 group-hover:text-white text-center leading-tight truncate w-full">
                  {tech.name}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <p className="text-neutral-400 text-sm sm:text-base mt-12 leading-relaxed border-t border-zinc-900 pt-6">
        Constantly expanding expertise across modern cloud ecosystems, serverless APIs, and AI integrations following industry best practices for clean code and scalability.
      </p>
    </section>
  );
};

export default TechStack;

