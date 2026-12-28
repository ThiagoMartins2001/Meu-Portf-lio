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

type CategoryData = {
  title: string;
  items: Technology[];
  color: string;
  bgGlow: string;
};

type Density = "mobile" | "tablet";

const trunkLine =
  "w-[2px] rounded-full bg-white/10 shadow-[0_0_10px_rgba(255,255,255,0.1)]";

function OrganogramRoot({
  title,
  density,
}: {
  title: string;
  density: Density;
}) {
  const isMobile = density === "mobile";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative z-10 flex flex-col items-center"
    >
      <div
        className={`relative group cursor-default rounded-2xl border border-white/10 bg-[#111] shadow-2xl ${
          isMobile ? "px-6 py-3.5" : "px-8 py-4"
        }`}
      >
        <div className="absolute -inset-1 -z-10 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-400 blur-md opacity-25 transition-opacity duration-500 group-hover:opacity-50" />
        <h3
          className={`bg-gradient-to-r from-white to-gray-300 bg-clip-text font-bold text-transparent ${
            isMobile ? "text-2xl" : "text-3xl"
          }`}
        >
          {title}
        </h3>
      </div>
      <div className="mt-2 h-8 w-[2px] rounded-full bg-gradient-to-b from-blue-500/50 to-white/20" />
    </motion.div>
  );
}

function OrganogramCategory({
  cat,
  index,
  density,
  containerVariants,
  itemVariants,
}: {
  cat: CategoryData;
  index: number;
  density: Density;
  containerVariants: Variants;
  itemVariants: Variants;
}) {
  const isMobile = density === "mobile";

  return (
    <div className="flex w-full min-w-0 flex-col items-center">
      <div className={`${trunkLine} ${isMobile ? "h-6" : "h-8"}`} />

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.15 + 0.2 }}
        className="z-10 flex w-full flex-col items-center"
      >
        <div
          className={`group relative rounded-xl border border-white/10 bg-[#111] shadow-xl ${
            isMobile ? "px-2.5 py-1.5" : "px-5 py-2.5"
          }`}
        >
          <div
            className={`absolute -inset-0.5 -z-10 rounded-xl bg-gradient-to-r ${cat.color} blur opacity-20 transition-opacity duration-300 group-hover:opacity-40`}
          />
          <span
            className={`font-bold uppercase tracking-widest text-gray-200 ${
              isMobile ? "text-[9px]" : "text-[12px]"
            }`}
          >
            {cat.title}
          </span>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className={`relative mt-4 flex w-full flex-col items-center ${
            isMobile ? "gap-2.5" : "gap-3.5"
          }`}
        >
          <div
            className={`absolute -top-4 bottom-3 -z-10 w-[2px] rounded-full bg-gradient-to-b ${cat.color} opacity-20`}
          />

          {cat.items.map((tech) => (
            <motion.div
              key={tech.name}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className={`group relative z-10 flex cursor-pointer items-center rounded-lg border border-white/10 bg-[#0a0a0a] shadow-lg transition-colors hover:border-white/30 ${
                isMobile
                  ? "w-full max-w-[9.25rem] px-1.5 py-1.5"
                  : "w-44 p-2.5"
              }`}
            >
              <div className={`flex w-full items-center ${isMobile ? "gap-2" : "gap-3"}`}>
                <div
                  className={`flex shrink-0 items-center justify-center rounded-md bg-white/5 transition-transform ${
                    isMobile ? "h-7 w-7 p-1" : "h-9 w-9 p-1.5"
                  }`}
                >
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="h-full w-full object-contain drop-shadow-sm transition-all group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                  />
                </div>
                <span
                  className={`truncate font-medium text-gray-300 transition-colors group-hover:text-white ${
                    isMobile ? "text-[11px]" : "text-[14px]"
                  }`}
                >
                  {tech.name}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

function TwoColumnTier({
  left,
  right,
  leftIndex,
  rightIndex,
  density,
  containerVariants,
  itemVariants,
  className = "",
}: {
  left: CategoryData;
  right: CategoryData;
  leftIndex: number;
  rightIndex: number;
  density: Density;
  containerVariants: Variants;
  itemVariants: Variants;
  className?: string;
}) {
  return (
    <div className={`relative w-full ${className}`}>
      <div
        className={`absolute left-1/4 right-1/4 top-0 h-[2px] ${trunkLine}`}
      />
      <div
        className={`absolute bottom-0 left-1/2 top-0 -translate-x-1/2 ${trunkLine}`}
      />
      <div className="grid w-full grid-cols-2">
        <div className={density === "mobile" ? "min-w-0 px-1" : "min-w-0 px-2"}>
          <OrganogramCategory
            cat={left}
            index={leftIndex}
            density={density}
            containerVariants={containerVariants}
            itemVariants={itemVariants}
          />
        </div>
        <div className={density === "mobile" ? "min-w-0 px-1" : "min-w-0 px-2"}>
          <OrganogramCategory
            cat={right}
            index={rightIndex}
            density={density}
            containerVariants={containerVariants}
            itemVariants={itemVariants}
          />
        </div>
      </div>
    </div>
  );
}

function ThreeColumnTier({
  columns,
  density,
  containerVariants,
  itemVariants,
}: {
  columns: Array<{ cat: CategoryData; index: number }>;
  density: Density;
  containerVariants: Variants;
  itemVariants: Variants;
}) {
  return (
    <div className="relative w-full">
      <div
        className={`absolute left-[16.666%] right-[16.666%] top-0 h-[2px] ${trunkLine}`}
      />
      <div className="grid w-full grid-cols-3">
        {columns.map(({ cat, index }) => (
          <div key={cat.title} className="min-w-0 px-1.5">
            <OrganogramCategory
              cat={cat}
              index={index}
              density={density}
              containerVariants={containerVariants}
              itemVariants={itemVariants}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OrganogramStack({ technologies }: OrganogramStackProps) {
  const { dict } = useLanguage();

  const categories = useMemo(() => {
    const cats = {
      language: { title: "Languages", items: [] as Technology[], color: "from-blue-500 to-cyan-400", bgGlow: "bg-blue-500/20" },
      frontend: { title: "Front-end", items: [] as Technology[], color: "from-pink-500 to-rose-400", bgGlow: "bg-pink-500/20" },
      backend: { title: "Back-end", items: [] as Technology[], color: "from-green-500 to-emerald-400", bgGlow: "bg-green-500/20" },
      database: { title: "Database", items: [] as Technology[], color: "from-purple-500 to-violet-400", bgGlow: "bg-purple-500/20" },
      devops: { title: "DevOps", items: [] as Technology[], color: "from-orange-500 to-amber-400", bgGlow: "bg-orange-500/20" },
    };

    technologies.forEach((tech) => {
      if (cats[tech.category]) {
        cats[tech.category].items.push(tech);
      }
    });

    return cats;
  }, [technologies]);

  const categoryKeys = Object.keys(categories) as Array<keyof typeof categories>;

  const containerVariants: Variants = {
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
    <>
    <div className="flex w-full flex-col items-center overflow-x-hidden py-4 sm:hidden">
      <OrganogramRoot title={stackTitle} density="mobile" />

      <TwoColumnTier
        left={categories.language}
        right={categories.frontend}
        leftIndex={0}
        rightIndex={1}
        density="mobile"
        containerVariants={containerVariants}
        itemVariants={itemVariants}
      />

      <div className={`${trunkLine} h-8`} />

      <TwoColumnTier
        left={categories.backend}
        right={categories.database}
        leftIndex={2}
        rightIndex={3}
        density="mobile"
        containerVariants={containerVariants}
        itemVariants={itemVariants}
      />

      <div className="w-1/2 min-w-0">
        <OrganogramCategory
          cat={categories.devops}
          index={4}
          density="mobile"
          containerVariants={containerVariants}
          itemVariants={itemVariants}
        />
      </div>
    </div>

    <div className="hidden w-full flex-col items-center overflow-x-hidden py-6 sm:flex lg:hidden">
      <OrganogramRoot title={stackTitle} density="tablet" />

      <ThreeColumnTier
        columns={[
          { cat: categories.language, index: 0 },
          { cat: categories.frontend, index: 1 },
          { cat: categories.backend, index: 2 },
        ]}
        density="tablet"
        containerVariants={containerVariants}
        itemVariants={itemVariants}
      />

      <div className={`${trunkLine} h-10`} />

      <TwoColumnTier
        left={categories.database}
        right={categories.devops}
        leftIndex={3}
        rightIndex={4}
        density="tablet"
        containerVariants={containerVariants}
        itemVariants={itemVariants}
        className="mx-auto w-2/3"
      />
    </div>

    <div className="hidden lg:block w-full py-10 overflow-x-auto pb-20 no-scrollbar">
      <div className="min-w-[1000px] flex flex-col items-center">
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
              {dict.about?.stackTitle || "Minha Stack"}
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
              <div key={key} className="flex flex-col items-center flex-1 relative">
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
                        className="z-10 relative flex items-center justify-start w-44 bg-[#0a0a0a] border border-white/10 rounded-lg p-2.5 shadow-lg hover:border-white/30 transition-colors cursor-pointer group"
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
    </>
  );
}
