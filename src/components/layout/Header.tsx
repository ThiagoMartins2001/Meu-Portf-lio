"use client";

import { useState } from "react";
import Link from "next/link";
import { TerminalSquare, Menu, X, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const { dict, toggleLanguage, language } = useLanguage();

    const languageButtonStyles =
        "group cursor-pointer flex items-center gap-2 rounded-full bg-[#0B101B] hover:bg-[#0B101B] border border-[rgba(230,240,250,0.12)] hover:border-[rgba(230,240,250,0.28)] transition-all duration-300 active:scale-95 font-medium text-[#E6F0FA] hover:text-white";

    return (
        <header className="fixed top-0 w-full z-50 bg-[#090D16]/80 backdrop-blur-xl border-b border-[rgba(230,240,250,0.12)] supports-[backdrop-filter]:bg-[#090D16]/70">
            <svg aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
                <defs>
                    <linearGradient id="royal-ice" x1="0%" y1="50%" x2="100%" y2="50%">
                        <stop offset="0%" stopColor="#2563EB" />
                        <stop offset="55%" stopColor="#60A5FA" />
                        <stop offset="100%" stopColor="#E6F0FA" />
                    </linearGradient>
                </defs>
            </svg>
            <div className="w-full flex h-14 sm:h-16 items-center justify-between gap-3 px-4 sm:px-5 lg:px-8">
                <Link
                    href="#inicio"
                    className="flex min-w-0 items-center gap-2 font-bold text-base sm:text-lg lg:text-xl tracking-tight hover:opacity-80 transition-opacity group z-50 relative"
                    aria-label="Voltar ao topo"
                    onClick={() => setIsOpen(false)}
                >
                    <TerminalSquare
                        className="shrink-0"
                        size={26}
                        strokeWidth={2}
                        stroke="url(#royal-ice)"
                        style={{ color: "url(#royal-ice)" }}
                    />
                    <span className="truncate text-[#E6F0FA]">
                        {dict.header.brand}
                    </span>
                </Link>

                <nav className="hidden sm:flex items-center gap-3 md:gap-5 lg:gap-8">
                    {dict.header.items.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="relative whitespace-nowrap text-[13px] md:text-sm lg:text-[15px] font-medium text-[#94A3B8] hover:text-white transition-colors group py-2"
                        >
                            {item.name}
                            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-[#E6F0FA] transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                    ))}

                    <button
                        onClick={toggleLanguage}
                        className={`${languageButtonStyles} px-2.5 lg:px-3 py-1.5 text-xs lg:text-sm`}
                    >
                        <Globe
                            size={16}
                            className="text-[#94A3B8] group-hover:text-[#60A5FA] transition-colors"
                        />
                        <span>{language === "pt" ? "EN" : "PT"}</span>
                    </button>
                </nav>

                <div className="flex items-center gap-3 sm:hidden">
                    <button
                        onClick={toggleLanguage}
                        className={`${languageButtonStyles} py-1 px-2.5 text-xs`}
                        aria-label="Alternar idioma"
                    >
                        <Globe
                            size={14}
                            className="text-[#94A3B8] group-hover:text-[#60A5FA] transition-colors"
                        />
                        {language === "pt" ? "EN" : "PT"}
                    </button>

                    <div className="h-6 w-[1px] bg-[rgba(230,240,250,0.12)]"></div>

                    <button
                        className="cursor-pointer p-1.5 text-[#94A3B8] hover:text-white hover:bg-white/5 rounded-md transition-colors z-50 relative active:scale-95"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Alternar menu"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="absolute top-14 left-0 w-full sm:hidden overflow-hidden border-b border-[rgba(230,240,250,0.12)]"
                    >
                        <div className="bg-[#090D16]/95 backdrop-blur-2xl p-4 flex flex-col gap-2">
                            {dict.header.items.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block w-full p-4 text-center text-lg font-medium text-[#E6F0FA] hover:text-white hover:bg-white/5 rounded-xl transition-all border border-transparent hover:border-[rgba(230,240,250,0.12)] active:scale-[0.98]"
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[rgba(230,240,250,0.2)] to-transparent mt-2"></div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
