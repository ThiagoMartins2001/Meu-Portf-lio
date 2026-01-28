"use client";

import { motion } from "framer-motion";
import { Hammer, Wrench } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Projects() {
    const { dict } = useLanguage();

    return (
        <section
            id="projetos"
            className="py-20 px-4 md:px-6 bg-[#0a0a0a] scroll-mt-28 relative z-10"
        >
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
                        {dict.projects.title}{" "}
                        <span className="text-blue-500">
                            {dict.projects.subtitle}
                        </span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        {dict.projects.description}
                    </p>
                </motion.div>

                {/* Under Development Placeholder */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center justify-center py-20 px-6 bg-[#111] border border-white/10 rounded-3xl text-center"
                >
                    <div className="relative mb-6">
                        <div className="absolute -inset-4 bg-blue-500/20 blur-xl rounded-full" />
                        <Hammer size={48} className="text-blue-400 relative z-10" />
                        <Wrench size={32} className="text-purple-400 absolute -right-4 -bottom-2 z-10" />
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-3">
                        Campo em Desenvolvimento
                    </h3>
                    <p className="text-gray-400 max-w-md mx-auto">
                        Estou preparando uma vitrine especial para meus projetos.
                        Em breve você poderá conferir tudo por aqui!
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
