"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";

type TechCategory = "frontend" | "backend" | "devops" | "language" | "database";

interface Tech {
  name: string;
  icon: string;
  category: TechCategory;
}

interface OrbitalProps {
  technologies: Tech[];
}

const categoryPositions: Record<string, { top: string; left: string }> = {
  language: { top: "50%", left: "10%" },
  frontend: { top: "20%", left: "30%" },
  backend: { top: "20%", left: "70%" },
  database: { top: "50%", left: "90%" },
  devops: { top: "85%", left: "50%" },
};

const categoryLabels: Record<string, string> = {
  frontend: "Front-end",
  backend: "Back-end & APIs",
  devops: "DevOps & Tools",
  language: "Languages",
  database: "Databases",
};

export default function Orbital({ technologies }: OrbitalProps) {
  const [filter, setFilter] = useState("all");
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Detectar mobile e garantir montagem no cliente para evitar erros de hidratação
  useEffect(() => {
    setIsMounted(true);
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const responsivePositions = useMemo(() => {
    if (!isMobile) return categoryPositions;
    return {
      language: { top: "30%", left: "15%" },
      frontend: { top: "15%", left: "50%" },
      backend: { top: "30%", left: "85%" },
      database: { top: "70%", left: "85%" },
      devops: { top: "85%", left: "50%" },
    };
  }, [isMobile]);

  const filteredTech = useMemo(() => {
    if (filter === "all") return technologies;
    if (filter === "devops") {
      return technologies.filter(
        (t) => t.category === "devops" || t.category === "database"
      );
    }
    return technologies.filter((t) => t.category === filter);
  }, [filter, technologies]);

  const categoriesInView = useMemo(() => {
    if (filter === "all")
      return ["language", "frontend", "backend", "database", "devops"];
    if (filter === "devops") return ["devops", "database"];
    return [filter];
  }, [filter]);

  // Se não estiver montado, renderiza apenas um container vazio/placeholder para evitar Hydration Mismatch
  if (!isMounted) {
    return (
      <div className="w-full text-center py-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Minha Stack</h2>
        <div className="w-full h-[500px] md:h-[650px] flex items-center justify-center">
           <div className="w-32 h-32 rounded-full border-2 border-cyan-500/20 animate-pulse" />
        </div>
      </div>
    );
  }

  const generatePositions = (
    index: number,
    total: number
  ): React.CSSProperties => {
    const startAngle = -Math.PI * 1.2; 
    const endAngle = Math.PI * 0.2;   
    const angleRange = endAngle - startAngle;
    
    const angle = total === 1 
      ? -Math.PI / 2 
      : startAngle + (index / (total - 1)) * angleRange;
    
    // Ajustar raios para mobile
    const baseRadiusX = isMobile ? 75 : 135;
    const baseRadiusY = isMobile ? 55 : 95;
    const stagger = isMobile ? 10 : 20;

    const radiusX = baseRadiusX + (index % 2) * stagger; 
    const radiusY = baseRadiusY + (index % 2) * (stagger * 0.75);
    
    const x = Math.cos(angle) * radiusX;
    const y = Math.sin(angle) * radiusY;

    return {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${isMobile ? 0.8 : 1})`,
    };
  };

  return (
    <div className="w-full text-center py-16">
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
        Minha Stack
      </h2>
      <p className="text-lg text-gray-300 mb-12 max-w-2xl mx-auto">
        Um ecossistema dinâmico de tecnologias que domino, orbitando em torno
        de um núcleo de código limpo e performance.
      </p>

      <div className="relative w-full h-[500px] md:h-[650px] mx-auto mb-12 flex items-center justify-center">
        {/* Core DEV */}
        <div className="absolute z-20 flex flex-col items-center">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-cyan-500 bg-cyan-500/10 flex items-center justify-center">
            <span className="text-cyan-400 text-3xl md:text-4xl font-bold">
              DEV
            </span>
          </div>
          <span className="text-cyan-400 text-xs font-bold tracking-widest mt-2">
            THE CORE
          </span>
        </div>

        {/* Lines to categories - SVG for precision */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(6, 182, 212, 0.05)" />
              <stop offset="50%" stopColor="rgba(6, 182, 212, 0.2)" />
              <stop offset="100%" stopColor="rgba(6, 182, 212, 0.4)" />
            </linearGradient>
          </defs>
          {categoriesInView.map((cat) => {
            const pos = responsivePositions[cat as keyof typeof responsivePositions];
            if (!pos) return null;
            return (
              <g key={`line-group-${cat}`}>
                <line
                  x1="50%"
                  y1="50%"
                  x2={pos.left}
                  y2={pos.top}
                  stroke="url(#lineGradient)"
                  strokeWidth={isMobile ? "1" : "1.5"}
                  className="transition-all duration-500"
                />
                {/* Connection point dot */}
                <circle
                  cx={pos.left}
                  cy={pos.top}
                  r={isMobile ? "2" : "3"}
                  className="fill-cyan-500/40"
                />
              </g>
            );
          })}
        </svg>

        {/* Categories and Technologies */}
        {Object.entries(responsivePositions).map(([category, pos]) => {
          const techForCategory = filteredTech.filter(
            (t) => t.category === category
          );
          const isVisible = categoriesInView.includes(category);

          return (
            <div
              key={category}
              className="absolute transition-all duration-700 group"
              style={{
                top: pos.top,
                left: pos.left,
                transform: `translate(-50%, -50%) scale(${isVisible ? 1 : 0})`,
                opacity: isVisible ? 1 : 0,
              }}
            >
              <div className="relative w-40 h-40">
                {/* Category Label - Centered and Integrated */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                  <div className={`px-2 md:px-4 py-1 md:py-1.5 rounded-full border-2 border-cyan-500/30 bg-slate-900/90 backdrop-blur-md shadow-[0_0_20px_rgba(6,182,212,0.15)] group-hover:border-cyan-400 transition-all duration-300 ${isMobile ? 'scale-90' : ''}`}>
                    <span className="text-cyan-400 text-[8px] md:text-xs font-black tracking-[0.1em] md:tracking-[0.2em] whitespace-nowrap uppercase">
                      {categoryLabels[category]}
                    </span>
                  </div>
                </div>

                {/* Tech Icons */}
                {techForCategory.map((tech, index) => (
                  <div
                    key={tech.name}
                    className="absolute w-12 h-12 md:w-14 md:h-14 rounded-full border border-cyan-500/30 bg-slate-800/40 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:border-cyan-400 group-hover:bg-slate-700/60"
                    style={generatePositions(index, techForCategory.length)}
                    title={tech.name}
                  >
                    <img
                      src={tech.icon}
                      alt={tech.name}
                      className="w-6 h-6 md:w-7 md:h-7"
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${
            filter === "all"
              ? "bg-cyan-500 text-slate-900"
              : "bg-slate-800 text-gray-300 hover:bg-slate-700"
          }`}
        >
          All Tools
        </button>
        <button
          onClick={() => setFilter("language")}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${
            filter === "language"
              ? "bg-cyan-500 text-slate-900"
              : "bg-slate-800 text-gray-300 hover:bg-slate-700"
          }`}
        >
          Languages
        </button>
        <button
          onClick={() => setFilter("frontend")}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${
            filter === "frontend"
              ? "bg-cyan-500 text-slate-900"
              : "bg-slate-800 text-gray-300 hover:bg-slate-700"
          }`}
        >
          Front-end
        </button>
        <button
          onClick={() => setFilter("backend")}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${
            filter === "backend"
              ? "bg-cyan-500 text-slate-900"
              : "bg-slate-800 text-gray-300 hover:bg-slate-700"
          }`}
        >
          Back-end
        </button>
        <button
          onClick={() => setFilter("devops")}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${
            filter === "devops"
              ? "bg-cyan-500 text-slate-900"
              : "bg-slate-800 text-gray-300 hover:bg-slate-700"
          }`}
        >
          DevOps & Data
        </button>
      </div>
    </div>
  );
}
