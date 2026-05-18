"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const skillGroups = [
  {
    category: "AI & Machine Learning",
    description: "Architecting intelligence and neural patterns.",
    skills: [
      { name: "Deep Learning (CNN)", level: 78 },
      { name: "TensorFlow / Keras", level: 70 },
      { name: "OpenCV / MediaPipe", level: 70 },
      { name: "Generative AI (OpenAI)", level: 75 },
      // { name: "Statistical Pattern Recognition", level: 85 },
      { name: "Neural Architectures", level: 80 }
    ],
    accent: "var(--accent)"
  },
  {
    category: "Core Technologies",
    description: "Building robust and interactive digital foundations.",
    skills: [
      { name: "Java / Spring Boot", level: 75 },
      { name: "Python / Flask", level: 80 },
      { name: "React.js / Next.js", level: 65 },
      // { name: "Unity 3D / C#", level: 50 },
      { name: "C (Programming Language)", level: 85 },
      { name: "HTML5 / CSS3 / Tailwind", level: 95 }
    ],
    accent: "#378ADD"
  },
  {
    category: "Tools & Ecosystem",
    description: "Seamless automation and modern development workflows.",
    skills: [
      { name: "Jenkins / CI/CD", level: 80 },
      { name: "Git / GitHub", level: 90 },
      { name: "Firebase", level: 75 },
      { name: "Google Colab", level: 85 },
      { name: "Agile (MURAL / Jira)", level: 85 },
      { name: "Vivox / Photon (Networking)", level: 70 }
    ],
    accent: "#1D9E75"
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-8 md:px-16 bg-[var(--background)] border-t border-[var(--border)] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex items-center gap-6 font-quixley text-[10px] text-[var(--accent)] tracking-[5px] uppercase mb-10">
          04 - Technical Arsenal
          <span className="flex-1 max-w-[200px] h-px bg-[var(--border)]" />
        </div>

        <h2 className="font-siegfried text-4xl md:text-7xl tracking-wide mb-24 text-center uppercase">
          SKILL<span className="text-[var(--accent)]">SET</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillGroups.map((group, groupIdx) => (
            <SkillCard key={groupIdx} group={group} index={groupIdx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({ group, index }: { group: typeof skillGroups[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group h-full"
    >
      {/* Background Glow */}
      <div 
        className="absolute -inset-2 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl rounded-[2rem] -z-10" 
        style={{ backgroundColor: `${group.accent}15` }}
      />

      <div className="h-full bg-[var(--card-bg)] border border-[var(--border)] p-8 rounded-3xl backdrop-blur-sm relative overflow-hidden group-hover:border-[var(--accent)]/30 transition-colors duration-500 flex flex-col">
        {/* Inner Corner Glows */}
        <div 
          className="absolute -top-24 -right-24 w-64 h-64 blur-[80px] rounded-full transition-all duration-700 pointer-events-none opacity-20 group-hover:opacity-40" 
          style={{ backgroundColor: group.accent }}
        />

        <div className="relative z-10 flex-1">
          <div className="mb-8">
             <div 
               className="font-quixley text-[12px] tracking-[4px] uppercase mb-2"
               style={{ color: group.accent }}
             >
                {group.category}
             </div>
             <p className="font-['AtlasGrotesk'] text-lg text-[var(--muted)] leading-relaxed italic">
               &quot;{group.description}&quot;
             </p>
          </div>

          <div className="space-y-6">
            {group.skills.map((skill, sIdx) => (
              <div key={sIdx} className="space-y-2">
                <div className="flex justify-between items-end">
                   <span className="font-quixley text-[14px] uppercase tracking-[2px] text-[var(--foreground)]">
                     {skill.name}
                   </span>
                   <span 
                     className="font-quixley text-[10px] tracking-[2px]"
                     style={{ color: group.accent }}
                   >
                     {skill.level}%
                   </span>
                </div>
                <div className="h-[2px] w-full bg-[var(--foreground)]/5 rounded-full overflow-hidden">
                   <motion.div
                     initial={{ width: 0 }}
                     whileInView={{ width: `${skill.level}%` }}
                     viewport={{ once: true }}
                     transition={{ duration: 1.5, delay: 0.5 + (sIdx * 0.1) }}
                     className="h-full rounded-full relative"
                     style={{ backgroundColor: group.accent }}
                   >
                     <div className="absolute inset-0 bg-white/20 animate-pulse" />
                   </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative corner number */}
        <div className="absolute bottom-4 right-8 font-quixley text-6xl text-[var(--foreground)]/5 group-hover:text-[var(--accent)]/10 transition-colors duration-500 select-none">
          0{index + 1}
        </div>
      </div>
    </motion.div>
  );
}
