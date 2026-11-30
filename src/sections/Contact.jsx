import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Copy, Check, MessageSquare, User, ArrowUpRight, AlertCircle, Code2, Sparkles } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa6";

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const HAS_EMAILJS_CONFIG = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // { type: 'sent' | 'mailto' | 'error', text: string }

  const email = "udysharma@outlook.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy email:", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const openMailtoFallback = () => {
    const mailtoSubject = encodeURIComponent(formData.subject || "Portfolio Contact Inquiry");
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${email}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    if (HAS_EMAILJS_CONFIG) {
      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: formData.name,
            from_email: formData.email,
            subject: formData.subject,
            message: formData.message,
            to_email: email,
          },
          { publicKey: EMAILJS_PUBLIC_KEY }
        );
        setSubmitStatus({
          type: "sent",
          text: "Message sent! Thanks for reaching out — I'll reply within 2-4 hours.",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
        setIsSubmitting(false);
        setTimeout(() => setSubmitStatus(null), 6000);
        return;
      } catch (err) {
        console.error("EmailJS delivery failed, falling back to mailto:", err);
      }
    }

    openMailtoFallback();
    setIsSubmitting(false);
    setSubmitStatus({
      type: "mailto",
      text: `Opening email client... Message pre-filled for ${email}!`,
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitStatus(null), 5000);
  };

  return (
    <section id="contact" className="py-20 px-6 sm:px-10 text-white relative">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="w-full">
        {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-12 text-left"
      >
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-3 tracking-tight text-white">
          Let’s Connect <span className="text-blue-400 font-normal text-3xl">💬</span>
        </h2>

        <p className="text-neutral-400 text-base sm:text-lg max-w-2xl leading-relaxed">
          Have a project in mind, a job opportunity, or just want to discuss software engineering? Drop me a message below!
        </p>
      </motion.div>

      {/* Even 50/50 Symmetrical Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        
        {/* Left Column: Clean Contact Info (50% Equal Width & Height) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-zinc-950 border border-zinc-800/80 hover:border-blue-500/50 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl transition-all duration-300 flex flex-col justify-between"
        >
          <div className="space-y-6">
            {/* Direct Email */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                <Mail className="w-4 h-4 text-blue-400" />
                <span>Direct Email</span>
              </div>
              
              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="text-sm sm:text-base font-mono font-semibold text-white truncate">{email}</span>
                
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors inline-flex items-center gap-1 shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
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

            <div className="h-[1px] bg-zinc-900" />

            {/* Location & Availability */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span>Location & Status</span>
              </div>
              
              <div className="text-sm sm:text-base font-semibold text-white pt-1">
                India (IST) • Remote Worldwide
              </div>

              <div className="flex items-center gap-2 text-xs text-neutral-400 pt-1 font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Available for full-time roles & contracts</span>
              </div>
            </div>

            <div className="h-[1px] bg-zinc-900" />

            {/* Social Profiles */}
            <div className="space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Social Links & Repositories
              </div>

              <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-neutral-300">
                <a
                  href="https://github.com/Udysharma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition-colors inline-flex items-center gap-1.5 group"
                >
                  <FaGithub className="w-4 h-4 text-neutral-400 group-hover:text-blue-400 transition-colors" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover:text-blue-400 transition-colors" />
                </a>

                <a
                  href="https://www.linkedin.com/in/udayxharma/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition-colors inline-flex items-center gap-1.5 group"
                >
                  <FaLinkedin className="w-4 h-4 text-blue-400" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover:text-blue-400 transition-colors" />
                </a>

                <a
                  href="https://leetcode.com/u/udaysharma0707/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition-colors inline-flex items-center gap-1.5 group"
                >
                  <Code2 className="w-4 h-4 text-amber-400" />
                  <span>LeetCode</span>
                  <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover:text-blue-400 transition-colors" />
                </a>
              </div>
            </div>

            <div className="h-[1px] bg-zinc-900" />

            {/* Open To */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span>Open To</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Full Stack SDE", "AI / ML Engineering", "Cloud & DevOps", "Freelance Builds"].map((role) => (
                  <span
                    key={role}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg bg-zinc-900 text-neutral-300 border border-zinc-800"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 text-xs text-neutral-500 border-t border-zinc-900/60 mt-auto">
            <span>Fast response guaranteed • Usually replies within 2-4 hours.</span>
          </div>
        </motion.div>

        {/* Right Column: Contact Form (50% Equal Width & Height) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-zinc-950 border border-zinc-800/80 hover:border-blue-500/50 rounded-3xl p-6 sm:p-8 shadow-2xl transition-all duration-300 flex flex-col justify-between"
        >
          <form onSubmit={handleSubmit} className="space-y-4 flex flex-col justify-between h-full">
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name Input */}
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Your Name <span className="text-blue-400">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Name"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500/80 transition-colors"
                    />
                  </div>
                </div>

                {/* Email Input */}
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Your Email <span className="text-blue-400">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="e.g. mail@example.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500/80 transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Subject Input */}
              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                  Subject
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {["Full-Time Role", "Freelance Project", "AI / ML Collaboration", "Technical Discussion"].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, subject: preset }))}
                      className={`text-[11px] font-medium px-2.5 py-1 rounded-lg border transition-colors ${
                        formData.subject === preset
                          ? "bg-blue-600/20 text-blue-300 border-blue-500/40"
                          : "bg-zinc-900 text-neutral-400 hover:text-white border-zinc-800"
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project inquiry / Full-stack opportunity"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500/80 transition-colors"
                  />
                </div>
              </div>

              {/* Message Textarea */}
              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                  Message <span className="text-blue-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Tell me about your project, timeline, or open role..."
                  className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500/80 transition-colors resize-none"
                />
              </div>
            </div>

            {/* Feedback Notification */}
            {submitStatus && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className={`p-3.5 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
                  submitStatus.type === "error"
                    ? "bg-red-500/10 border-red-500/20 text-red-400"
                    : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                }`}
              >
                {submitStatus.type === "error" ? (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                ) : (
                  <Check className="w-4 h-4 shrink-0" />
                )}
                <span>{submitStatus.text}</span>
              </motion.div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-md transition-all duration-200 active:scale-[0.99] disabled:opacity-50 mt-4"
            >
              {isSubmitting ? (
                <span>{HAS_EMAILJS_CONFIG ? "Sending Message..." : "Preparing Email..."}</span>
              ) : (
                <>
                  <span>Send Message Directly</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </motion.div>

      </div>
      </div>
    </section>
  );
};

export default Contact;
