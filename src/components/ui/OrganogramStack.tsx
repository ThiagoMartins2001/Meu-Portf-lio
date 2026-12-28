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
  border: string;
  stem: string;
};

type Density = "mobile" | "tablet";

const trunkLine =
  "w-[2px] rounded-full bg-[rgba(230,240,250,0.16)]";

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
        className={`relative group cursor-default rounded-2xl border border-[rgba(230,240,250,0.12)] bg-[#0B101B] ${
          isMobile ? "px-6 py-3.5" : "px-8 py-4"
        }`}
      >
        <h3
          className={`font-bold text-[#E6F0FA] ${
            isMobile ? "text-2xl" : "text-3xl"
          }`}
        >
          {title}
        </h3>
      </div>
      <div className="mt-2 h-8 w-[2px] rounded-full bg-[rgba(230,240,250,0.16)]" />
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
          className={`group relative rounded-xl border bg-[#0B101B] ${
            isMobile ? "px-2.5 py-1.5" : "px-5 py-2.5"
          }`}
          style={{ borderColor: cat.border }}
        >
          <span
            className={`font-bold uppercase tracking-widest text-[#E6F0FA] ${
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
            className="absolute -top-4 bottom-3 -z-10 w-[2px] rounded-full"
            style={{ backgroundColor: cat.stem }}
          />

          {cat.items.map((tech) => (
            <motion.div
              key={tech.name}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className={`group relative z-10 flex cursor-pointer items-center rounded-lg border border-[rgba(230,240,250,0.12)] bg-[#090D16] transition-colors hover:border-[rgba(230,240,250,0.28)] ${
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
                    className="h-full w-full object-contain"
                  />
                </div>
                <span
                  className={`truncate font-medium text-[#94A3B8] transition-colors group-hover:text-white ${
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
      language: { title: "Languages", items: [] as Technology[], border: "rgba(37, 99, 235, 0.55)", stem: "rgba(96, 165, 250, 0.42)" },
      frontend: { title: "Front-end", items: [] as Technology[], border: "rgba(232, 121, 149, 0.48)", stem: "rgba(232, 121, 149, 0.34)" },
      backend: { title: "Back-end", items: [] as Technology[], border: "rgba(52, 211, 153, 0.45)", stem: "rgba(52, 211, 153, 0.32)" },
      database: { title: "Database", items: [] as Technology[], border: "rgba(45, 212, 191, 0.48)", stem: "rgba(45, 212, 191, 0.34)" },
      devops: { title: "DevOps", items: [] as Technology[], border: "rgba(217, 164, 65, 0.48)", stem: "rgba(217, 164, 65, 0.34)" },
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
          <div className="px-10 py-5 rounded-2xl bg-[#0B101B] border border-[rgba(230,240,250,0.12)] relative group cursor-default">
            <h3 className="text-3xl font-bold text-[#E6F0FA]">
              {dict.about?.stackTitle || "Minha Stack"}
            </h3>
          </div>
          {/* Vertical line from Root */}
          <div className="w-[2px] h-12 bg-[rgba(230,240,250,0.16)] mt-2 rounded-full" />
        </motion.div>

        {/* Categories Level */}
        <div className="relative flex justify-between w-full max-w-6xl px-4">
          {/* Top Horizontal Connecting Line */}
          <div className="absolute top-0 left-[10%] right-[10%] h-[2px] bg-[rgba(230,240,250,0.16)] rounded-full" />

          {categoryKeys.map((key, index) => {
            const cat = categories[key];
            return (
              <div key={key} className="flex flex-col items-center flex-1 relative">
                {/* Vertical line connecting horizontal bar to Category Node */}
                <div className="w-[2px] h-8 bg-[rgba(230,240,250,0.16)] rounded-full" />
                
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.2 }}
                  className="z-10 flex flex-col items-center w-full"
                >
                  {/* Category Node */}
                  <div
                    className="px-6 py-2.5 rounded-xl bg-[#0B101B] border relative group"
                    style={{ borderColor: cat.border }}
                  >
                    <span className="text-[13px] font-bold text-[#E6F0FA] tracking-widest uppercase">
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
                    <div
                      className="absolute -top-6 bottom-4 w-[2px] -z-10 rounded-full"
                      style={{ backgroundColor: cat.stem }}
                    />
                    
                    {cat.items.map((tech) => (
                      <motion.div
                        key={tech.name}
                        variants={itemVariants}
                        whileHover={{ scale: 1.05 }}
                        className="z-10 relative flex items-center justify-start w-44 bg-[#090D16] border border-[rgba(230,240,250,0.12)] rounded-lg p-2.5 hover:border-[rgba(230,240,250,0.28)] transition-colors cursor-pointer group"
                      >
                        <div className="flex items-center gap-3 w-full">
                           <div className={`w-9 h-9 flex items-center justify-center bg-white/5 rounded-md p-1.5 shrink-0 transition-transform`}>
                             <img src={tech.icon} alt={tech.name} className="w-full h-full object-contain" />
                           </div>
                           <span className="text-[14px] text-[#94A3B8] font-medium truncate group-hover:text-white transition-colors">{tech.name}</span>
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
