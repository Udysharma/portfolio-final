import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Copy, Check, MessageSquare, User, ArrowUpRight } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa6";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const mailtoSubject = encodeURIComponent(formData.subject || "Portfolio Contact Inquiry");
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:${email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 800);
  };

  return (
    <section id="contact" className="py-20 px-6 sm:px-10 text-white relative">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 blur-[140px] rounded-full pointer-events-none" />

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
                  onClick={handleCopyEmail}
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

              <div className="flex items-center gap-6 text-sm font-medium text-neutral-300">
                <a
                  href="https://github.com/Udysharma"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-blue-400 transition-colors inline-flex items-center gap-1.5 group"
                >
                  <FaGithub className="w-4 h-4 text-neutral-400 group-hover:text-blue-400 transition-colors" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover:text-blue-400 transition-colors" />
                </a>

                <a
                  href="https://www.linkedin.com/in/udayxharma/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-blue-400 transition-colors inline-flex items-center gap-1.5 group"
                >
                  <FaLinkedin className="w-4 h-4 text-blue-400" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover:text-blue-400 transition-colors" />
                </a>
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
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Your Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500/80 transition-colors"
                    />
                  </div>
                </div>

                {/* Email Input */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Your Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500/80 transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Subject Input */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                  Subject / Inquiry Type
                </label>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Full-Time Opportunity / Project Inquiry"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500/80 transition-colors"
                  />
                </div>
              </div>

              {/* Message Textarea */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Hi Uday, I came across your portfolio and would love to connect..."
                  className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500/80 transition-colors resize-none"
                />
              </div>
            </div>

            {/* Success Feedback Notification */}
            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center gap-2"
              >
                <Check className="w-4 h-4 shrink-0" />
                <span>Opening email client... Message pre-filled and ready to send directly to udysharma@outlook.com!</span>
              </motion.div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-md transition-all duration-200 active:scale-[0.99] disabled:opacity-50 mt-4"
            >
              {isSubmitting ? (
                <span>Preparing Email...</span>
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
    </section>
  );
};

export default Contact;
