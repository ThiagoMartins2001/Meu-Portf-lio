"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Code, X } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { useLenis } from "lenis/react";

export function Projects() {
    const { dict } = useLanguage();
    const [emblaRef, emblaApi] = useEmblaCarousel({
        align: "start",
        loop: false,
    });

    const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
    const [nextBtnEnabled, setNextBtnEnabled] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
    const [iframeUrl, setIframeUrl] = useState<string | null>(null);
    const [modalOrigin, setModalOrigin] = useState({ x: 0, y: 0 });
    const lenis = useLenis();

    const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
        setPrevBtnEnabled(emblaApi.canScrollPrev());
        setNextBtnEnabled(emblaApi.canScrollNext());
    }, [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;
        setScrollSnaps(emblaApi.scrollSnapList());
        onSelect();
        emblaApi.on("select", onSelect);
        emblaApi.on("reInit", onSelect);
    }, [emblaApi, onSelect]);

    // Previne a rolagem do fundo (body) quando o modal estiver aberto
    useEffect(() => {
        if (iframeUrl) {
            document.body.style.overflow = "hidden";
            lenis?.stop();
        } else {
            document.body.style.overflow = "";
            lenis?.start();
        }

        return () => {
            document.body.style.overflow = "";
            lenis?.start();
        };
    }, [iframeUrl, lenis]);

    return (
        <section
            id="projetos"
            className="py-16 sm:py-20 lg:py-24 px-4 md:px-6 bg-transparent scroll-mt-28 relative z-10"
        >
            <div className="container mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-8 sm:mb-12 max-w-3xl"
                >
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-white">
                        {dict.projects.title} <span className="accent-gradient-text">{dict.projects.subtitle}</span>
                    </h2>
                    <p className="text-[#94A3B8] text-base md:text-lg">
                        {dict.projects.description}
                    </p>
                </motion.div>

                <div className="relative">
                    <div className="overflow-hidden" ref={emblaRef}>
                        <div className="flex gap-6 pb-8">
                            {dict.projects.items.map((project, index) => (
                                <div
                                    key={index}
                                    className="flex-[0_0_100%] sm:flex-[0_0_85%] lg:flex-[0_0_48%] min-w-0"
                                >
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        className="relative h-[400px] sm:h-[440px] lg:h-[480px] rounded-xl overflow-hidden group border border-[rgba(230,240,250,0.12)] bg-[#0B101B]"
                                    >
                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            className="object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-60"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#090D16] via-[#090D16]/80 to-transparent" />
                                        
                                        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 lg:p-8 flex flex-col justify-end">
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {project.tags.map((tag, tagIndex) => (
                                                    <span
                                                        key={tagIndex}
                                                        className="px-3 py-1 font-mono bg-[#090D16]/80 border border-[rgba(230,240,250,0.12)] text-[#E6F0FA] text-[11px] uppercase tracking-wider rounded"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                            
                                            <h3 className="text-2xl font-bold text-white mb-3">
                                                {project.title}
                                            </h3>
                                            <p className="text-[#94A3B8] mb-8 text-sm line-clamp-3 leading-relaxed">
                                                {project.description}
                                            </p>
                                            
                                            <div className="flex flex-wrap items-center gap-3 sm:gap-6">
                                                {project.demo && (
                                                    <>
                                                        <button
                                                            onClick={(e) => {
                                                                setModalOrigin({
                                                                    x: e.clientX,
                                                                    y: e.clientY
                                                                });
                                                                setIframeUrl(project.demo!);
                                                            }}
                                                            className="px-6 py-2.5 bg-[#2563EB] hover:bg-[#60A5FA] text-white font-semibold text-sm rounded transition-colors flex items-center gap-2"
                                                        >
                                                            Ver Detalhes &rarr;
                                                        </button>
                                                        <a
                                                            href={project.demo}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center justify-center px-4 py-2 rounded-md border border-[rgba(230,240,250,0.12)] bg-[#0B101B] text-[#E6F0FA] text-xs font-semibold tracking-[0.12em] uppercase hover:border-[rgba(230,240,250,0.28)] hover:text-white transition-all duration-200"
                                                        >
                                                            SITE
                                                        </a>
                                                    </>
                                                )}
                                                {project.github && (
                                                    <a
                                                        href={project.github}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#94A3B8] hover:text-white transition-colors"
                                                    >
                                                        <Code size={16} />
                                                        Source Code
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                        <div className="flex gap-2">
                            {scrollSnaps.map((_, index) => (
                                <button
                                    key={index}
                                    className={`h-1 rounded-full transition-all duration-300 ${
                                        index === selectedIndex
                                            ? "w-8 bg-[#2563EB]"
                                            : "w-8 bg-[rgba(230,240,250,0.12)]"
                                    }`}
                                    onClick={() => emblaApi?.scrollTo(index)}
                                />
                            ))}
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={scrollPrev}
                                disabled={!prevBtnEnabled}
                                className="w-10 h-10 rounded-full bg-[#0B101B] border border-[rgba(230,240,250,0.12)] flex items-center justify-center text-[#E6F0FA] hover:border-[rgba(230,240,250,0.28)] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                <ArrowLeft size={18} />
                            </button>
                            <button
                                onClick={scrollNext}
                                disabled={!nextBtnEnabled}
                                className="w-10 h-10 rounded-full bg-[#0B101B] border border-[rgba(230,240,250,0.12)] flex items-center justify-center text-[#E6F0FA] hover:border-[rgba(230,240,250,0.28)] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal Iframe */}
            <AnimatePresence>
                {iframeUrl && (
                    <motion.div
                        initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                        animate={{ opacity: 1, backdropFilter: "blur(8px)" }}
                        exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
                        transition={{ duration: 0.4 }}
                        className="fixed inset-0 top-0 left-0 right-0 bottom-0 z-[100] flex items-center justify-center bg-[#090D16]/80 p-2 sm:p-3"
                        onClick={() => setIframeUrl(null)}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.85 }}
                            transition={{ type: "spring", damping: 20, stiffness: 300, duration: 0.5 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-[1800px] h-[88vh] sm:h-[80vh] max-h-[92vh] sm:max-h-[80vh] bg-[#090D16] border border-[rgba(230,240,250,0.12)] rounded-xl overflow-hidden flex flex-col"
                        >
                            {/* Browser-like Header */}
                            <div className="flex items-center justify-between p-3 border-b border-[rgba(230,240,250,0.12)] bg-[#0B101B]">
                                <div className="flex items-center gap-4">
                                    <div className="flex gap-2 pl-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                                    </div>
                                    <div className="bg-[#090D16] px-4 py-1.5 rounded-md text-xs text-[#94A3B8] font-mono hidden sm:block max-w-md truncate border border-[rgba(230,240,250,0.12)]">
                                        {iframeUrl}
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIframeUrl(null)}
                                    className="text-[#94A3B8] hover:text-white transition-colors p-1 bg-[#090D16] hover:bg-white/5 rounded border border-[rgba(230,240,250,0.12)]"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                            
                            {/* Iframe Content */}
                            <div className="flex-1 w-full bg-white relative">
                                <iframe
                                    src={iframeUrl}
                                    className="absolute inset-0 w-full h-full border-none"
                                    title="Project Preview"
                                    loading="lazy"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
