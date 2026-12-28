"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Instagram } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useState, useEffect } from "react";

// Data Structure for Typewriter
const codeLines = [
    [
        { text: "public class", color: "text-[#ff6b6b]" },
        { text: " ", color: "text-white" },
        { text: "Perfil", color: "text-[#4ec9b0]" },
    ],
    [
        { text: "{", color: "text-gray-400" },
    ],
    [
        { text: "    ", color: "text-white" },
        { text: "string", color: "text-[#ff6b6b]" },
        { text: " ", color: "text-white" },
        { text: "nome", color: "text-[#a78bfa]" },
        { text: " = ", color: "text-white" },
        { text: '"Thiago Martins"', color: "text-[#ffb74d]" },
        { text: ";", color: "text-gray-400" },
    ],
    [
        { text: "    ", color: "text-white" },
        { text: "string", color: "text-[#ff6b6b]" },
        { text: " ", color: "text-white" },
        { text: "funcao", color: "text-[#a78bfa]" },
        { text: " = ", color: "text-white" },
        { text: '"Dev Full-Stack"', color: "text-[#ffb74d]" },
        { text: ";", color: "text-gray-400" },
    ],
    [
        { text: "    ", color: "text-white" },
        { text: "// Stack principal", color: "text-[#676e95]" },
    ],
    [
        { text: "    ", color: "text-white" },
        { text: "string", color: "text-[#ff6b6b]" },
        { text: "[]", color: "text-gray-400" },
        { text: " ", color: "text-white" },
        { text: "stack", color: "text-[#a78bfa]" },
        { text: " = ", color: "text-white" },
        { text: "{", color: "text-gray-400" },
    ],
    [
        { text: "        ", color: "text-white" },
        { text: '"C#"', color: "text-[#ffb74d]" },
        { text: ", ", color: "text-gray-400" },
        { text: '".NET"', color: "text-[#ffb74d]" },
        { text: ", ", color: "text-gray-400" },
        { text: '"SQL Server"', color: "text-[#ffb74d]" },
        { text: ",", color: "text-gray-400" },
    ],
    [
        { text: "        ", color: "text-white" },
        { text: '"Vue.js"', color: "text-[#ffb74d]" },
    ],
    [
        { text: "    ", color: "text-white" },
        { text: "};", color: "text-gray-400" },
    ],
    [
        { text: "    ", color: "text-white" },
        { text: "string", color: "text-[#ff6b6b]" },
        { text: " ", color: "text-white" },
        { text: "foco", color: "text-[#a78bfa]" },
        { text: " = ", color: "text-white" },
        { text: '"Soluções Eficientes"', color: "text-[#ffb74d]" },
        { text: ";", color: "text-gray-400" },
    ],
    [
        { text: "}", color: "text-gray-400" },
    ],
];

export function Hero() {
    const { dict } = useLanguage();

    // Typewriter State
    const [displayedLines, setDisplayedLines] = useState<number>(0);
    const [displayedChars, setDisplayedChars] = useState<number>(0);
    const [phase, setPhase] = useState<"typing" | "waiting" | "deleting">("typing");

    // Flatten logic for char counting
    const getTotalCharsInLine = (lineIndex: number) => {
        if (!codeLines[lineIndex]) return 0;
        return codeLines[lineIndex].reduce((acc, token) => acc + token.text.length, 0);
    };

    useEffect(() => {
        let timeout: NodeJS.Timeout;

        if (phase === "typing") {
            // Typing Logic
            const currentLineTotal = getTotalCharsInLine(displayedLines);

            if (displayedChars < currentLineTotal) {
                // Keep typing current line
                timeout = setTimeout(() => {
                    setDisplayedChars((prev) => prev + 1);
                }, 30); // Typing speed
            } else {
                // Move to next line
                if (displayedLines < codeLines.length - 1) {
                    timeout = setTimeout(() => {
                        setDisplayedLines((prev) => prev + 1);
                        setDisplayedChars(0);
                    }, 100); // Pause between lines
                } else {
                    // Finished typing all lines
                    timeout = setTimeout(() => {
                        setPhase("waiting");
                    }, 0);
                }
            }
        }
        else if (phase === "waiting") {
            // Wait 60s before deleting
            timeout = setTimeout(() => {
                setPhase("deleting");
            }, 60000); // 1 minute
        }
        else if (phase === "deleting") {
            // Deleting Logic (Char by Char reverse)
            if (displayedChars > 0) {
                timeout = setTimeout(() => {
                    setDisplayedChars((prev) => prev - 1);
                }, 10); // Deleting speed (faster than typing)
            } else {
                // Move to previous line
                if (displayedLines > 0) {
                    timeout = setTimeout(() => {
                        const prevLineIndex = displayedLines - 1;
                        setDisplayedLines(prevLineIndex);
                        setDisplayedChars(getTotalCharsInLine(prevLineIndex));
                    }, 50);
                } else {
                    // Done deleting, restart
                    timeout = setTimeout(() => {
                        setDisplayedLines(0);
                        setDisplayedChars(0);
                        setPhase("typing");
                    }, 0);
                }
            }
        }

        return () => clearTimeout(timeout);
    }, [displayedLines, displayedChars, phase]);

    // Helper to render visible text
    const renderLine = (lineIndex: number, tokens: typeof codeLines[0]) => {
        // If this is a fully typed line (previously completed)
        if (lineIndex < displayedLines) {
            return (
                <div key={lineIndex} className="pl-2 sm:pl-4 first:pl-0 whitespace-pre">
                    {tokens.map((token, i) => (
                        <span key={i} className={token.color}>{token.text}</span>
                    ))}
                </div>
            );
        }

        // If this is the active line (being typed, waited on, or about to be deleted)
        if (lineIndex === displayedLines) {
            // Typing OR Deleting phase: Render logic with cursor
            if (phase === "typing" || phase === "deleting") {
                let charCount = 0;
                return (
                    <div key={lineIndex} className="pl-2 sm:pl-4 first:pl-0 whitespace-pre">
                        {tokens.map((token, i) => {
                            const start = charCount;
                            const end = charCount + token.text.length;
                            charCount += token.text.length;

                            // Token is fully visible
                            if (displayedChars >= end) {
                                return <span key={i} className={token.color}>{token.text}</span>;
                            }
                            // Token is partially visible
                            if (displayedChars > start) {
                                return <span key={i} className={token.color}>{token.text.slice(0, displayedChars - start)}</span>;
                            }
                            return null;
                        })}
                        <span className="w-2 h-4 bg-white/50 inline-block animate-pulse ml-1 align-middle" />
                    </div>
                );
            }

            // Waiting or Deleting phase: Render full line (waiting for timeout or deletion)
            return (
                <div key={lineIndex} className="pl-2 sm:pl-4 first:pl-0 whitespace-pre">
                    {tokens.map((token, i) => (
                        <span key={i} className={token.color}>{token.text}</span>
                    ))}
                    {/* Keep cursor blinking during wait if desired, or remove. keeping it for "live" feel */}
                    <span className="w-2 h-4 bg-white/50 inline-block animate-pulse ml-1 align-middle" />
                </div>
            );
        }
        return null;
    };

    return (
        <section
            id="inicio"
            className="flex min-h-screen items-center justify-center pt-24 pb-12 sm:py-20 px-4 sm:px-5 lg:px-6 scroll-mt-28 relative overflow-hidden"
        >
            <div className="absolute top-[-10%] left-[-10%] w-56 h-56 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-blue-500/20 rounded-full blur-[100px] -z-10" />
            <div className="absolute bottom-[-10%] right-[-10%] w-56 h-56 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-purple-500/20 rounded-full blur-[100px] -z-10" />

            <div className="container mx-auto max-w-6xl grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-6 lg:gap-10 items-center w-full">

                {/* Left Column: Text Info */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col justify-center items-start gap-5 sm:gap-6 min-w-0"
                >
                    <div className="inline-block max-w-full px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs sm:text-sm font-medium">
                        {dict.hero.badge}
                    </div>

                    <div className="space-y-2">
                        <span className="text-lg sm:text-xl lg:text-2xl text-gray-400 font-medium">
                            {dict.hero.greeting}
                        </span>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white">
                            <span className="block sm:inline">Thiago </span>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Martins</span>
                        </h1>
                    </div>

                    <p className="text-base sm:text-lg text-gray-400 leading-relaxed max-w-xl">
                        {dict.hero.role}
                    </p>

                    <div className="flex items-center gap-5 mt-1">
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
                        <a
                            href="https://www.instagram.com/_hey.martins_/"
                            target="_blank"
                            rel="noreferrer"
                            className="text-gray-400 hover:text-pink-500 transition-colors"
                            aria-label="Instagram"
                        >
                            <Instagram size={24} />
                        </a>
                    </div>
                </motion.div>

                {/* Right Column: Code Box & Info */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-col gap-8 w-full min-w-0"
                >
                    <div className="relative w-full max-w-full bg-black/10 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-2xl font-mono text-[11px] sm:text-xs lg:text-sm leading-relaxed min-h-[240px] sm:min-h-[280px] lg:min-h-[300px]">
                        {/* Editor Header */}
                        <div className="flex items-center gap-2 px-3 sm:px-4 py-3 bg-white/5 border-b border-white/5">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                                <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                            </div>
                            <div className="ml-3 sm:ml-4 text-xs text-white/40 font-medium">Perfil.cs</div>
                        </div>

                        {/* Editor Content */}
                        <div className="p-3 sm:p-4 overflow-x-auto">
                            <div className="flex min-w-0">
                                {/* Line Numbers */}
                                <div className="flex flex-col text-right text-white/20 select-none pr-3 sm:pr-4 border-r border-white/5 mr-3 sm:mr-4 h-full shrink-0">
                                    {codeLines.map((_, i) => (
                                        <span key={i} className={i <= displayedLines ? "opacity-100" : "opacity-0"}>{i + 1}</span>
                                    ))}
                                </div>

                                {/* Code Typewriter Area */}
                                <div className="flex flex-col min-w-0">
                                    {codeLines.map((line, i) => renderLine(i, line))}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
