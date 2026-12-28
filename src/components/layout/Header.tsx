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
        "group cursor-pointer flex items-center gap-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-blue-500/30 transition-all duration-300 active:scale-95 font-medium text-gray-300 hover:text-white";

    return (
        <header className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 supports-[backdrop-filter]:bg-[#0a0a0a]/60">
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
                    <span className="header-logo-icon relative inline-flex h-[26px] w-[26px] shrink-0">
                        <TerminalSquare
                            className="header-logo-icon-rest"
                            size={26}
                            strokeWidth={2}
                            stroke="url(#royal-ice)"
                            style={{ color: "url(#royal-ice)" }}
                        />
                        <TerminalSquare
                            className="header-logo-icon-hover absolute inset-0 text-white"
                            size={26}
                            strokeWidth={2}
                            aria-hidden="true"
                        />
                    </span>
                    <span className="header-logo-name truncate text-white">
                        <span className="header-logo-word">
                            <span className="header-logo-face header-logo-face-rest">Thiago</span>
                            <span className="header-logo-face header-logo-face-hover accent-gradient-text" aria-hidden="true">Thiago</span>
                        </span>
                        {" "}
                        <span className="header-logo-word">
                            <span className="header-logo-face header-logo-face-rest accent-gradient-text">Martins</span>
                            <span className="header-logo-face header-logo-face-hover" aria-hidden="true">Martins</span>
                        </span>
                    </span>
                </Link>

                <nav className="hidden sm:flex items-center gap-3 md:gap-5 lg:gap-8">
                    {dict.header.items.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="relative whitespace-nowrap text-[13px] md:text-sm lg:text-[15px] font-medium text-gray-400 hover:text-white transition-colors group py-2"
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
                            className="text-gray-400 group-hover:text-blue-400 transition-colors"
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
                            className="text-gray-400 group-hover:text-blue-400 transition-colors"
                        />
                        {language === "pt" ? "EN" : "PT"}
                    </button>

                    <div className="h-6 w-[1px] bg-white/10"></div>

                    <button
                        className="cursor-pointer p-1.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-md transition-colors z-50 relative active:scale-95"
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
                        className="absolute top-14 left-0 w-full sm:hidden overflow-hidden border-b border-white/10 shadow-xl"
                    >
                        <div className="bg-[#0a0a0a]/95 backdrop-blur-2xl p-4 flex flex-col gap-2">
                            {dict.header.items.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block w-full p-4 text-center text-lg font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-all border border-transparent hover:border-white/5Active:scale-[0.98]"
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent mt-2 shadow-sm"></div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}