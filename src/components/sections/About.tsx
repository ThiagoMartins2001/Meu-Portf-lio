"use client";

import { motion } from "framer-motion";
import { Database, Layout, Server, AppWindow, FileCode, Palette, MonitorPlay, Coffee, Cpu, Cloud, Container, DatabaseZap, GitBranch } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function About() {
    const { dict } = useLanguage();

    const skills = [
        {
            icon: <Server className="w-6 h-6 text-red-500" />,
            title: dict.about.stackBackend,
            techs: ["Java", "Spring Boot", "Node.js", "Lua", "API REST", "MVC"],
        },
        {
            icon: <Layout className="w-6 h-6 text-[#60A5FA]" />,
            title: dict.about.stackFrontend,
            techs: [
                "React.js",
                "Next.js",
                "TypeScript",
                "JavaScript",
                "HTML/CSS",
                "Tailwind",
                "Bootstrap",
            ],
        },
        {
            icon: <Database className="w-6 h-6 text-[#60A5FA]" />,
            title: dict.about.stackData,
            techs: [
                "Oracle SQL",
                "MySQL",
                "HeidiSQL",
                "Docker",
                "Git",
                "Postman",
                "Insomnia",
                "Xampp",
            ],
        },
    ];

    return (
        <section
            id="sobre"
            className="py-16 sm:py-20 px-4 md:px-6 scroll-mt-28 bg-transparent relative z-10 overflow-x-hidden"
        >
            <div className="container mx-auto max-w-6xl flex flex-col gap-10 lg:gap-40">
                {/* Top Row: Photo & Bio */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12 items-center">
                    {/* Left: Profile Photo */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="flex justify-center md:justify-center"
                    >
                        <div className="relative w-44 h-44 sm:w-56 sm:h-56 lg:w-[28rem] lg:h-[28rem] rounded-full p-[2px] bg-[#0B101B] group">
                            {/* Thin rotating ring, kept as animation without spread glow */}
                            <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0%,#2563EB_28%,#60A5FA_50%,#E6F0FA_72%,transparent_100%)] animate-spin-slow" />
                            <img
                                src="/assets/profile.jpg"
                                alt="Profile"
                                className="relative z-10 w-full h-full object-cover rounded-full border border-[rgba(230,240,250,0.12)]"
                            />
                        </div>
                    </motion.div>

                    {/* Right: Bio Text */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 text-white">
                            {dict.about.title}{" "}
                            <span className="accent-gradient-text">
                                {dict.about.me}
                            </span>
                        </h2>

                        <div className="space-y-4 text-[#94A3B8] text-base sm:text-lg leading-relaxed text-left lg:text-justify">
                            <p>
                                {dict.about.description1}
                            </p>
                            <p>
                                {dict.about.description2}
                            </p>
                            <p>
                                {dict.about.description3}
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
