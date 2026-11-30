import { motion } from "framer-motion";
import { GraduationCap, Cloud, Code2, Sparkles } from "lucide-react";

const milestones = [
  {
    id: 1,
    badge: "Education",
    title: "B.Tech in Computer Science",
    organization: "KIET Group of Institutions",
    icon: GraduationCap,
    summary:
      "Building strong foundations in algorithms, operating systems, distributed systems, full-stack web engineering, and applied machine learning.",
    highlights: ["Full Stack Web Engineering", "Data Structures & Algorithms", "AI & Cloud Systems"],
  },
  {
    id: 2,
    badge: "Cloud & AI Credentials",
    title: "4x AWS Certified & NASSCOM Cloud",
    organization: "Amazon Web Services • FutureSkills",
    icon: Cloud,
    summary:
      "Validated production readiness across AWS CloudOps (Associate), AWS Machine Learning Engineer (Associate), AWS AI Practitioner, and Cloud Practitioner.",
    highlights: ["AWS SageMaker & Bedrock", "CI/CD & CloudFormation", "Security & MLOps"],
  },
  {
    id: 3,
    badge: "Product Engineering",
    title: "Full Stack & AI Systems Builder",
    organization: "15+ Production & Open-Source Projects",
    icon: Code2,
    summary:
      "Designed and shipped end-to-end platforms spanning deep-learning dental diagnostics (DentSAM), clinic SaaS (MediBook), voice AI companions (Converso), and mobile apps (MediCare).",
    highlights: ["React / Next.js / TypeScript", "FastAPI / PyTorch / Docker", "PostgreSQL / Drizzle / Supabase"],
  },
];

const Experience = () => {
  return (
    <section id="journey" className="py-16 px-6 sm:px-10 text-white relative">
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Background & Milestones</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-3 tracking-tight text-white">
            Engineering Journey
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl leading-relaxed">
            Academic foundation, verified cloud and machine learning certifications, and hands-on product engineering.
          </p>
        </motion.div>

        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-6">
          {milestones.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                viewport={{ once: true }}
                className="group bg-zinc-950 border border-zinc-800/80 hover:border-blue-500/50 rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-blue-400 group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-xs font-semibold text-blue-400 mb-3">{item.organization}</p>
                  <p className="text-sm text-neutral-300 leading-relaxed mb-5">{item.summary}</p>
                </div>

                <div className="pt-4 border-t border-zinc-900 flex flex-wrap gap-1.5">
                  {item.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-zinc-900 text-neutral-300 border border-zinc-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
