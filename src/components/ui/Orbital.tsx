"use client";

import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { motion, useInView } from "framer-motion";

type TechCategory = "frontend" | "backend" | "devops" | "language" | "database";

interface Tech {
  name: string;
  icon: string;
  category: TechCategory;
}

interface OrbitalProps {
  technologies: Tech[];
}

export default function Orbital({ technologies }: OrbitalProps) {
  const [filter, setFilter] = useState("all");
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const containerRef = useRef(null);
  
  // Detecção mais generosa para evitar que fique invisível no refresh
  const isInView = useInView(containerRef, { margin: "200px 0px 200px 0px", once: false });

  // Detectar mobile e garantir montagem no cliente
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setIsMounted(true);
      setIsMobile(window.innerWidth < 768);
    });
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", checkMobile);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  // Ângulo determinístico para dispersão
  const getScatterAngle = (name: string) => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return (Math.abs(hash) % 360) * (Math.PI / 180);
  };

  const isActive = useCallback((tech: Tech) => {
    if (filter === "all") return true;
    if (filter === "devops") return tech.category === "devops" || tech.category === "database";
    return tech.category === filter;
  }, [filter]);

  const activeTechs = useMemo(() => technologies.filter(isActive), [technologies, isActive]);

  const getPosition = (tech: Tech) => {
    const activeIndex = activeTechs.indexOf(tech);
    if (activeIndex === -1) return { x: 0, y: 0 };

    const total = activeTechs.length;
    const angle = (activeIndex / total) * 2 * Math.PI;
    const baseRadius = isMobile ? 120 : 200;
    const radiusVariation = (activeIndex % 3) * (isMobile ? 25 : 45);
    const radius = baseRadius + radiusVariation;

    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
    };
  };

  return (
    <div className="w-full text-center py-16 overflow-visible" ref={containerRef}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Minha Stack
        </h2>
        <p className="text-lg text-gray-300 mb-12 max-w-2xl mx-auto px-4">
          Um ecossistema dinâmico de tecnologias que domino, orbitando em torno
          de um núcleo de código limpo e performance.
        </p>
      </motion.div>

      <div className="relative w-full h-[600px] md:h-[750px] mx-auto mb-12 flex items-center justify-center">
        {isMounted && (
          <>
            {/* Core DEV with pulse effect */}
            <motion.div 
              className="absolute top-1/2 left-1/2 z-30 flex flex-col items-center"
              initial={{ x: "-50%", y: "-50%", scale: 0.5, opacity: 0 }}
              animate={isInView ? { x: "-50%", y: "-50%", scale: 1, opacity: 1 } : { x: "-50%", y: "-50%", scale: 0.5, opacity: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            >
              <div className="relative">
                <div className="w-28 h-28 md:w-36 md:h-36 rounded-full border-2 border-cyan-500 bg-cyan-500/10 flex items-center justify-center shadow-[0_0_50px_rgba(6,182,212,0.3)]">
                  <span className="text-cyan-400 text-3xl md:text-5xl font-black tracking-tighter">
                    DEV
                  </span>
                </div>
                <motion.div 
                  className="absolute inset-0 rounded-full border-2 border-cyan-500/30"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
              <span className="text-cyan-400 text-[10px] font-black tracking-[0.3em] mt-3 uppercase">
                The Core
              </span>
            </motion.div>

            {/* Orbital Guides - Otimizado para Mobile */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10">
              <motion.circle 
                cx="50%" cy="50%" r="130" fill="none" stroke="currentColor" className="text-cyan-500" strokeWidth="0.5" strokeDasharray="5 5" 
                animate={isMobile ? {} : { rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.circle 
                cx="50%" cy="50%" r="220" fill="none" stroke="currentColor" className="text-cyan-500" strokeWidth="0.5" strokeDasharray="10 10" 
                animate={isMobile ? {} : { rotate: -360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              />
            </svg>

            {/* Technologies - Kinetic System (Otimizado) */}
            {technologies.map((tech) => {
              const active = isActive(tech);
              const scatterAngle = getScatterAngle(tech.name);
              const pos = getPosition(tech);
              const state = (!isInView) ? "outside" : (active ? "active" : "inactive");

              return (
                <motion.div
                  key={tech.name}
                  initial="outside"
                  animate={state}
                  variants={{
                    active: {
                      x: pos.x,
                      y: pos.y,
                      opacity: 1,
                      scale: 1,
                      filter: "blur(0px)",
                      zIndex: 20,
                      transition: { 
                        type: "spring", 
                        stiffness: isMobile ? 80 : 70, 
                        damping: 15, 
                        mass: 0.8,
                        delay: active ? 0 : (Math.abs(getScatterAngle(tech.name)) % 10) * 0.01
                      }
                    },
                    inactive: {
                      x: Math.cos(scatterAngle) * (isMobile ? 320 : 550),
                      y: Math.sin(scatterAngle) * (isMobile ? 320 : 550),
                      opacity: isMobile ? 0.05 : 0.15,
                      scale: 0.5,
                      filter: isMobile ? "none" : "blur(3px)",
                      zIndex: 0,
                      transition: { type: "spring", stiffness: 40, damping: 20 }
                    },
                    outside: {
                      x: Math.cos(scatterAngle) * (isMobile ? 600 : 1200),
                      y: Math.sin(scatterAngle) * (isMobile ? 600 : 1200),
                      opacity: 0,
                      scale: 0,
                      filter: "none",
                      zIndex: 0,
                      transition: { duration: 0.8, ease: "easeOut" }
                    }
                  }}
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 rounded-full border border-cyan-500/20 bg-slate-800/40 flex items-center justify-center group cursor-pointer ${isMobile ? '' : 'backdrop-blur-sm'}`}
                  style={{ willChange: "transform, opacity" }}
                  whileHover={isMobile ? {} : { 
                    scale: 1.3, 
                    borderColor: "rgba(6, 182, 212, 0.8)",
                    backgroundColor: "rgba(30, 41, 59, 0.9)",
                    boxShadow: "0px 0px 30px rgba(6,182,212,0.5)",
                    zIndex: 50
                  }}
                >
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="w-6 h-6 md:w-8 md:h-8 object-contain"
                  />
                  <motion.span 
                    className="absolute -top-12 left-1/2 -translate-x-1/2 bg-cyan-500 text-slate-900 text-[10px] font-black px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-[60]"
                  >
                    {tech.name}
                  </motion.span>
                </motion.div>
              );
            })}
          </>
        )}
      </div>

      {/* Filter Buttons */}
      <motion.div 
        className="flex flex-wrap justify-center gap-3 mt-10 px-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {[
          { label: "All Tools", id: "all" },
          { label: "Languages", id: "language" },
          { label: "Front-end", id: "frontend" },
          { label: "Back-end", id: "backend" },
          { label: "DevOps & Data", id: "devops" },
        ].map((btn) => (
          <button
            key={btn.id}
            onClick={() => setFilter(btn.id)}
            className={`px-6 py-2.5 rounded-full text-xs md:text-sm font-black uppercase tracking-widest transition-all duration-500 border ${
              filter === btn.id
                ? "bg-cyan-500 text-slate-900 border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.4)] scale-105"
                : "bg-slate-900/50 text-gray-400 border-slate-700 hover:border-cyan-500/50 hover:text-cyan-400"
            }`}
          >
            {btn.label}
          </button>
        ))}
      </motion.div>
    </div>
  );
}
