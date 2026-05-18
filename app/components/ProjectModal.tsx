"use client";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "../data/projects";

interface Props {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[201] flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="bg-[var(--card-bg)] border border-white/10 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden pointer-events-auto flex flex-col backdrop-blur-xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 p-8 border-b border-white/5">
                <div>
                  <div className="font-space text-[10px] font-medium text-[var(--accent)] tracking-[5px] uppercase mb-2">
                    {project.type}
                  </div>
                  <h2 className="font-archivo font-bold text-4xl tracking-[-1px] text-[var(--foreground)] leading-tight uppercase">
                    {project.title}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close modal"
                  className="w-10 h-10 flex items-center justify-center border border-white/5 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-white/5 transition-all shrink-0 mt-1"
                >
                  ✕
                </button>
              </div>

              {/* Body */}
              <div className="overflow-y-auto flex-1 p-8">
                {/* Banner */}
                <div
                  className="rounded-xl h-48 overflow-hidden mb-8 border border-white/5 relative"
                >
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-center justify-center gap-6">
                    {project.bannerEmojis.map((e, i) => (
                      <span key={i} className="text-5xl drop-shadow-2xl">
                        {e}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {project.stats.map((s) => (
                    <div
                      key={s.label}
                      className="bg-white/5 rounded-xl p-4 text-center border border-white/5"
                    >
                      <div className="font-archivo font-bold text-2xl text-[var(--foreground)] leading-none uppercase">
                        {s.value}
                      </div>
                      <div className="font-space text-[10px] font-medium text-[var(--muted)] mt-2 tracking-[2px] uppercase">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Description */}
                <p className="text-[15px] text-[var(--muted)] leading-relaxed mb-8 font-space">
                  {project.description}
                </p>

                <div className="border-t border-white/5 pt-8 mb-8">
                  <div className="font-space text-[10px] font-bold text-[var(--muted)] tracking-[4px] uppercase mb-5">
                    Key Features
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.features.map((f) => (
                      <div key={f} className="flex items-start gap-4 text-sm text-[var(--muted)] font-space">
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-2 shrink-0 bg-[var(--accent)]"
                        />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="font-space text-[10px] font-bold text-[var(--muted)] tracking-[4px] uppercase mb-4">
                    Tech Stack
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <span
                        key={s}
                        className="font-space text-[10px] font-medium px-4 py-2 bg-white/5 border border-white/5 rounded-full text-[var(--muted)] uppercase tracking-wider"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
