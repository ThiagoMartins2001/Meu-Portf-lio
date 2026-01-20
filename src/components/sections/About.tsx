"use client";

import { motion } from "framer-motion";
import { Database, Layout, Server } from "lucide-react";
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
            icon: <Layout className="w-6 h-6 text-blue-500" />,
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
            icon: <Database className="w-6 h-6 text-purple-500" />,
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
            className="py-20 px-4 md:px-6 scroll-mt-28 bg-[#0a0a0a] relative z-10"
        >
            <div className="container mx-auto max-w-6xl flex flex-col gap-20">
                {/* Top Row: Photo & Bio */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Left: Profile Photo */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="flex justify-center md:justify-center"
                    >
                        <div className="relative w-96 h-96 md:w-[28rem] md:h-[28rem] rounded-full p-2 border border-white/10 bg-white/5 shadow-2xl group">
                            {/* Light Beam / Glow Effect */}
                            <div className="absolute -inset-1 bg-[conic-gradient(transparent,theme(colors.blue.600),theme(colors.cyan.400),theme(colors.blue.600),transparent)] rounded-full blur-md opacity-100 animate-spin-slow -z-10 transition-opacity duration-500" />
                            <img
                                src="/assets/profile.jpg"
                                alt="Profile"
                                className="w-full h-full object-cover rounded-full shadow-inner"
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
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            {dict.about.title}{" "}
                            <span className="text-blue-600">
                                {dict.about.me}
                            </span>
                        </h2>

                        <div className="space-y-4 text-gray-400 text-lg leading-relaxed text-justify">
                            <motion.p
                                whileHover={{ scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                {dict.about.description1}
                            </motion.p>
                            <motion.p
                                whileHover={{ scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                {dict.about.description2}
                            </motion.p>
                            <motion.p
                                whileHover={{ scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                {dict.about.description3}
                            </motion.p>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Row: Stack */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-col gap-8"
                >
                    <div className="flex items-center gap-4">
                        <h3 className="text-2xl font-bold whitespace-nowrap">
                            {dict.about.stackTitle}
                        </h3>
                        <div className="h-px bg-white/10 w-full" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {skills.map((category, index) => (
                            <div
                                key={index}
                                className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-blue-500/30 transition-all shadow-sm hover:shadow-blue-500/5 group"
                            >
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="p-3 rounded-xl bg-[#0a0a0a] border border-white/10 group-hover:border-blue-500/30 transition-colors">
                                        {category.icon}
                                    </div>
                                    <h4 className="font-semibold text-xl text-gray-200">
                                        {category.title}
                                    </h4>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {category.techs.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1.5 text-sm rounded-lg bg-blue-500/5 text-blue-400 border border-blue-500/10 font-medium"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
