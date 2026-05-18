"use client";
import { motion } from "framer-motion";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative py-12 px-8 md:px-16 bg-[var(--background)] border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-12 text-center lg:text-left">
          {/* Minimal Copyright & Info */}
          <div className="flex flex-col gap-2 order-2 lg:order-1">
            <div className="font-quixley text-[10px] text-[var(--muted)] tracking-[4px] uppercase opacity-60">
              © 2026 ANUDEEP REDDY. ALL RIGHTS RESERVED.
            </div>
            <div className="font-quixley text-[9px] text-[var(--muted)] tracking-[3px] uppercase opacity-40">
              AI/ML Engineer — Hyderabad, India
            </div>
          </div>

          {/* Navigation Links - Centered In-Between */}
          <nav className="flex flex-wrap justify-center gap-x-10 gap-y-6 order-1 lg:order-2">
            {links.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                whileHover="hover"
                initial="initial"
                className="relative font-quixley text-[11px] font-bold text-[var(--muted)] tracking-[4px] uppercase transition-colors"
              >
                <motion.span
                  variants={{
                    initial: { letterSpacing: "4px", color: "var(--muted)" },
                    hover: { 
                      letterSpacing: "8px", 
                      color: "var(--accent)",
                      textShadow: [
                        "0 0 0px var(--accent)",
                        "0 0 10px var(--accent)",
                        "0 0 0px var(--accent)"
                      ],
                    }
                  }}
                  transition={{ 
                    duration: 0.4,
                    textShadow: { repeat: Infinity, duration: 1.5 }
                  }}
                  className="relative z-10"
                >
                  {link.label}
                </motion.span>
                
                <motion.div
                  variants={{
                    initial: { scaleX: 0, opacity: 0 },
                    hover: { scaleX: 1, opacity: 1 }
                  }}
                  className="absolute -bottom-2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent origin-center"
                />
              </motion.a>
            ))}
          </nav>

          {/* Minimal Scroll to Top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.9 }}
            className="group flex items-center gap-4 transition-all order-3"
          >
            <span className="font-quixley text-[10px] text-[var(--accent)] tracking-[3px] uppercase opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
              Back to Top
            </span>
            <div className="w-10 h-10 rounded-full border border-[var(--accent)]/20 flex items-center justify-center text-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white transition-all duration-500 shadow-[0_0_15px_rgba(232,66,26,0.1)] group-hover:shadow-[0_0_25px_rgba(232,66,26,0.2)]">
              <svg 
                width="18" 
                height="18" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="transform rotate-[-90deg]"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}

