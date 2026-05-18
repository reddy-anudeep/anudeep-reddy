"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { experiences, educations } from "../data/experience";
import type { Experience, Education } from "../data/experience";

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<"work" | "education">("work");
  const [showPopup, setShowPopup] = useState(false);
  
  return (
    <section 
      id="experience" 
      ref={containerRef}
      className="py-32 px-8 md:px-16 bg-[var(--background)] border-t border-white/5 relative overflow-hidden"
    >
      <div className="relative z-10">
        {/* ... (rest of the code remains same until ExperienceItem/EducationItem mapping) */}
        <div className="flex items-center gap-6 font-quixley text-[15px] text-[var(--accent)] tracking-[5px] uppercase mb-10">
          03 - {activeTab === "work" ? "Work experience" : "Education"}
          <span className="flex-1 max-w-[200px] h-px bg-white/5" />
        </div>

        <h2 className="font-siegfried text-4xl md:text-7xl tracking-wide mb-16 text-center uppercase">
           {activeTab === "work" ? (
             <>INTERN<span className="text-[var(--accent)]">SHIPS</span></>
           ) : (
             <>EDU<span className="text-[var(--accent)]">CATION</span></>
           )}
        </h2>

        {/* Toggle Switch */}
        <div className="flex justify-center mb-24">
          <div className="inline-flex p-1 bg-[var(--foreground)]/5 border border-[var(--border)] rounded-full backdrop-blur-md">
            {[
              { id: 'work', label: 'Work' },
              { id: 'education', label: 'Education' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as "work" | "education")}
                className={`
                  relative px-8 md:px-12 py-3 rounded-full font-quixley text-[12px] uppercase tracking-[3px] transition-all duration-500
                  ${activeTab === tab.id ? 'text-white' : 'text-[var(--muted)] hover:text-[var(--accent)]'}
                `}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-[var(--accent)] rounded-full -z-10 shadow-[0_0_20px_rgba(232,66,26,0.3)]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative flex flex-col gap-24 md:gap-40 min-h-[400px]">
          <div className="absolute left-0 md:left-1/2 top-2 bottom-2 w-[2px] bg-[var(--accent)]/40 md:-translate-x-1/2 z-0 shadow-[0_0_10px_rgba(232,66,26,0.3)]" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: activeTab === "work" ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: activeTab === "work" ? 20 : -20 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-24 md:gap-40"
            >
              {activeTab === "work" ? (
                experiences.map((exp, index) => (
                  <ExperienceItem 
                    key={exp.id} 
                    exp={exp} 
                    index={index} 
                    onCertificateClick={(e) => {
                      if (exp.company === "Allstate India") {
                        e.preventDefault();
                        setShowPopup(true);
                        setTimeout(() => setShowPopup(false), 3000);
                      }
                    }}
                  />
                ))
              ) : (
                educations.map((edu, index) => (
                  <EducationItem key={edu.id} edu={edu} index={index} />
                ))
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Ongoing Internship Popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[100] px-8 py-4 bg-[var(--accent)] text-white font-quixley text-[14px] tracking-[3px] uppercase rounded-full shadow-[0_0_50px_rgba(232,66,26,0.5)] border border-white/20 backdrop-blur-xl"
          >
            I&apos;m still doing this internship!
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ExperienceItem({ exp, index, onCertificateClick }: { exp: Experience; index: number; onCertificateClick?: (e: React.MouseEvent) => void }) {
  const isEven = index % 2 === 0;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div 
      className={`relative flex flex-col md:flex-row items-center gap-12 ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Timeline Node */}
      <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center z-20">
        <motion.div 
          className="w-4 h-4 rounded-full bg-[var(--background)] border-2 border-[var(--accent)] relative"
          animate={{ 
            scale: isHovered ? 1.5 : 1,
            backgroundColor: isHovered ? "var(--accent)" : "var(--background)"
          }}
        >
          {isHovered && (
            <motion.div 
              layoutId="node-glow"
              className="absolute inset-0 rounded-full bg-[var(--accent)] blur-md opacity-50"
            />
          )}
        </motion.div>
      </div>

      {/* Date / Company Info (Side) */}
      <div className={`w-full md:w-1/2 pl-10 md:pl-0 ${isEven ? "md:text-right md:pr-16" : "md:text-left md:pl-16"}`}>
        <div className="font-quixley text-[15px] text-[var(--accent)] tracking-[4px] mb-2 uppercase">
          {exp.period} {"//"} {exp.location}
        </div>
        <h3 className="font-siegfried text-2xl md:text-6xl text-[var(--foreground)] tracking-wide">
          {exp.company}
        </h3>
      </div>

      {/* Details Card (Other Side) */}
      <div className={`w-full md:w-1/2 pl-10 md:pl-0 ${isEven ? "md:pl-16" : "md:pr-16"}`}>
        <div className="relative group">
          {/* External Background Tint - Substantial persistent backlight */}
          <div className={`absolute -inset-4 bg-[var(--accent)]/[0.06] blur-3xl rounded-full -z-10 transition-all duration-700 ${isHovered ? "bg-[var(--accent)]/[0.15] scale-110" : ""}`} />
          
          <div className="bg-gradient-to-br from-[var(--card-bg)] to-[var(--accent)]/[0.08] border border-[var(--border)] rounded-2xl p-8 hover:border-[var(--accent)]/30 transition-all duration-500 backdrop-blur-sm relative overflow-hidden">
            {/* Inner Glow Effect */}
            <div className={`absolute -top-24 -right-24 w-64 h-64 bg-[var(--accent)]/15 blur-[80px] rounded-full transition-all duration-700 pointer-events-none ${isHovered ? "opacity-100 scale-125" : "opacity-40"}`} />
            <div className={`absolute -bottom-24 -left-24 w-64 h-64 bg-[var(--accent)]/8 blur-[80px] rounded-full transition-all duration-700 pointer-events-none ${isHovered ? "opacity-100 scale-110" : "opacity-20"}`} />

            <div className="relative z-10">
              <div className="font-quixley text-[25px] text-[var(--muted)] mb-4 tracking-[4px] uppercase group-hover:text-[var(--accent)] transition-colors">
                {exp.role}
              </div>
              
              <p className="font-quixley text-sm text-[var(--muted)] mb-6 leading-relaxed tracking-widest group-hover:text-[var(--foreground)] transition-colors">
                &quot;{exp.description}&quot;
              </p>

              <ul className="space-y-4 mb-8">
                {exp.achievements.map((ach, i) => (
                  <li key={i} className="flex gap-7 text-[16px] font-quixley text-[var(--muted)] leading-relaxed tracking-wider">
                    <span className="text-[var(--accent)] text-[16px] mt-1 opacity-50 font-bold">0{i+1}</span>
                    <span className="group-hover:text-[var(--foreground)] transition-colors font-medium">{ach}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-4 mt-8 pt-8 border-t border-[var(--border)]">
                <div className="flex flex-wrap gap-2">
                  {exp.stack.map(s => (
                    <span key={s} className="font-quixley text-[12px] uppercase tracking-widest px-3 py-1 bg-[var(--foreground)]/5 rounded-full border border-[var(--border)] text-[var(--muted)] font-bold group-hover:text-[var(--foreground)] transition-colors">
                      {s}
                    </span>
                  ))}
                </div>

                {exp.certificateUrl && (
                  <a 
                    href={exp.certificateUrl}
                    target={exp.company === "Allstate India" ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    onClick={onCertificateClick}
                    className="font-quixley text-[12px] uppercase tracking-[3px] px-6 py-2 bg-[var(--accent)]/10 text-[var(--accent)] rounded-full border border-[var(--accent)]/20 hover:bg-[var(--accent)] hover:text-white transition-all duration-500 shadow-[0_0_15px_rgba(232,66,26,0.1)] hover:shadow-[0_0_25px_rgba(232,66,26,0.3)] font-bold"
                  >
                    Certificate
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function EducationItem({ edu, index }: { edu: Education; index: number }) {
  const isEven = index % 2 === 0;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div 
      className={`relative flex flex-col md:flex-row items-center gap-12 ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Timeline Node */}
      <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center z-20">
        <motion.div 
          className="w-4 h-4 rounded-full bg-[var(--background)] border-2 border-[var(--accent)] relative"
          animate={{ 
            scale: isHovered ? 1.5 : 1,
            backgroundColor: isHovered ? "var(--accent)" : "var(--background)"
          }}
        >
          {isHovered && (
            <motion.div 
              layoutId="node-glow-edu"
              className="absolute inset-0 rounded-full bg-[var(--accent)] blur-md opacity-50"
            />
          )}
        </motion.div>
      </div>

      {/* Date / Location Info (Side) */}
      <div className={`w-full md:w-1/2 pl-10 md:pl-0 ${isEven ? "md:text-right md:pr-16" : "md:text-left md:pl-16"}`}>
        <div className="font-quixley text-[15px] text-[var(--accent)] tracking-[4px] mb-2 uppercase">
          {edu.period} {"//"} {edu.location}
        </div>
        <h3 className="font-siegfried text-2xl md:text-6xl text-[var(--foreground)] tracking-wide">
          {edu.institution}
        </h3>
      </div>

      {/* Details Card (Other Side) */}
      <div className={`w-full md:w-1/2 pl-10 md:pl-0 ${isEven ? "md:pl-16" : "md:pr-16"}`}>
        <div className="relative group">
          {/* External Background Tint - Substantial persistent backlight */}
          <div className={`absolute -inset-4 bg-[var(--accent)]/[0.06] blur-3xl rounded-full -z-10 transition-all duration-700 ${isHovered ? "bg-[var(--accent)]/[0.15] scale-110" : ""}`} />

          <div className="bg-gradient-to-br from-[var(--card-bg)] to-[var(--accent)]/[0.08] border border-[var(--border)] rounded-2xl p-8 hover:border-[var(--accent)]/30 transition-all duration-500 backdrop-blur-sm relative overflow-hidden">
            {/* Inner Glow Effect */}
            <div className={`absolute -top-24 -right-24 w-64 h-64 bg-[var(--accent)]/15 blur-[80px] rounded-full transition-all duration-700 pointer-events-none ${isHovered ? "opacity-100 scale-125" : "opacity-40"}`} />
            <div className={`absolute -bottom-24 -left-24 w-64 h-64 bg-[var(--accent)]/8 blur-[80px] rounded-full transition-all duration-700 pointer-events-none ${isHovered ? "opacity-100 scale-110" : "opacity-20"}`} />

            <div className="relative z-10">
              <div className="font-quixley text-[25px] text-[var(--muted)] mb-4 tracking-[4px] uppercase group-hover:text-[var(--accent)] transition-colors">
                {edu.degree}
              </div>
              
              {edu.grade && (
                <p className="font-quixley text-[20px] text-[var(--muted)] mb-6 tracking-[3px] group-hover:text-[var(--foreground)] transition-colors font-medium">
                  {edu.grade}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 mt-8 pt-8 border-t border-[var(--border)]">
                <div className="flex flex-wrap gap-2">
                  {edu.skills && edu.skills.length > 0 && edu.skills.map(s => (
                    <span key={s} className="font-quixley text-[12px] uppercase tracking-widest px-3 py-1 bg-[var(--foreground)]/5 rounded-full border border-[var(--border)] text-[var(--muted)] font-bold group-hover:text-[var(--foreground)] transition-colors">
                      {s}
                    </span>
                  ))}
                </div>

                {edu.certificateUrl && (
                  <a 
                    href={edu.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-quixley text-[12px] uppercase tracking-[3px] px-6 py-2 bg-[var(--accent)]/10 text-[var(--accent)] rounded-full border border-[var(--accent)]/20 hover:bg-[var(--accent)] hover:text-white transition-all duration-500 shadow-[0_0_15px_rgba(232,66,26,0.1)] hover:shadow-[0_0_25px_rgba(232,66,26,0.3)] font-bold"
                  >
                    Certificate
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}


