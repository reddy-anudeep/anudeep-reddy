"use client";
import { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, MotionValue } from "framer-motion";
import { projects } from "../data/projects";
import type { Project } from "../data/projects";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section 
      id="projects" 
      ref={containerRef} 
      className="relative h-[500vh] bg-[var(--background)] border-t border-[var(--border)]"
    >
      <div className="sticky top-0 h-screen w-full flex overflow-hidden">
        
        {/* Left Side: 3D Stacked Cards */}
        <div className="w-full lg:w-1/2 h-full relative flex items-center justify-center p-6 lg:pl-24 perspective-2000">
          <div className="relative w-full max-w-[320px] h-[480px] preserve-3d">
            {projects.map((project, index) => {
              return (
                <ProjectCard 
                  key={project.id} 
                  project={project} 
                  index={index} 
                  total={projects.length}
                  scrollYProgress={scrollYProgress}
                  onClick={() => setActive(project)}
                />
              );
            })}
          </div>
        </div>

        {/* Right Side: Information (Visible on larger screens) */}
        <div className="hidden lg:flex w-1/2 h-full relative border-l border-[var(--border)] bg-[var(--card-bg)]/20 backdrop-blur-sm">
           <div className="absolute inset-0 overflow-hidden">
              {projects.map((project, index) => (
                <ProjectInfo 
                  key={project.id} 
                  project={project} 
                  index={index} 
                  total={projects.length}
                  scrollYProgress={scrollYProgress}
                />
              ))}
           </div>
           
           {/* Section Label */}
           <div className="absolute top-12 left-12 z-20">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="flex items-center gap-6 font-quixley text-[20px] text-[var(--accent)] tracking-[5px] uppercase"
              >
                02 - Projects
                <span className="w-12 h-px bg-[var(--accent)]/30" />
              </motion.div>
           </div>
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}

function ProjectCard({ project, index, total, scrollYProgress, onClick }: { 
  project: Project, 
  index: number, 
  total: number, 
  scrollYProgress: MotionValue<number>,
  onClick: () => void 
}) {
  const smoothProgress = useSpring(scrollYProgress, { 
    stiffness: 100, 
    damping: 30, 
    restDelta: 0.001 
  });

  const totalSafe = Math.max(1, total);
  const step = 1 / totalSafe;
  const start = index * step;
  const end = (index + 1) * step;

  // Exit: Moves down
  const y = useTransform(
    smoothProgress,
    [start, end, end + step],
    [0, 0, 1000]
  );

  // Stack Tilt - Tilted to the left and shifted to be visible
  const rotateZ = useTransform(
    smoothProgress,
    [start - step, start, end],
    [-15, 0, 0]
  );

  const rotateX = useTransform(
    smoothProgress,
    [start - step, start, end],
    [15, 0, 0]
  );

  const x = useTransform(
    smoothProgress,
    [start - step, start, end],
    [-60, 0, 0]
  );

  const scale = useTransform(
    smoothProgress,
    [start - step, start, end],
    [0.85, 1, 1]
  );

  const z = useTransform(
    smoothProgress,
    [start - step, start, end],
    [-400, 0, 0]
  );

  // Orangish shadow transition
  const boxShadow = useTransform(
    smoothProgress,
    [start - step/2, start, end - step/2, end],
    [
      "0 0px 0px rgba(255, 122, 0, 0)",
      "0 20px 50px rgba(255, 122, 0, 0.4)",
      "0 20px 50px rgba(255, 122, 0, 0.4)",
      "0 0px 0px rgba(255, 122, 0, 0)"
    ]
  );

  // Lightened effect (Opacity & Filter)
  const opacity = useTransform(
    smoothProgress,
    [start - step, start, end, end + step/2],
    [0.5, 1, 1, 0]
  );

  const filter = useTransform(
    smoothProgress,
    [end, end + step/2],
    ["brightness(1) blur(0px)", "brightness(2) blur(10px)"]
  );

  const zIndex = useTransform(
    smoothProgress,
    [start - step, start, end, end + step],
    [index, total + 10, total + 10, index]
  );

  return (
    <motion.div
      style={{ 
        y, 
        x,
        rotateZ, 
        rotateX,
        scale, 
        opacity, 
        zIndex,
        z,
        filter,
        boxShadow,
        transformStyle: "preserve-3d"
      }}
      onClick={onClick}
      className="absolute inset-0 cursor-pointer"
    >
      <div className="w-full h-full rounded-[24px] bg-[var(--card-bg)] border border-[var(--border)] overflow-hidden group flex flex-col relative shadow-[0_0_30px_rgba(232,66,26,0.15)] group-hover:shadow-[0_0_50px_rgba(232,66,26,0.3)] transition-shadow duration-500">
        {/* Full Image Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
          />
          {/* Orangish Glow Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--accent)]/40 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-700" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 flex flex-col h-full p-6 justify-between">
          <div className="flex justify-between items-center">
            <div className="w-8 h-8 rounded-lg bg-[var(--foreground)]/10 backdrop-blur-md flex items-center justify-center text-lg border border-[var(--border)]">
              {project.emoji}
            </div>
            <div className="w-8 h-8 rounded-full bg-[var(--foreground)]/10 backdrop-blur-md flex items-center justify-center border border-[var(--border)] group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] transition-all duration-500">
              <span className="text-[var(--foreground)]/60 group-hover:text-white transition-colors text-sm">↗</span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <h3 className="font-quixley text-2xl font-bold text-[var(--foreground)] uppercase leading-tight tracking-tight drop-shadow-lg">
              {project.title}
            </h3>
            <p className="font-['AtlasGrotesk'] text-[13px] font-medium text-[var(--foreground)]/90 leading-tight drop-shadow-md">
              {project.tagline}
            </p>
            
            <div className="mt-3 flex gap-2">
               <div className="px-3 py-1 rounded-full bg-[var(--foreground)]/15 border border-[var(--border)] backdrop-blur-md">
                  <span className="font-['AtlasGrotesk'] text-[8px] font-bold text-[var(--foreground)] italic tracking-widest uppercase flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                    {project.type}
                  </span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectInfo({ project, index, total, scrollYProgress }: {
  project: Project,
  index: number,
  total: number, 
  scrollYProgress: MotionValue<number>
}) {
  const smoothProgress = useSpring(scrollYProgress, { 
    stiffness: 100, 
    damping: 30, 
    restDelta: 0.001 
  });
  
  const totalSafe = Math.max(1, total);
  const step = 1 / totalSafe;
  const start = index * step;
  const end = (index + 1) * step;

  const opacity = useTransform(
    smoothProgress,
    [start - step/4, start, end, end + step/4],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    smoothProgress,
    [start - step/4, start, end, end + step/4],
    [20, 0, 0, -20]
  );

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-0 flex flex-col justify-center p-20"
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
        <span className="font-quixley text-[15px] font-bold text-[var(--accent)] tracking-[4px] uppercase">
          {project.num} {"//"} {project.type}
        </span>
      </div>

      <h2 className="font-quixley text-6xl lg:text-8xl font-bold text-[var(--foreground)] uppercase leading-[0.85] tracking-tighter mb-10">
        {project.title.split(' ').map((word, i) => (
          <span key={i} className="block">{word}</span>
        ))}
      </h2>

      <p className="font-['AtlasGrotesk'] text-[17px] font-medium text-[var(--muted)] leading-snug italic mb-12 max-w-xl">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-3 mb-12">
        {project.tags.map((tag) => (
          <span 
            key={tag}
            className="px-5 py-2 rounded-full border border-[var(--border)] bg-[var(--card-bg)]/50 font-quixley text-[13px] font-bold text-[var(--muted)] tracking-[2px] uppercase hover:text-[var(--foreground)] hover:border-[var(--accent)]/50 transition-colors"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-8 pt-12 border-t border-[var(--border)]">
        {project.stats.map((stat, i) => (
          <div key={i}>
            <div className="font-quixley text-4xl font-bold text-[var(--foreground)] mb-1 uppercase tracking-tight">{stat.value}</div>
            <div className="font-quixley text-[13px] font-bold text-[var(--muted)] tracking-[3px] uppercase">{stat.label}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
