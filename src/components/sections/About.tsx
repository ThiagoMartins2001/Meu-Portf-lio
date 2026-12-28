"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export function About() {
    const { dict } = useLanguage();

    return (
        <section
            id="sobre"
            className="py-16 sm:py-20 px-4 sm:px-5 lg:px-6 scroll-mt-28 bg-[#0a0a0a] relative z-10 overflow-x-hidden"
        >
            <div className="container mx-auto max-w-6xl">
                {/* Top Row: Photo & Bio */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-8 lg:gap-12 items-center">
                    {/* Left: Profile Photo */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="flex justify-center"
                    >
                        <div className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 lg:w-[28rem] lg:h-[28rem] rounded-full p-1.5 sm:p-2 border border-white/10 bg-white/5 shadow-2xl group">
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
                        className="min-w-0"
                    >
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 text-left">
                            {dict.about.title}{" "}
                            <span className="text-blue-600">
                                {dict.about.me}
                            </span>
                        </h2>

                        <div className="space-y-4 text-gray-400 text-base sm:text-lg leading-relaxed text-left lg:text-justify">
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
