"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { 
    duration: 0.8, 
    delay, 
    ease: [0.16, 1, 0.3, 1] as [number, number, number, number] 
  },
});

const roles = [
  "AI / ML Engineer",
  "Computer Vision Specialist",
  "Deep Learning Researcher",
  "MLOps Architect"
];

export default function Hero() {
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center px-8 md:px-16 lg:px-24 overflow-hidden bg-[var(--background)] pt-32 pb-20"
    >
      {/* 3D Neural Visualization as a subtle background */}
      <div className="absolute inset-0 opacity-20">
        <HeroCanvas />
      </div>

      {/* Minimal Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage:
            "radial-gradient(var(--accent) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left Content */}
        <div className="order-2 lg:order-1">
          <motion.div
            {...fadeUp(0.1)}
            className="mb-4"
          >
            <span className="font-siegfried text-3xl md:text-4xl text-[var(--accent)] tracking-wide opacity-90">
              Anudeep Reddy Annareddy
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.2)}
            className="font-quixley leading-[0.85] tracking-[-1px] mb-8 text-[var(--foreground)]"
            style={{ fontSize: "clamp(3.5rem, 10vw, 7.5rem)" }}
          >
            I BUILD
            
            DIGITAL
            <br />
            EXPERIENCES
            <br />
            THAT FEEL
            <br />
            <span className="text-[var(--accent)]">ALIVE.</span>
          </motion.h1>

          <motion.div 
            {...fadeUp(0.3)}
            className="flex flex-wrap gap-x-8 gap-y-4 mb-12"
          >
            {roles.map((role) => (
              <div key={role} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="font-quixley text-[14px] font-bold text-[var(--muted)] tracking-[3px] uppercase">
                  {role}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.div {...fadeUp(0.4)} className="flex flex-row flex-wrap gap-8 items-center">
            {/* Primary 'Alive' Button */}
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative group px-10 py-5 bg-[var(--accent)]/10 border border-[var(--accent)]/30 rounded-full overflow-hidden transition-all duration-500 hover:bg-[var(--accent)]/20"
            >
              <span className="relative z-10 font-quixley text-[12px] font-bold uppercase tracking-[5px] text-[var(--foreground)] flex items-center gap-3">
                PROJECTS
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--accent)]">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </motion.a>

            {/* Secondary 'Connection' Button */}
            <motion.a
              href="#contact"
              whileHover={{ x: 5 }}
              className="group flex items-center gap-4 py-2"
            >
              <span className="font-quixley text-[12px] font-bold uppercase tracking-[5px] text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors duration-300">
                CONTACT
              </span>
              <div className="flex gap-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] opacity-40 group-hover:opacity-100 animate-pulse" />
                ))}
              </div>
            </motion.a>
          </motion.div>
        </div>

        {/* Right Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, x: 50 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 lg:order-2 flex flex-col items-center lg:items-end relative"
        >
          {/* Resume Button Above Picture */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mb-12 relative z-30"
          >
            <motion.a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-4 px-8 py-3 bg-white/5 border border-white/10 rounded-full backdrop-blur-md hover:border-[var(--accent)]/50 transition-all duration-500 group/resume shadow-[0_10px_30px_rgba(0,0,0,0.2)]"
            >
              <div className="w-8 h-8 rounded-full bg-[var(--accent)]/10 flex items-center justify-center text-[var(--accent)] group-hover/resume:bg-[var(--accent)] group-hover/resume:text-white transition-all duration-500">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" x2="12" y1="15" y2="3" />
                </svg>
              </div>
              <span className="font-quixley text-[12px] font-bold uppercase tracking-[4px] text-[var(--foreground)]">
                GET RESUME
              </span>
              <div className="absolute inset-0 rounded-full bg-[var(--accent)]/5 opacity-0 group-hover/resume:opacity-100 blur-xl transition-opacity" />
            </motion.a>
          </motion.div>

          <div className="relative aspect-square w-full max-w-[420px] group mr-[-20px] lg:mr-[-40px]">
            {/* Curved Social Buttons */}
            <div className="absolute inset-0 z-20 pointer-events-none">
              {[
                { id: "github", icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-4.51-2-7-2"/></svg>
                ), href: "https://github.com/reddy-anudeep", angle: 150 },
                { id: "linkedin", icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                ), href: "https://www.linkedin.com/in/reddy-anudeep/", angle: 170 },
                { id: "twitter", icon: (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>
                ), href: "https://twitter.com", angle: 190 },
                { id: "gmail", icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                ), href: "mailto:anudeep242005@gmail.com", angle: 210 }
              ].map((social, i) => { 
                const radian = (social.angle * Math.PI) / 180;
                
                // radius: 210 (image edge) + 70 (gap) = 280
                // ADJUST THIS VALUE to change the distance from center
                const radius = 280; 

                const x = Math.cos(radian) * radius;
                const y = Math.sin(radian) * radius;

                return (
                  <motion.a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.2 + i * 0.1, type: "spring", stiffness: 200, damping: 20 }}
                    className="absolute pointer-events-auto w-10 h-10 flex items-center justify-center rounded-full bg-[var(--background)] border border-[var(--border)] text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] hover:scale-110 transition-all shadow-xl backdrop-blur-md group/social"
                    style={{ 
                      left: `calc(50% + ${x}px)`, 
                      top: `calc(50% + ${y}px)`,
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    {social.icon}
                    <div className="absolute inset-0 rounded-full bg-[var(--accent)] opacity-0 group-hover/social:opacity-10 blur-md transition-opacity" />
                  </motion.a>
                );
              })}
            </div>

            {/* Geometric accents */}
            <div className="absolute -inset-4 border border-[var(--accent)]/30 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105" />
            <div className="absolute -inset-8 border border-white/5 rounded-full rotate-12" />

            
            <div 
              className="relative h-full w-full overflow-hidden bg-[var(--card-bg)] border border-[var(--border)] rounded-full shadow-[0_0_50px_rgba(0,0,0,0.2)] cursor-pointer"
              onClick={() => setIsPhotoModalOpen(true)}
            >
              <Image 
                src="/me/relight.png" 
                alt="Anudeep Reddy" 
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--accent)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* Status Indicator */}
            <div className="absolute bottom-8 right-8 bg-[var(--background)] border border-[var(--border)] px-5 py-2.5 rounded-full flex items-center gap-2 shadow-2xl">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]" />
              <span className="font-quixley text-[10px] text-[var(--foreground)] tracking-widest uppercase">Open for Roles</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full Screen Photo Modal */}
      <AnimatePresence>
        {isPhotoModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPhotoModalOpen(false)}
              className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative w-full h-full max-w-5xl max-h-[80vh] rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src="/me/relight.png"
                  alt="Anudeep Reddy Full Screen"
                  fill
                  className="object-contain"
                  priority
                />
                <button
                  onClick={() => setIsPhotoModalOpen(false)}
                  className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center rounded-full bg-black/50 border border-white/10 text-white hover:bg-[var(--accent)] transition-all z-50"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
                </button>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <span className="font-space text-[8px] text-[var(--muted)] tracking-[4px] uppercase">
          Explore
        </span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-[var(--accent)] to-transparent" />
      </motion.div>
    </section>
  );
}
