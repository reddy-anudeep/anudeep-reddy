"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { num: "15+", label: "ML Projects" },
  { num: "3+", label: "Years Exp." },
  { num: "8+", label: "Technologies" },
  { num: "∞", label: "Curiosity" },
];

const cards = [
  {
    id: "HIDDEN_LAYER_01",
    title: "Machine Learning",
    desc: "Designing and training models that learn from data — classification, regression, clustering, and beyond.",
  },
  {
    id: "HIDDEN_LAYER_02",
    title: "Deep Learning & LLMs",
    desc: "Transformers, fine-tuning, RAG pipelines, and building AI applications powered by large language models.",
  },
  {
    id: "HIDDEN_LAYER_03",
    title: "MLOps & Deployment",
    desc: "Taking models from notebooks to production — CI/CD for ML, monitoring, Docker, and cloud infrastructure.",
  },
];

const interests = [
  { name: "Astrophotography", icon: "🔭" },
  { name: "Indie Coffee", icon: "☕" },
  { name: "Ambient Vinyl", icon: "🔊" },
  { name: "Sci-Fi Lit", icon: "📚" },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="flex items-center gap-6 font-space text-[10px] text-[var(--accent)] tracking-[5px] uppercase mb-12"
    >
      {children}
      <span className="flex-1 max-w-[200px] h-px bg-white/5" />
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      className="px-8 md:px-16 py-32 border-t border-white/5"
      ref={ref}
    >
      <SectionLabel>00 — About</SectionLabel>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        {/* Left */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.7 }}
            className="font-siegfried leading-tight tracking-wide mb-8"
            style={{ fontSize: "clamp(2.5rem,5vw,5rem)" }}
          >
            I turn <span className="text-[var(--accent)]">data</span>
            <br />
            into intelligent
            <br />
            decisions.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-[var(--muted)] text-base leading-relaxed mb-6 font-quixley tracking-wider"
          >
            I&apos;m an AI/ML Engineer passionate about <span className="text-[var(--foreground)]">architecting end-to-end machine learning systems</span> — from exploratory research to production deployment. 
            I thrive at the crossroads of experimentation and engineering.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-[var(--muted)] text-base leading-relaxed mb-10 font-quixley tracking-wider"
          >
            My work spans neural networks, NLP, computer vision, and MLOps —
            always with a focus on systems that actually ship and scale.
          </motion.p>

          <div className="grid grid-cols-2 gap-4 mb-16">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                className="p-5 border border-white/5 rounded-sm"
              >
                <div className="font-quixley font-bold text-5xl text-[var(--accent)] leading-none tracking-tighter">
                  {s.num}
                </div>
                <div className="font-quixley text-[10px] font-medium text-[var(--muted)] tracking-[4px] uppercase mt-2">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Latent Interests */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <div className="font-quixley text-[10px] font-bold text-[var(--accent)] tracking-[4px] uppercase mb-6 opacity-60">
              LATENT_INTERESTS
            </div>
            <div className="flex flex-wrap gap-3">
              {interests.map((it) => (
                <div 
                  key={it.name}
                  className="flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full font-quixley text-[11px] text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-300"
                >
                  <span>{it.icon}</span>
                  <span className="uppercase tracking-[3px]">{it.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right */}
        <div className="flex flex-col gap-4">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.12 }}
              data-hover
              className="group bg-[var(--card-bg)] border border-white/5 rounded-2xl p-8 transition-all duration-300 hover:border-[var(--accent)]/30 hover:-translate-y-1 relative overflow-hidden backdrop-blur-sm"
            >
              <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[var(--accent)] scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom" />
              <div className="font-quixley text-[10px] font-bold text-[var(--accent)] mb-6 tracking-[4px] opacity-60 group-hover:opacity-100 transition-opacity uppercase">{c.id}</div>
              <div className="font-siegfried text-[var(--foreground)] mb-4 tracking-wide text-2xl">{c.title}</div>
              <div className="text-sm text-[var(--muted)] leading-relaxed font-quixley tracking-wider">{c.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
