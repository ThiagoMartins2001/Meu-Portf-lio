"use client";

import React, { useMemo } from "react";
import { motion, type Variants } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

type Technology = {
  name: string;
  icon: string;
  category: "language" | "backend" | "frontend" | "database" | "devops";
};

type OrganogramStackProps = {
  technologies: Technology[];
};

const categoryStyles = {
  language: {
    title: "Languages",
    color: "from-blue-500 to-cyan-400",
    badge: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  },
  frontend: {
    title: "Front-end",
    color: "from-pink-500 to-rose-400",
    badge: "bg-pink-500/15 text-pink-300 border-pink-500/30",
  },
  backend: {
    title: "Back-end",
    color: "from-green-500 to-emerald-400",
    badge: "bg-green-500/15 text-green-300 border-green-500/30",
  },
  database: {
    title: "Database",
    color: "from-purple-500 to-violet-400",
    badge: "bg-purple-500/15 text-purple-300 border-purple-500/30",
  },
  devops: {
    title: "DevOps",
    color: "from-orange-500 to-amber-400",
    badge: "bg-orange-500/15 text-orange-300 border-orange-500/30",
  },
} as const;

function TechChip({ tech }: { tech: Technology }) {
  return (
    <span className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs sm:text-sm text-gray-200">
      <img
        src={tech.icon}
        alt=""
        className="h-4 w-4 shrink-0 object-contain"
      />
      <span className="truncate">{tech.name}</span>
    </span>
  );
}

export default function OrganogramStack({ technologies }: OrganogramStackProps) {
  const { dict } = useLanguage();

  const categories = useMemo(() => {
    const cats = {
      language: { ...categoryStyles.language, items: [] as Technology[] },
      frontend: { ...categoryStyles.frontend, items: [] as Technology[] },
      backend: { ...categoryStyles.backend, items: [] as Technology[] },
      database: { ...categoryStyles.database, items: [] as Technology[] },
      devops: { ...categoryStyles.devops, items: [] as Technology[] },
    };

    technologies.forEach((tech) => {
      if (cats[tech.category]) {
        cats[tech.category].items.push(tech);
      }
    });

    return cats;
  }, [technologies]);

  const categoryKeys = Object.keys(categories) as Array<keyof typeof categories>;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 300, damping: 24 },
    },
  };

  const stackTitle = dict.about?.stackTitle || "Minha Stack";

  return (
    <div className="w-full max-w-full">
      {/* Mobile: vertical category layout */}
      <div className="sm:hidden w-full max-w-full rounded-2xl border border-white/10 bg-[#0d0d12]/80 p-4">
        <h3 className="mb-5 text-2xl font-bold text-white">{stackTitle}</h3>
        <div className="flex flex-col gap-5">
          {categoryKeys.map((key) => {
            const cat = categories[key];
            return (
              <div key={key} className="min-w-0">
                <span
                  className={`mb-3 inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${cat.badge}`}
                >
                  {cat.title}
                </span>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((tech) => (
                    <TechChip key={tech.name} tech={tech} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tablet: compact non-overflowing grid */}
      <div className="hidden sm:block lg:hidden w-full max-w-full">
        <h3 className="mb-5 text-center text-3xl font-bold text-white">{stackTitle}</h3>
        <div className="mb-5 flex flex-wrap items-center justify-center gap-2">
          {categoryKeys.map((key) => {
            const cat = categories[key];
            return (
              <span
                key={key}
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${cat.badge}`}
              >
                {cat.title}
              </span>
            );
          })}
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {categoryKeys.map((key) => {
            const cat = categories[key];
            return (
              <div
                key={key}
                className="min-w-0 rounded-2xl border border-white/10 bg-[#111]/80 p-4"
              >
                <span
                  className={`mb-3 inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${cat.badge}`}
                >
                  {cat.title}
                </span>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((tech) => (
                    <TechChip key={tech.name} tech={tech} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop: original organogram */}
      <div className="hidden lg:block w-full py-10 overflow-x-auto pb-20 no-scrollbar">
        <div className="w-full min-w-0 flex flex-col items-center">
          {/* Root Node */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="px-10 py-5 rounded-2xl bg-[#111] border border-white/10 shadow-2xl relative group cursor-default">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-2xl blur-md opacity-25 group-hover:opacity-50 transition-opacity duration-500 -z-10" />
              <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                {stackTitle}
              </h3>
            </div>
            {/* Vertical line from Root */}
            <div className="w-[2px] h-12 bg-gradient-to-b from-blue-500/50 to-white/20 mt-2 rounded-full" />
          </motion.div>

          {/* Categories Level */}
          <div className="relative flex justify-between w-full max-w-6xl px-4">
            {/* Top Horizontal Connecting Line */}
            <div className="absolute top-0 left-[10%] right-[10%] h-[2px] bg-white/10 shadow-[0_0_10px_rgba(255,255,255,0.1)] rounded-full" />

            {categoryKeys.map((key, index) => {
              const cat = categories[key];
              return (
                <div key={key} className="flex flex-col items-center flex-1 relative min-w-0">
                  {/* Vertical line connecting horizontal bar to Category Node */}
                  <div className="w-[2px] h-8 bg-white/10 shadow-[0_0_10px_rgba(255,255,255,0.1)] rounded-full" />

                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.2 }}
                    className="z-10 flex flex-col items-center w-full"
                  >
                    {/* Category Node */}
                    <div className="px-6 py-2.5 rounded-xl bg-[#111] border border-white/10 shadow-xl relative group">
                      <div className={`absolute -inset-0.5 bg-gradient-to-r ${cat.color} rounded-xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300 -z-10`} />
                      <span className="text-[13px] font-bold text-gray-200 tracking-widest uppercase">
                        {cat.title}
                      </span>
                    </div>

                    {/* Tech Items Container */}
                    <motion.div
                      variants={containerVariants}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true }}
                      className="flex flex-col gap-4 w-full items-center mt-6 relative"
                    >
                      {/* Continuous vertical line behind items */}
                      <div className={`absolute -top-6 bottom-4 w-[2px] bg-gradient-to-b ${cat.color} opacity-20 -z-10 rounded-full`} />

                      {cat.items.map((tech) => (
                        <motion.div
                          key={tech.name}
                          variants={itemVariants}
                          whileHover={{ scale: 1.05 }}
                          className="z-10 relative flex items-center justify-start w-44 max-w-full bg-[#0a0a0a] border border-white/10 rounded-lg p-2.5 shadow-lg hover:border-white/30 transition-colors cursor-pointer group"
                        >
                          <div className="flex items-center gap-3 w-full">
                             <div className={`w-9 h-9 flex items-center justify-center bg-white/5 rounded-md p-1.5 shrink-0 transition-transform`}>
                               <img src={tech.icon} alt={tech.name} className="w-full h-full object-contain filter drop-shadow-sm group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all" />
                             </div>
                             <span className="text-[14px] text-gray-300 font-medium truncate group-hover:text-white transition-colors">{tech.name}</span>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
