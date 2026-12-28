"use client";

import { useState } from "react";
import { Github, Linkedin, Mail, Copy, Check, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
    const [copied, setCopied] = useState(false);
    const [copiedPhone, setCopiedPhone] = useState(false);
    const { dict, language } = useLanguage();

    const email = "thiagomartinssobral20@gmail.com";
    const phone = "(21) 97983-6680";

    const handleCopyEmail = () => {
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleCopyPhone = () => {
        navigator.clipboard.writeText(phone);
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 2000);
    };

    return (
        <footer
            id="contato"
            className="bg-[#0a0a0a] text-white py-12 sm:py-16 scroll-mt-28 relative overflow-hidden"
        >
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[min(500px,100%)] h-[300px] bg-blue-600/10 rounded-full blur-[100px] -z-10" />

            <div className="container mx-auto px-4 sm:px-5 lg:px-6 flex flex-col items-center text-center gap-8">
                <div className="space-y-4">
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        {dict.footer.title}{" "}
                        <span className="text-blue-500">
                            {dict.footer.subtitle}
                        </span>
                    </h3>
                    {dict.footer.text && (
                        <p className="text-gray-400 max-w-lg mx-auto text-lg leading-relaxed">
                            {dict.footer.text}
                        </p>
                    )}
                </div>

                <div className="flex w-full max-w-xl flex-col gap-3 sm:gap-4 items-stretch sm:items-center">
                    {/* Botão de Email - Linha inteira */}
                    <button
                        onClick={handleCopyEmail}
                        className="group cursor-pointer select-none flex items-center gap-3 px-4 sm:px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all active:scale-95 w-full sm:w-auto"
                        title={
                            language === "pt"
                                ? "Clique para copiar o e-mail"
                                : "Click to copy email"
                        }
                    >
                        <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 group-hover:text-blue-300 transition-colors shrink-0">
                            <Mail size={20} />
                        </div>
                        <span className="min-w-0 flex-1 truncate text-left text-sm sm:text-base text-gray-200 font-medium font-mono sm:min-w-[240px]">
                            {email}
                        </span>
                        <div className="ml-auto sm:ml-2 text-gray-500 group-hover:text-white transition-colors shrink-0">
                            {copied ? (
                                <Check size={18} className="text-green-500" />
                            ) : (
                                <Copy size={18} />
                            )}
                        </div>
                    </button>

                    {/* Linha Inferior: Telefone + Redes Sociais */}
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 lg:gap-8 w-full sm:w-auto items-stretch sm:items-center">
                        <button
                            onClick={handleCopyPhone}
                            className="group cursor-pointer select-none flex items-center gap-3 px-4 sm:px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all active:scale-95 w-full sm:w-auto sm:flex-grow-0"
                            title={
                                language === "pt"
                                    ? "Clique para copiar o número"
                                    : "Click to copy number"
                            }
                        >
                            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 group-hover:text-blue-300 transition-colors shrink-0">
                                <Phone size={20} />
                            </div>
                            <span className="min-w-0 flex-1 text-left text-sm sm:text-base text-gray-200 font-medium font-mono">
                                {phone}
                            </span>
                            <div className="ml-auto sm:ml-2 text-gray-500 group-hover:text-white transition-colors shrink-0">
                                {copiedPhone ? (
                                    <Check size={18} className="text-green-500" />
                                ) : (
                                    <Copy size={18} />
                                )}
                            </div>
                        </button>

                        {/* Redes Sociais */}
                        <div className="flex gap-4 items-center justify-center py-1">
                            <a
                                href="https://github.com/ThiagoMartins2001"
                                target="_blank"
                                rel="noreferrer"
                                className="text-gray-400 hover:text-white transition-colors"
                                aria-label="GitHub"
                            >
                                <Github size={24} />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/thiagomartinssobral/"
                                target="_blank"
                                rel="noreferrer"
                                className="text-gray-400 hover:text-blue-400 transition-colors"
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={24} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-8 sm:mt-12 pt-8 border-t border-white/5 w-full max-w-2xl text-center">
                    <p className="text-sm text-gray-600">
                        © {new Date().getFullYear()} Thiago Martins.{" "}
                        {dict.footer.copy}
                    </p>
                </div>
            </div>
        </footer>
    );
}
