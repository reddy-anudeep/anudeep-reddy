"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const contactLinks = [
  { label: "LinkedIn", href: "https://linkedin.com/in/reddy-anudeep", primary: false },
  { label: "GitHub", href: "https://github.com/reddy-anudeep", primary: false },
  { label: "Instagram", href: "https://www.instagram.com/anxdeep_07/", primary: false },
  { label: "Resume", href: "/resume.pdf", primary: false },
];

function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    const mailtoUrl = `mailto:anudeep242005@gmail.com?subject=${subject}&body=${body}`;
    
    setTimeout(() => {
      window.location.href = mailtoUrl;
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <motion.form 
      onSubmit={handleSubmit}
      className="w-full space-y-6 text-left"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="font-quixley text-[10px] text-[var(--accent)] tracking-[3px] uppercase ml-4">Name</label>
          <input
            required
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-6 py-4 bg-[var(--card-bg)] border border-[var(--border)] rounded-full focus:border-[var(--accent)]/50 focus:outline-none transition-all font-['AtlasGrotesk'] text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/30"
          />
        </div>
        <div className="space-y-2">
          <label className="font-quixley text-[10px] text-[var(--accent)] tracking-[3px] uppercase ml-4">Email</label>
          <input
            required
            type="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-6 py-4 bg-[var(--card-bg)] border border-[var(--border)] rounded-full focus:border-[var(--accent)]/50 focus:outline-none transition-all font-['AtlasGrotesk'] text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/30"
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <label className="font-quixley text-[10px] text-[var(--accent)] tracking-[3px] uppercase ml-4">Message</label>
        <textarea
          required
          rows={4}
          placeholder="How can I help you?"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full px-6 py-5 bg-[var(--card-bg)] border border-[var(--border)] rounded-[2rem] focus:border-[var(--accent)]/50 focus:outline-none transition-all font-['AtlasGrotesk'] text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/30 resize-none"
        />
      </div>

      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full py-4 bg-[var(--accent)] text-white font-quixley text-[12px] font-bold tracking-[5px] uppercase rounded-full shadow-[0_0_30px_rgba(232,66,26,0.2)] hover:shadow-[0_0_40px_rgba(232,66,26,0.4)] transition-all flex items-center justify-center gap-3 overflow-hidden relative"
      >
        <AnimatePresence mode="wait">
          {isSubmitting ? (
            <motion.span
              key="submitting"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              GENERATING MAIL...
            </motion.span>
          ) : (
            <motion.span
              key="submit"
              className="flex items-center gap-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              SEND MESSAGE
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.form>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="bg-[var(--background)] border-t border-white/5 px-8 md:px-16 py-32"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* Left Side: Original Typography & Links */}
        <div className="text-center lg:text-left">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-siegfried leading-[0.85] tracking-wide mb-12"
            style={{ fontSize: "clamp(3.5rem, 8vw, 7rem)" }}
          >
            LET&apos;S
            <br />
            BUILD <span className="text-[var(--accent)]">SOMETHING</span>
            <br />
            GREAT.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[var(--muted)] text-base mb-12 max-w-sm mx-auto lg:mx-0 font-quixley tracking-widest leading-relaxed"
          >
            Reached the end? Let&apos;s reach a consensus. Reach out to start the conversation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-wrap justify-center lg:justify-start gap-4"
          >
            {contactLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="font-quixley text-[11px] font-bold tracking-[3px] uppercase px-8 py-4 border border-white/10 text-[var(--muted)] rounded-full transition-all duration-300 hover:border-white/30 hover:text-[var(--foreground)] hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right Side: Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative"
        >
          {/* Form Instruction Text */}
          <div className="mb-8 text-left">
            <p className="font-quixley text-[12px] text-[var(--accent)] tracking-[3px] uppercase mb-2">Inquiries</p>
            <p className="font-['AtlasGrotesk'] text-[15px] text-[var(--muted)] leading-relaxed italic">
              For professional opportunities or collaborations, reach out via <span className="text-[var(--foreground)] font-bold">anudeep242005@gmail.com</span> or submit an inquiry through the form below.
            </p>
          </div>

          {/* Subtle background glow for form */}
          <div className="absolute -inset-10 bg-[var(--accent)]/5 blur-[100px] rounded-full pointer-events-none -z-10" />
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}
