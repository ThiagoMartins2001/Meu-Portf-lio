"use client";

import { motion } from "framer-motion";
import {
    Terminal, Layout, Database, Cloud,
    Server, Code, Box, Globe,
    Cpu, Layers, GitGraph, Workflow,
    Coffee, FileJson, ToggleLeft,
    HardDrive, Network
} from "lucide-react";

export function Stack() {
    const stackCategories = [
        {
            title: "BACK-END",
            icon: Terminal,
            color: "text-emerald-400",
            items: [
                { name: "Java", icon: Coffee },
                { name: "Spring Boot", icon: Server },
                { name: "Node.js", icon: Network },
                { name: "API REST", icon: Globe },
                { name: "Python", icon: Terminal },
                { name: "Lua", icon: Code },
                { name: "MVC Pattern", icon: Layers }
            ]
        },
        {
            title: "FRONT-END",
            icon: Layout,
            color: "text-blue-400",
            items: [
                { name: "React.js", icon: Code },
                { name: "Next.js", icon: Layers },
                { name: "TypeScript", icon: FileJson },
                { name: "JavaScript", icon: Code },
                { name: "Tailwind CSS", icon: Palette },
                { name: "Bootstrap", icon: Layout },
                { name: "HTML / CSS", icon: Layout }
            ]
        },
        {
            title: "DATA / DEVOPS",
            icon: Database,
            color: "text-purple-400",
            items: [
                { name: "Oracle SQL", icon: Database },
                { name: "MySQL", icon: Database },
                { name: "HeidiSQL", icon: HardDrive },
                { name: "Docker", icon: Box },
                { name: "Git / GitHub", icon: GitGraph },
                { name: "Postman", icon: Workflow },
                { name: "Insomnia", icon: Workflow },
                { name: "Xampp", icon: Server }
            ]
        }
    ];

    // Helper for icons map if specific ones usually need imports not available directly in Lucide
    // but we mapped best approximations above.

    return (
        <section id="stack" className="py-24 px-4 md:px-6 bg-[#0a0a0a] scroll-mt-20 relative z-10">
            <div className="container mx-auto max-w-5xl">

                {/* Animated Separator */}
                <motion.div
                    initial={{ scaleX: 0, opacity: 0 }}
                    whileInView={{ scaleX: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.5, ease: "circOut" }}
                    className="w-full max-w-2xl mx-auto h-px bg-gradient-to-r from-transparent via-white/50 to-transparent mb-20"
                />

                {/* Header */}
                <div className="mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Minhas Stacks
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
                        Uma seleção de tecnologias que utilizo para construir aplicações
                        performáticas, escaláveis e resilientes.
                    </p>
                </div>

                {/* Grid Columns */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
                    {stackCategories.map((category, idx) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="flex flex-col gap-6"
                        >
                            {/* Column Header */}
                            <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                                <category.icon className={`w-5 h-5 ${category.color}`} />
                                <h3 className="text-sm font-bold tracking-widest text-gray-300 uppercase">
                                    {category.title}
                                </h3>
                            </div>

                            {/* Items List */}
                            <div className="flex flex-col gap-5">
                                {category.items.map((item) => (
                                    <div
                                        key={item.name}
                                        className="flex items-center gap-4 group"
                                    >
                                        <div className="p-2 rounded-lg bg-white/5 text-gray-400 group-hover:bg-white/10 group-hover:text-white transition-colors">
                                            <item.icon size={18} />
                                        </div>
                                        <span className="text-gray-300 font-medium group-hover:text-white transition-colors">
                                            {item.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}

function Palette(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
            <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
            <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
            <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
        </svg>
    )
}
