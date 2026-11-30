import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { SiAmazonwebservices } from "react-icons/si";
import { FaRegFileAlt } from "react-icons/fa";
import { ShieldCheck, Copy, Check, X, Cpu, Cloud, Layers, Award, ArrowUpRight } from "lucide-react";

const certifications = [
  {
    id: 1,
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    credentialId: "e8cb676f89cc476282ad6177e62a38f1",
    level: "Foundational",
    category: "AWS Cloud",
    link: "https://cp.certmetrics.com/amazon/en/public/verify/credential/e8cb676f89cc476282ad6177e62a38f1",
    icon: SiAmazonwebservices,
    isPdf: false,
    iconColor: "text-blue-400",
    badgeColor: "bg-blue-500/10 text-blue-300 border-blue-500/20",
    skills: ["Cloud Architecture", "AWS Core Services", "Security & IAM", "Billing & Pricing", "Cloud Infrastructure"],
    description: "Validates comprehensive understanding of AWS Cloud concepts, global infrastructure, security standards, compliance, and cloud financial management."
  },
  {
    id: 2,
    title: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services",
    credentialId: "872b179ff5d54b5d92bb789fd4fcb181",
    level: "Foundational",
    category: "AI & ML",
    link: "https://cp.certmetrics.com/amazon/en/public/verify/credential/872b179ff5d54b5d92bb789fd4fcb181",
    icon: SiAmazonwebservices,
    isPdf: false,
    iconColor: "text-blue-400",
    badgeColor: "bg-blue-500/10 text-blue-300 border-blue-500/20",
    skills: ["Generative AI", "AWS Bedrock", "Foundation Models", "Prompt Engineering", "Responsible AI"],
    description: "Demonstrates expertise in foundational AI and ML concepts, generative AI application design, prompt engineering, and ethical AI implementation."
  },
  {
    id: 3,
    title: "AWS Certified CloudOps Engineer – Associate",
    issuer: "Amazon Web Services",
    credentialId: "4018073d662b4881a5d29239008b8331",
    level: "Associate",
    category: "AWS Cloud",
    link: "https://cp.certmetrics.com/amazon/en/public/verify/credential/4018073d662b4881a5d29239008b8331",
    icon: SiAmazonwebservices,
    isPdf: false,
    iconColor: "text-blue-400",
    badgeColor: "bg-blue-500/10 text-blue-300 border-blue-500/20",
    skills: ["SysOps Automation", "CI/CD & CloudFormation", "CloudWatch & Logging", "Security Operations", "Infrastructure as Code"],
    description: "Validates technical proficiency in deploying, managing, automating, and operating scalable, highly available systems on AWS."
  },
  {
    id: 4,
    title: "AWS Certified Machine Learning Engineer – Associate",
    issuer: "Amazon Web Services",
    credentialId: "b7ed1bc86eef43c781399109a93d7bc3",
    level: "Associate",
    category: "AI & ML",
    link: "https://cp.certmetrics.com/amazon/en/public/verify/credential/b7ed1bc86eef43c781399109a93d7bc3",
    icon: SiAmazonwebservices,
    isPdf: false,
    iconColor: "text-blue-400",
    badgeColor: "bg-blue-500/10 text-blue-300 border-blue-500/20",
    skills: ["Amazon SageMaker", "MLOps Pipelines", "Feature Engineering", "Model Fine-Tuning", "Scalable Inference"],
    description: "Verifies specialized skills in building, training, tuning, serving, and monitoring production-grade machine learning models on AWS."
  },
  {
    id: 5,
    title: "Cloud Computing Engineering Certificate",
    issuer: "NASSCOM / FutureSkills",
    credentialId: "NASSCOM-161138285",
    level: "Professional",
    category: "Engineering",
    link: new URL("../../Uday+Sharma_161138285.pdf.pdf", import.meta.url).href,
    icon: FaRegFileAlt,
    isPdf: true,
    iconColor: "text-blue-400",
    badgeColor: "bg-blue-500/10 text-blue-300 border-blue-500/20",
    skills: ["Cloud Architecture", "Distributed Systems", "Virtualization", "Network Security", "Enterprise Deployment"],
    description: "Recognizes in-depth practical training and technical mastery in cloud computing infrastructure, network virtualization, and distributed systems."
  },
];

const categories = ["All", "AWS Cloud", "AI & ML", "Engineering"];

const Certifications = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedCert, setSelectedCert] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [modalTab, setModalTab] = useState("overview");

  // Lock body scroll when modal open
  useEffect(() => {
    if (selectedCert) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e) => {
        if (e.key === "Escape") setSelectedCert(null);
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [selectedCert]);

  const handleCopyId = async (id, e) => {
    if (e) e.stopPropagation();
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error("Failed to copy credential ID:", err);
    }
  };

  const filteredCerts = certifications.filter(
    (c) => activeCategory === "All" || c.category === activeCategory
  );

  return (
    <section id="certifications" className="py-16 px-6 sm:px-10 text-white relative">
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="w-full">
        {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-8"
      >
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-3 tracking-tight text-white">
          Certifications & Credentials <span className="text-blue-400 font-normal text-3xl">({certifications.length})</span>
        </h2>
        <p className="text-neutral-400 text-base sm:text-lg max-w-2xl leading-relaxed">
          Verified credentials in AWS Cloud architecture, Machine Learning engineering, and Software Systems.
        </p>
      </motion.div>

      {/* Category Filter Tabs (Bluish Theme) */}
      <div className="flex flex-wrap items-center gap-2 mb-10 border-b border-zinc-800 pb-4">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-blue-600 text-white border border-blue-500 shadow-sm"
                  : "text-neutral-400 hover:text-neutral-200 hover:bg-zinc-900/60"
              }`}
            >
              <span className="flex items-center gap-2">
                {cat === "All" && <Award className="w-3.5 h-3.5" />}
                {cat === "AWS Cloud" && <Cloud className="w-3.5 h-3.5" />}
                {cat === "AI & ML" && <Cpu className="w-3.5 h-3.5" />}
                {cat === "Engineering" && <Layers className="w-3.5 h-3.5" />}
                {cat}
              </span>
            </button>
          );
        })}
      </div>

      {/* Credentials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCerts.map((cert) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
            onClick={() => {
              setSelectedCert(cert);
              setModalTab("overview");
            }}
            className="group bg-zinc-950 border border-zinc-800/80 hover:border-blue-500/50 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 cursor-pointer"
          >
            <div>
              {/* Header: Issuer Logo & Level Pill */}
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-2xl group-hover:scale-105 transition-transform">
                  <cert.icon className={cert.iconColor} />
                </div>
                <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${cert.badgeColor}`}>
                  {cert.level}
                </span>
              </div>

              {/* Title & Issuer */}
              <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors mb-1">
                {cert.title}
              </h3>
              <p className="text-xs text-neutral-400 font-medium mb-3">
                Issued by {cert.issuer}
              </p>

              <p className="text-xs text-neutral-300 leading-relaxed mb-4 line-clamp-3">
                {cert.description}
              </p>

              {/* Credential ID Copy Box */}
              <div className="bg-zinc-900/90 rounded-xl p-2.5 border border-zinc-800 flex items-center justify-between gap-2 mb-4">
                <div className="truncate font-mono text-[11px] text-neutral-400">
                  ID: <span className="text-neutral-200">{cert.credentialId}</span>
                </div>
                <button
                  type="button"
                  onClick={(e) => handleCopyId(cert.credentialId, e)}
                  aria-label={`Copy credential ID ${cert.credentialId}`}
                  className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-neutral-300 hover:text-white transition-colors"
                  title="Copy Credential ID"
                >
                  {copiedId === cert.credentialId ? (
                    <Check className="w-3.5 h-3.5 text-blue-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="pt-3 border-t border-zinc-900 flex items-center justify-between text-xs font-semibold">
              <span className="text-blue-400 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> Verified
              </span>

              <span className="text-neutral-400 group-hover:text-white flex items-center gap-1 transition-colors">
                View Details <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </motion.div>
        ))}
      </div>
      </div>

      {/* Interactive Quick View Modal Dialog via React Portal */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedCert && (
              <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedCert(null)}
                  className="fixed inset-0 bg-black/80 backdrop-blur-md"
                />

                {/* Modal Content */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  transition={{ type: "spring", duration: 0.4 }}
                  className="relative w-full max-w-3xl max-h-[90vh] bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-2xl overflow-y-auto z-10 text-white my-auto flex flex-col"
                >
                  {/* Close Button */}
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close modal"
                    className="absolute top-5 right-5 p-2 rounded-full bg-zinc-900 hover:bg-zinc-800 text-neutral-400 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Modal Header */}
                  <div className="mb-6 pr-8">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${selectedCert.badgeColor}`}>
                        {selectedCert.level}
                      </span>
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-zinc-900 text-neutral-400 border border-zinc-800">
                        {selectedCert.category}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
                      {selectedCert.title}
                    </h3>
                    <p className="text-sm font-medium text-neutral-400">
                      Issued by {selectedCert.issuer}
                    </p>
                  </div>

                  {/* Tabs Nav */}
                  <div className="flex items-center gap-2 mb-6 border-b border-zinc-800 pb-3">
                    <button
                      onClick={() => setModalTab("overview")}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                        modalTab === "overview"
                          ? "bg-blue-600 text-white shadow-sm"
                          : "text-neutral-400 hover:text-neutral-200"
                      }`}
                    >
                      Overview & Details
                    </button>
                    <button
                      onClick={() => setModalTab("preview")}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                        modalTab === "preview"
                          ? "bg-blue-600 text-white shadow-sm"
                          : "text-neutral-400 hover:text-neutral-200"
                      }`}
                    >
                      Live Verification Preview
                    </button>
                  </div>

                  {/* Tab 1: Overview */}
                  {modalTab === "overview" && (
                    <div className="space-y-6">
                      <div className="bg-zinc-900/60 rounded-xl p-4 border border-zinc-800">
                        <h4 className="text-xs uppercase font-semibold tracking-wider text-neutral-400 mb-2">
                          Certification Summary
                        </h4>
                        <p className="text-sm text-neutral-300 leading-relaxed">
                          {selectedCert.description}
                        </p>
                      </div>

                      {/* Credential ID Box */}
                      <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800 flex items-center justify-between gap-4">
                        <div>
                          <div className="text-xs text-neutral-400 mb-1">Official Credential ID</div>
                          <div className="font-mono text-sm text-white font-semibold">{selectedCert.credentialId}</div>
                        </div>

                        <button
                          onClick={() => handleCopyId(selectedCert.credentialId)}
                          className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-white transition-colors flex items-center gap-1.5"
                        >
                          {copiedId === selectedCert.credentialId ? (
                            <>
                              <Check className="w-4 h-4 text-blue-400" />
                              <span className="text-blue-400">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              <span>Copy ID</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Validated Skills */}
                      <div>
                        <h4 className="text-xs uppercase font-semibold tracking-wider text-neutral-400 mb-3">
                          Validated Skills & Competencies
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedCert.skills.map((skill, idx) => (
                            <span
                              key={idx}
                              className="text-xs font-medium px-3 py-1.5 rounded-lg bg-zinc-900 text-neutral-200 border border-zinc-800"
                            >
                              ✓ {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Tab 2: Live Preview */}
                  {modalTab === "preview" && (
                    <div className="flex-1 flex flex-col min-h-[300px]">
                      {selectedCert.isPdf ? (
                        <iframe
                          src={selectedCert.link}
                          title={selectedCert.title}
                          className="w-full h-96 rounded-xl border border-zinc-800 bg-white"
                        />
                      ) : (
                        <div className="w-full h-80 rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 flex flex-col items-center justify-center text-center">
                          <selectedCert.icon className={`w-16 h-16 mb-4 ${selectedCert.iconColor}`} />
                          <h4 className="text-lg font-bold text-white mb-2">Official AWS Credential Verification</h4>
                          <p className="text-xs text-neutral-400 max-w-md mb-6 leading-relaxed">
                            AWS CertMetrics credentials can be verified directly on Amazon&apos;s official verification portal using Credential ID: <span className="font-mono text-blue-400">{selectedCert.credentialId}</span>
                          </p>
                          <a
                            href={selectedCert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-md transition-all"
                          >
                            <span>Open AWS Verification Portal</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Modal Footer Actions */}
                  <div className="flex items-center justify-end gap-3 pt-6 mt-6 border-t border-zinc-900">
                    <button
                      onClick={() => setSelectedCert(null)}
                      className="px-4 py-2.5 rounded-xl text-xs font-medium text-neutral-400 hover:text-white transition-colors"
                    >
                      Close
                    </button>
                    <a
                      href={selectedCert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs bg-blue-600 hover:bg-blue-500 text-white shadow-md transition-all active:scale-95"
                    >
                      <span>{selectedCert.isPdf ? "Download PDF Certificate" : "Verify On AWS Portal"}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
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

export default Certifications;
