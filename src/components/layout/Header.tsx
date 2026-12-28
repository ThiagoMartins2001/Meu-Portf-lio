"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TerminalSquare, Menu, X, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const { dict, toggleLanguage, language } = useLanguage();

    const languageButtonStyles =
        "group cursor-pointer flex items-center gap-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-blue-500/30 transition-all duration-300 active:scale-95 font-medium text-gray-300 hover:text-white";

    useEffect(() => {
        const closeOnTablet = () => {
            if (window.innerWidth >= 640) {
                setIsOpen(false);
            }
        };

        window.addEventListener("resize", closeOnTablet);
        return () => window.removeEventListener("resize", closeOnTablet);
    }, []);

    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isOpen]);

    return (
        <header className="fixed top-0 w-full max-w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 supports-[backdrop-filter]:bg-[#0a0a0a]/60">
            <div className="w-full flex h-14 sm:h-16 items-center justify-between gap-3 px-4 sm:px-5 lg:px-8">
                <Link
                    href="#inicio"
                    className="flex min-w-0 items-center gap-2 font-bold text-base sm:text-lg lg:text-xl tracking-tight hover:opacity-80 transition-opacity group z-50 relative"
                    aria-label="Voltar ao topo"
                    onClick={() => setIsOpen(false)}
                >
                    <TerminalSquare
                        className="shrink-0 text-blue-500 group-hover:text-purple-500 transition-colors"
                        size={24}
                        strokeWidth={2}
                    />
                    <span className="truncate text-gray-200">
                        {dict.header.brand}
                    </span>
                </Link>

                <nav className="hidden sm:flex items-center gap-3 md:gap-5 lg:gap-8 shrink-0">
                    {dict.header.items.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="relative whitespace-nowrap text-[13px] md:text-sm lg:text-[15px] font-medium text-gray-400 hover:text-white transition-colors group py-2"
                        >
                            {item.name}
                            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                    ))}

                    <button
                        onClick={toggleLanguage}
                        className={`${languageButtonStyles} px-2.5 lg:px-3 py-1.5 text-xs lg:text-sm`}
                        aria-label={language === "pt" ? "Switch to English" : "Mudar para português"}
                    >
                        <Globe
                            size={16}
                            className="text-gray-400 group-hover:text-blue-400 transition-colors"
                        />
                        <span>{language === "pt" ? "EN" : "PT"}</span>
                    </button>
                </nav>

                <div className="flex items-center gap-2 sm:hidden">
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
                        aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
                        aria-expanded={isOpen}
                        aria-controls="mobile-menu"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id="mobile-menu"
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
                                    className="block w-full p-4 text-center text-lg font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-all border border-transparent hover:border-white/5 active:scale-[0.98]"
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
