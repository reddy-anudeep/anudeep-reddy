"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const groups = [
  {
    title: "INPUT STAGE",
    subtitle: "Raw Data Entry",
    code: "input_shape=(64,64,3)",
    description: "Accepts 64x64 pixel images with 3 color channels (RGB). This is the high-dimensional entry point for visual information.",
    type: "input",
    details: "64x64px | 12,288 inputs"
  },
  {
    title: "FEATURE EXTRACTION",
    subtitle: "Conv2D + MaxPooling",
    code: "Sequential([Conv2D, MaxPool, Conv2D, MaxPool])",
    description: "Multiple stages of scanning and downsampling. Filters extract spatial hierarchies of features, from simple edges to complex shapes.",
    type: "extraction",
    details: "32 Filters → 16 Filters | ReLU"
  },
  {
    title: "VECTORIZATION",
    subtitle: "Flattening Layer",
    code: "Flatten()",
    description: "The 2D spatial feature maps are unrolled into a single 1D feature vector, preparing spatial data for logical reasoning.",
    type: "flatten",
    details: "Spatial → Linear"
  },
  {
    title: "NEURAL REFINEMENT",
    subtitle: "Dense Layer Stack",
    code: "Dense(64) → (32) → (16) → (8) → (4) → (2)",
    description: "A deep bottleneck architecture that progressively compresses information, refining global patterns into a binary decision space.",
    type: "dense_stack",
    details: "6 Layers | 126 Neurons"
  },
  {
    title: "CLASSIFICATION",
    subtitle: "Sigmoid Output",
    code: "Dense(1, activation='sigmoid')",
    description: "The final layer produces a normalized probability score, representing the model's confidence in its final prediction.",
    type: "output",
    details: "Range: [0, 1] | Binary"
  }
];

export default function CNNModelShowcase() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Reduced the scroll multiplier for a snappier feel
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const completion = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section ref={targetRef} className="relative h-[350vh] bg-[var(--background)]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        {/* Progress Bar */}
        <div className="absolute bottom-12 left-24 right-24 h-[1px] bg-white/5 z-20">
          <motion.div 
            style={{ scaleX: scrollYProgress }}
            className="absolute inset-0 bg-[var(--accent)] origin-left"
          />
          <div className="absolute -top-6 left-0 font-quixley text-[12px] text-[var(--muted)] tracking-[4px] uppercase">
            Layer Progress
          </div>
          <motion.div className="absolute -top-6 right-0 font-quixley text-[12px] text-[var(--accent)] tracking-[4px] uppercase">
            <motion.span>{useTransform(completion, (latest) => Math.round(latest))}</motion.span>% COMPLETE
          </motion.div>
        </div>

        <motion.div style={{ x }} className="flex gap-24 px-24">
          {/* Section Intro */}
          <div className="flex flex-col justify-center min-w-[700px]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-6 font-quixley text-[15px] text-[var(--accent)] tracking-[5px] uppercase mb-12"
            >
              01 - CNN MOdal // DRDL - DRDO Research
              <span className="flex-1 max-w-[200px] h-px bg-[var(--border)]" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-quixley text-6xl text-[var(--foreground)] mb-10 uppercase leading-[0.95] tracking-tight font-bold">
                BUILDING THE <span className="text-[var(--accent)]">NEXT GENERATION</span> OF INTELLIGENT SYSTEMS THROUGH DEEP LEARNING, COMPUTER VISION, AND NEURAL EXPLORATION.
              </h2>
              {/* <p className="font-['AtlasGrotesk'] text-2xl text-[var(--muted)] max-w-lg leading-relaxed tracking-wide italic">
                Scroll to explore the optimized stages of our CNN. 
                Witness the logical flow from raw data to intelligence.
              </p> */}
              <div className="mt-12 flex items-center gap-4">
                <div className="w-12 h-px bg-[var(--accent)]" />
                <span className="font-['AtlasGrotesk'] text- tracking-[4px] text-[10px] text-[var(--accent)] uppercase">Swipe Left to Decode</span>
              </div>
            </motion.div>
          </div>

          {/* Grouped Stages */}
          {groups.map((group, index) => (
            <div key={index} className="flex items-center">
              <div className="flex flex-col gap-8 min-w-[450px]">
                {/* Visual Representation */}
                <div className="relative h-64 flex items-center justify-center">
                  <LayerVisual type={group.type} />
                </div>

                {/* Info Card */}
                <div className="bg-[var(--card-bg)] p-8 rounded-2xl border border-[var(--border)] backdrop-blur-sm relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent)]/5 blur-3xl -mr-16 -mt-16 rounded-full" />
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex flex-col">
                      <span className="font-quixley text-[15px] text-[var(--accent)] tracking-[3px] uppercase mb-1">
                        STAGE 0{index + 1} {"//"} {group.subtitle}
                      </span>
                      <h3 className="font-quixley font-bold text-3xl text-[var(--foreground)]">
                        {group.title}
                      </h3>
                    </div>
                  </div>
                  
                  <code className="block font-quixley text-[16px] text-[var(--accent)]/70 mb-4 bg-black/30 p-3 rounded border border-white/5">
                    {group.code}
                  </code>
                  
                  <p className="font-['AtlasGrotesk'] text-lg text-[var(--muted)] leading-relaxed mb-6 italic opacity-80 group-hover:opacity-100 transition-opacity">
                    {group.description}
                  </p>

                  <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between">
                     <span className="font-['AtlasGrotesk'] text-[10px] text-[var(--muted)] tracking-[2px] uppercase">
                       {group.details}
                     </span>
                     <div className="flex gap-1">
                        {Array.from({ length: 3 }).map((_, i) => (
                          <div key={i} className="w-1 h-1 rounded-full bg-[var(--accent)]/40" />
                        ))}
                     </div>
                  </div>
                </div>
              </div>

              {/* Connecting Flow */}
              {index < groups.length - 1 && (
                <div className="w-24 flex flex-col items-center gap-2 px-8">
                  <div className="h-px w-full bg-gradient-to-r from-[var(--accent)]/50 to-transparent" />
                  <span className="text-[var(--accent)]/20 font-quixley text-[10px] tracking-widest uppercase">Flow</span>
                </div>
              )}
            </div>
          ))}

          {/* Inference Result */}
          <div className="flex flex-col justify-center min-w-[450px] pr-24">
            <motion.div 
              animate={{ 
                scale: [1, 1.05, 1],
                boxShadow: ["0 0 20px rgba(232, 66, 26, 0)", "0 0 40px rgba(232, 66, 26, 0.2)", "0 0 20px rgba(232, 66, 26, 0)"]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="h-64 flex items-center justify-center"
            >
               <div className="w-32 h-32 rounded-3xl border border-[var(--accent)]/30 flex items-center justify-center rotate-45 relative">
                 <div className="w-20 h-20 rounded-2xl bg-[var(--accent)]/10 flex items-center justify-center border border-[var(--accent)]/20">
                    <div className="w-4 h-4 rounded-full bg-[var(--accent)] -rotate-45 shadow-[0_0_15px_var(--accent)]" />
                 </div>
                 {/* Decorative scanning line */}
                 <motion.div 
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute left-0 right-0 h-px bg-[var(--accent)]/50 z-10"
                 />
               </div>
            </motion.div>
            <div className="text-center">
               <h3 className="font-quixley font-bold text-5xl text-[var(--foreground)] mb-4 tracking-tighter">INFERENCE</h3>
               <p className="font-['AtlasGrotesk'] text-[var(--muted)] tracking-[5px] uppercase text-xs italic">System Operational</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function LayerVisual({ type }: { type: string }) {
  if (type === "input") {
    return (
      <div className="relative w-48 h-48">
        <div className="absolute inset-0 border border-[var(--accent)]/20 grid grid-cols-8 grid-rows-8 opacity-40">
          {Array.from({ length: 64 }).map((_, i) => (
            <div key={i} className="border border-[var(--accent)]/5" />
          ))}
        </div>
        <motion.div 
          animate={{ scale: [1, 1.02, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute inset-4 bg-gradient-to-br from-[var(--accent)]/10 to-transparent border border-[var(--accent)]/20 rounded-sm"
        />
        <div className="absolute -right-4 -bottom-4 font-quixley text-[9px] text-[var(--accent)] tracking-widest">TENSOR: [64,64,3]</div>
      </div>
    );
  }

  if (type === "extraction") {
    return (
      <div className="relative w-56 h-48 flex items-center justify-center">
        {/* Visualizing stack of feature maps */}
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            animate={{ 
              x: i * 20 - 30, 
              y: i * 10 - 15,
              opacity: 1 - i * 0.15,
              rotateX: 45,
              rotateY: -15
            }}
            className="absolute w-32 h-32 bg-[var(--card-bg)] border border-[var(--accent)]/30 rounded-lg shadow-2xl"
          >
            <div className="absolute top-2 left-2 w-6 h-6 border border-[var(--accent)]/20 grid grid-cols-2 grid-rows-2">
               <div className="bg-[var(--accent)]/40" />
            </div>
          </motion.div>
        ))}
        {/* Animated kernel */}
        <motion.div 
          animate={{ x: [-40, 40, 40, -40, -40], y: [-40, -40, 40, 40, -40] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute w-8 h-8 bg-[var(--accent)]/30 border border-[var(--accent)] z-20 rounded-sm"
        />
      </div>
    );
  }

  if (type === "flatten") {
    return (
      <div className="flex flex-col gap-2 items-center rotate-90">
        <div className="flex gap-1">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: 160 }}
              transition={{ delay: i * 0.05, duration: 1 }}
              className="w-1.5 bg-gradient-to-b from-[var(--accent)] to-transparent opacity-40 rounded-full"
            />
          ))}
        </div>
        <div className="font-quixley text-[9px] text-[var(--accent)] -rotate-90 mt-8 tracking-[4px]">UNROLLING</div>
      </div>
    );
  }

  if (type === "dense_stack") {
    return (
      <div className="flex items-center gap-6">
        {[12, 8, 4].map((count, layerIdx) => (
          <div key={layerIdx} className="flex flex-col gap-2">
            {Array.from({ length: count }).map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.8, 0.3],
                  backgroundColor: layerIdx === 2 && i === 1 ? "var(--accent)" : "rgba(232, 66, 26, 0.3)"
                }}
                transition={{ duration: 2, delay: (layerIdx * 0.5) + (i * 0.1), repeat: Infinity }}
                className="w-2.5 h-2.5 rounded-full"
              />
            ))}
          </div>
        ))}
      </div>
    );
  }

  if (type === "output") {
    return (
      <div className="relative w-48 h-48 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="w-40 h-40 border border-dashed border-[var(--accent)]/30 rounded-full flex items-center justify-center"
        >
          <div className="w-36 h-36 border border-white/5 rounded-full flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-20 h-20 bg-[var(--accent)] rounded-full shadow-[0_0_40px_rgba(232, 66, 26, 0.4)]"
            />
          </div>
        </motion.div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-quixley text-2xl text-white font-bold drop-shadow-lg">0.65</div>
      </div>
    );
  }

  return null;
}
