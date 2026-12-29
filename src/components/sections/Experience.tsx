"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, X } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLenis } from "lenis/react";
import { useLanguage } from "@/context/LanguageContext";

const AUTOPLAY_MS = 5500;

type ExperienceItem = {
    company: string;
    role: string;
    period: string;
    description: string[];
    techs: string[];
};

type EmblaApi = NonNullable<ReturnType<typeof useEmblaCarousel>[1]>;

type EmblaEngine = {
    options: { loop?: boolean };
    slideRegistry: number[][];
    slideLooper: {
        loopPoints: Array<{ index: number; target: () => number }>;
    };
};

function clamp(value: number, min: number, max: number) {
    return Math.min(max, Math.max(min, value));
}

function formatCount(index: number, total: number) {
    return `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
}

type DepthVariant = 1 | 2 | 3;

function depthSettings(variant: DepthVariant, isMobile: boolean, isTablet: boolean) {
    if (variant === 2) {
        return {
            maxRotate: isMobile ? 14 : isTablet ? 18 : 22,
            sideScale: isMobile ? 0.8 : 0.78,
            pull: isMobile ? 26 : isTablet ? 34 : 40,
            sideWidth: isMobile ? 86 : isTablet ? 62 : 58,
            depth: isMobile ? -90 : -180,
        };
    }

    if (variant === 3) {
        return {
            maxRotate: 0,
            sideScale: isMobile ? 0.86 : 0.84,
            pull: isMobile ? 30 : isTablet ? 40 : 48,
            sideWidth: isMobile ? 92 : isTablet ? 74 : 72,
            depth: isMobile ? -28 : -40,
        };
    }

    return {
        maxRotate: isMobile ? 8 : isTablet ? 11 : 12,
        sideScale: isMobile ? 0.9 : 0.9,
        pull: isMobile ? 16 : isTablet ? 20 : 24,
        sideWidth: isMobile ? 90 : isTablet ? 68 : 64,
        depth: isMobile ? -42 : -72,
    };
}

function applyCoverflow(emblaApi: EmblaApi, hoveredIndex: number | null = null, variant: DepthVariant = 1) {
    const engine = emblaApi.internalEngine() as unknown as EmblaEngine;
    const scrollProgress = emblaApi.scrollProgress();
    const snaps = emblaApi.scrollSnapList();
    const slides = emblaApi.slideNodes();
    const adjacent = snaps.length > 1 ? Math.abs(snaps[1] - snaps[0]) || 1 / snaps.length : 1;

    const width = window.innerWidth;
    const isMobile = width < 640;
    const isTablet = width < 1024;
    const { maxRotate, sideScale, pull, sideWidth, depth } = depthSettings(variant, isMobile, isTablet);

    snaps.forEach((scrollSnap, snapIndex) => {
        let diff = scrollSnap - scrollProgress;
        const slidesInSnap = engine.slideRegistry[snapIndex] ?? [snapIndex];

        slidesInSnap.forEach((slideIndex) => {
            if (engine.options.loop) {
                engine.slideLooper.loopPoints.forEach((loopItem) => {
                    const target = loopItem.target();
                    if (slideIndex === loopItem.index && target !== 0) {
                        const sign = Math.sign(target);
                        if (sign === -1) diff = scrollSnap - (1 + scrollProgress);
                        if (sign === 1) diff = scrollSnap + (1 - scrollProgress);
                    }
                });
            }

            const node = slides[slideIndex];
            if (!node) return;

            const normalized = diff / adjacent;
            const abs = Math.abs(normalized);
            const rotate = clamp(normalized, -1.7, 1.7) * maxRotate * -1;
            const hoverScale = slideIndex === hoveredIndex ? 1.02 : 1;
            const scale = (1 - Math.min(abs, 1.35) * (1 - sideScale)) * hoverScale;
            const translateX = normalized * -pull;
            const translateY = Math.min(abs, 1) * (isMobile ? 4 : 10);
            const translateZ = depth * Math.min(abs, 1);
            const zIndex = Math.round(50 - abs * 12);
            const opacity = abs > 1.45 ? clamp(1 - (abs - 1.45) * 1.4, 0, 1) : 1;

            const cardNode = node.querySelector<HTMLElement>("[data-experience-card]");
            if (cardNode) {
                cardNode.style.transform = `translateX(${translateX}%) translateY(${translateY}px) translateZ(${translateZ}px) rotateY(${rotate}deg) scale(${scale})`;
                cardNode.style.transformOrigin = "center center";
            }
            node.style.zIndex = String(Math.max(1, zIndex));
            node.style.opacity = String(opacity);

            const card = cardNode;
            if (!card) return;

            const t = clamp(abs, 0, 1);
            const cardWidth = 100 - t * (100 - sideWidth);
            card.style.width = `${cardWidth}%`;

            if (normalized < -0.04) {
                // Keep the left card against the center so it stays in view.
                card.style.marginLeft = "auto";
                card.style.marginRight = "0";
            } else if (normalized > 0.04) {
                card.style.marginLeft = "0";
                card.style.marginRight = "auto";
            } else {
                card.style.marginLeft = "auto";
                card.style.marginRight = "auto";
            }
        });
    });
}

function PeriodBadge({ period }: { period: string }) {
    return (
        <span className="inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full bg-white/5 px-2.5 py-1.5 font-mono text-[11px] text-[#b4b4bd] sm:text-[12.5px]">
            <Calendar size={13} className="shrink-0" />
            {period}
        </span>
    );
}

function TechTags({ techs, compact = false }: { techs: string[]; compact?: boolean }) {
    return (
        <div className={`mt-auto flex flex-wrap ${compact ? "gap-1.5 pt-3" : "gap-2 pt-4"}`}>
            {techs.map((tech) => (
                <span
                    key={tech}
                    className="rounded-full border border-[rgba(96,165,250,0.18)] bg-[rgba(37,99,235,0.10)] px-2.5 py-1 text-[11px] font-medium text-[#E6F0FA] sm:px-3 sm:text-xs"
                >
                    {tech}
                </span>
            ))}
        </div>
    );
}

function ActivityList({
    items,
    size = "card",
}: {
    items: string[];
    size?: "card" | "detail";
}) {
    const detail = size === "detail";

    return (
        <ul className={`flex flex-col ${detail ? "gap-4" : "gap-2.5 sm:gap-3"}`}>
            {items.map((item) => (
                <li
                    key={item}
                    className={`flex items-start gap-2.5 text-[#d4d4d8] ${
                        detail ? "text-base leading-relaxed sm:text-lg" : "text-[13px] leading-[1.45] sm:text-[14.5px]"
                    }`}
                >
                    <CheckCircle2
                        size={detail ? 20 : 16}
                        className="mt-0.5 shrink-0 text-[rgba(96,165,250,0.75)]"
                    />
                    <span className="min-w-0 break-words">{item}</span>
                </li>
            ))}
        </ul>
    );
}

export function Experience() {
    const { dict, language } = useLanguage();
    const copy = dict.experience;
    const items = copy.items as ExperienceItem[];

    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: true,
        align: "center",
        containScroll: false,
        duration: 28,
        skipSnaps: false,
    });

    const [selectedIndex, setSelectedIndex] = useState(0);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
    const [dragging, setDragging] = useState(false);
    const [pageHidden, setPageHidden] = useState(false);
    const [reduceMotion, setReduceMotion] = useState(false);
    const [slideDirection, setSlideDirection] = useState(1);
    const [mounted, setMounted] = useState(false);
    const [compactViewport, setCompactViewport] = useState(false);
    const [depthVariant, setDepthVariant] = useState<DepthVariant>(1);

    const lenis = useLenis();
    const dialogRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const carouselRef = useRef<HTMLDivElement>(null);
    const pointerOrigin = useRef<{ x: number; y: number } | null>(null);
    const dragMoved = useRef(false);
    const hoveredIndexRef = useRef<number | null>(null);
    hoveredIndexRef.current = hoveredIndex;
    const depthVariantRef = useRef<DepthVariant>(1);
    depthVariantRef.current = depthVariant;
    const expanded = expandedIndex !== null;
    const autoplayPaused = hoveredIndex !== null || expanded || dragging || pageHidden || reduceMotion;

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    const scrollPrev = useCallback(() => {
        emblaApi?.scrollPrev();
    }, [emblaApi]);

    const scrollNext = useCallback(() => {
        emblaApi?.scrollNext();
    }, [emblaApi]);

    const goTo = useCallback(
        (index: number) => {
            emblaApi?.scrollTo(index);
        },
        [emblaApi]
    );

    const closeExpanded = useCallback(() => {
        setExpandedIndex(null);
    }, []);

    const navigateExpanded = useCallback(
        (direction: -1 | 1) => {
            if (expandedIndex === null) return;
            const next = (expandedIndex + direction + items.length) % items.length;
            setSlideDirection(direction);
            setExpandedIndex(next);
            emblaApi?.scrollTo(next);
        },
        [emblaApi, expandedIndex, items.length]
    );

    useEffect(() => {
        if (!emblaApi) return;

        const onScroll = () => applyCoverflow(emblaApi, hoveredIndexRef.current, depthVariantRef.current);
        const onPointerDown = () => setDragging(true);
        const onPointerUp = () => setDragging(false);

        onSelect();
        applyCoverflow(emblaApi, hoveredIndexRef.current, depthVariantRef.current);

        emblaApi.on("select", onSelect);
        emblaApi.on("reInit", onSelect);
        emblaApi.on("reInit", onScroll);
        emblaApi.on("scroll", onScroll);
        emblaApi.on("select", onScroll);
        emblaApi.on("pointerDown", onPointerDown);
        emblaApi.on("pointerUp", onPointerUp);

        const onResize = () => applyCoverflow(emblaApi, hoveredIndexRef.current, depthVariantRef.current);
        window.addEventListener("resize", onResize);

        return () => {
            emblaApi.off("select", onSelect);
            emblaApi.off("reInit", onSelect);
            emblaApi.off("reInit", onScroll);
            emblaApi.off("scroll", onScroll);
            emblaApi.off("select", onScroll);
            emblaApi.off("pointerDown", onPointerDown);
            emblaApi.off("pointerUp", onPointerUp);
            window.removeEventListener("resize", onResize);
        };
    }, [emblaApi, onSelect]);

    useEffect(() => {
        if (!emblaApi) return;
        applyCoverflow(emblaApi, hoveredIndex, depthVariant);
    }, [emblaApi, hoveredIndex, depthVariant]);

    useEffect(() => {
        if (!emblaApi) return;
        emblaApi.reInit();
        applyCoverflow(emblaApi, hoveredIndexRef.current, depthVariantRef.current);
    }, [emblaApi, language]);

    useEffect(() => {
        if (!emblaApi || autoplayPaused) return;

        const id = window.setInterval(() => {
            emblaApi.scrollNext();
        }, AUTOPLAY_MS);

        return () => window.clearInterval(id);
    }, [emblaApi, autoplayPaused, selectedIndex]);

    useEffect(() => {
        setMounted(true);
        const media = window.matchMedia("(max-width: 639px)");
        const sync = () => setCompactViewport(media.matches);
        sync();
        media.addEventListener("change", sync);
        return () => media.removeEventListener("change", sync);
    }, []);

    useEffect(() => {
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        const sync = () => setReduceMotion(media.matches);
        sync();
        media.addEventListener("change", sync);
        return () => media.removeEventListener("change", sync);
    }, []);

    useEffect(() => {
        const onVisibility = () => setPageHidden(document.hidden);
        document.addEventListener("visibilitychange", onVisibility);
        return () => document.removeEventListener("visibilitychange", onVisibility);
    }, []);

    useEffect(() => {
        if (!expanded) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        lenis?.stop();
        closeRef.current?.focus();

        return () => {
            document.body.style.overflow = previousOverflow;
            lenis?.start();
            carouselRef.current?.focus();
        };
    }, [expanded, lenis]);

    useEffect(() => {
        if (!expanded) return;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                closeExpanded();
                return;
            }
            if (event.key === "ArrowRight") {
                event.preventDefault();
                navigateExpanded(1);
                return;
            }
            if (event.key === "ArrowLeft") {
                event.preventDefault();
                navigateExpanded(-1);
                return;
            }
            if (event.key !== "Tab" || !dialogRef.current) return;

            const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
                'button, [href], [tabindex]:not([tabindex="-1"])'
            );
            if (focusable.length === 0) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [expanded, closeExpanded, navigateExpanded]);

    const handleCardActivate = (index: number) => {
        if (dragMoved.current) return;

        if (index === selectedIndex) {
            setExpandedIndex(index);
            return;
        }

        goTo(index);
    };

    const onCarouselKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (expanded) return;

        if (event.key === "ArrowRight") {
            event.preventDefault();
            scrollNext();
        } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            scrollPrev();
        } else if ((event.key === "Enter" || event.key === " ") && event.target === event.currentTarget) {
            event.preventDefault();
            setExpandedIndex(selectedIndex);
        }
    };

    const expandedItem = expandedIndex === null ? null : items[expandedIndex];

    return (
        <section
            id="experiencia"
            className="relative z-10 scroll-mt-20 overflow-x-hidden px-4 py-16 sm:py-20 md:px-6 lg:py-24"
        >
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_700px_440px_at_50%_62%,rgba(37,99,235,0.14),transparent_75%)]" />

            <div className="container mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between lg:mb-12"
                >
                    <div className="min-w-0">
                        <h2 className="mb-3 text-3xl font-bold tracking-tight text-white sm:mb-4 sm:text-4xl lg:text-5xl">
                            {copy.title}{" "}
                            <span className="accent-gradient-text">{copy.titleAccent}</span>
                        </h2>
                        <p className="max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
                            {copy.description}
                        </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5 self-end">
                        <button
                            type="button"
                            onClick={scrollPrev}
                            aria-label={copy.previous}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#E6F0FA] transition-colors hover:border-white/25 hover:bg-white/10"
                        >
                            <ArrowLeft size={19} />
                        </button>
                        <button
                            type="button"
                            onClick={scrollNext}
                            aria-label={copy.next}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#3b82f6] bg-[#2563EB] text-white shadow-[0_0_22px_rgba(37,99,235,0.3)] transition-colors hover:bg-[#1d4ed8]"
                        >
                            <ArrowRight size={19} />
                        </button>
                    </div>
                </motion.div>

                <div className="mb-3 flex justify-end sm:mb-4">
                    <div
                        className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1"
                        role="group"
                        aria-label={copy.depth}
                    >
                        {([1, 2, 3] as const).map((variant) => (
                            <button
                                key={variant}
                                type="button"
                                aria-pressed={depthVariant === variant}
                                aria-label={copy.depthOption.replace("{n}", String(variant))}
                                onClick={() => setDepthVariant(variant)}
                                className={`h-8 w-8 rounded-full text-sm font-medium transition-colors ${
                                    depthVariant === variant
                                        ? "bg-[#2563EB] text-white"
                                        : "text-[#a1a1aa] hover:bg-white/10 hover:text-white"
                                }`}
                            >
                                {variant}
                            </button>
                        ))}
                    </div>
                </div>

                <div
                    ref={carouselRef}
                    role="region"
                    aria-roledescription="carousel"
                    aria-label={copy.carousel}
                    tabIndex={0}
                    onKeyDown={onCarouselKeyDown}
                    className="outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]"
                >
                    <div
                        className="overflow-hidden py-4 [perspective:1500px] sm:py-6"
                        ref={emblaRef}
                        onPointerDown={(event) => {
                            pointerOrigin.current = { x: event.clientX, y: event.clientY };
                            dragMoved.current = false;
                        }}
                        onPointerMove={(event) => {
                            const origin = pointerOrigin.current;
                            if (!origin) return;
                            if (Math.hypot(event.clientX - origin.x, event.clientY - origin.y) > 8) {
                                dragMoved.current = true;
                            }
                        }}
                    >
                        <div className="flex touch-pan-y [transform-style:preserve-3d]">
                            {items.map((exp, index) => {
                                const active = index === selectedIndex;
                                const showFull = active && !compactViewport;
                                const hovered = hoveredIndex === index;

                                return (
                                    <div
                                        key={index}
                                        className="relative min-w-0 flex-[0_0_74%] px-1.5 sm:flex-[0_0_62%] sm:px-2 lg:flex-[0_0_48%] [transform-style:preserve-3d]"
                                    >
                                        <button
                                            type="button"
                                            data-experience-card
                                            aria-current={active ? "true" : undefined}
                                            aria-label={active ? `${copy.details}: ${exp.role}` : `${exp.role}, ${exp.company}`}
                                            onClick={() => handleCardActivate(index)}
                                            onPointerEnter={(event) => {
                                                if (event.pointerType !== "mouse") return;
                                                setHoveredIndex(index);
                                            }}
                                            onPointerLeave={(event) => {
                                                if (event.pointerType !== "mouse") return;
                                                setHoveredIndex((current) => (current === index ? null : current));
                                            }}
                                            className={`flex h-[440px] w-full cursor-pointer flex-col rounded-2xl border p-5 text-left transition-[border-color,box-shadow] duration-300 sm:h-[470px] sm:p-6 lg:h-[510px] lg:p-7 ${
                                                active
                                                    ? "border-[rgba(96,165,250,0.48)] bg-[linear-gradient(160deg,#151515_0%,#111_55%)] shadow-[0_0_0_1px_rgba(37,99,235,0.12),0_20px_60px_rgba(0,0,0,0.5),0_0_45px_rgba(37,99,235,0.12)]"
                                                    : "border-white/13 bg-[#111] shadow-[0_18px_45px_rgba(0,0,0,0.35)]"
                                            }`}
                                        >
                                            {showFull ? (
                                                <>
                                                    <h3 className="text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl lg:text-[25px]">
                                                        {exp.role}
                                                    </h3>
                                                    <div className="mt-2 flex items-start justify-between gap-3">
                                                        <p className="min-w-0 text-sm font-medium leading-snug text-[#60A5FA] sm:text-base">
                                                            {exp.company}
                                                        </p>
                                                        <PeriodBadge period={exp.period} />
                                                    </div>
                                                    <div className="mt-4 min-h-0 flex-1 overflow-y-auto border-t border-white/7 pt-4">
                                                        <ActivityList items={exp.description} />
                                                    </div>
                                                </>
                                            ) : (
                                                <>
                                                    <PeriodBadge period={exp.period} />
                                                    <h3 className="mt-4 text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl lg:text-[24px]">
                                                        {exp.role}
                                                    </h3>
                                                    <p className="mt-2 text-sm font-medium leading-snug text-[#60A5FA] sm:text-[15px]">
                                                        {exp.company}
                                                    </p>
                                                    <div className="mt-4 min-h-0 flex-1 overflow-hidden border-t border-white/7 pt-4">
                                                        <ActivityList items={exp.description.slice(0, compactViewport && active ? 2 : 1)} />
                                                        <p className="mt-4 text-[13px] font-semibold text-[#60A5FA]">
                                                            {copy.seeAll.replace("{n}", String(exp.description.length))}
                                                        </p>
                                                    </div>
                                                </>
                                            )}

                                            <TechTags techs={exp.techs} compact={!showFull} />
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="mt-2 flex items-center justify-between gap-3 sm:mt-3">
                    <p className="hidden min-w-0 text-[13px] text-[#a1a1aa] md:block">{copy.hint}</p>
                    <p className="min-w-0 flex-1 text-[13px] leading-snug text-[#a1a1aa] md:hidden">{copy.hintMobile}</p>

                    <div className="flex shrink-0 items-center gap-2" role="tablist" aria-label={copy.carousel}>
                        {items.map((exp, index) => (
                            <button
                                key={`${exp.company}-dot`}
                                type="button"
                                role="tab"
                                aria-selected={index === selectedIndex}
                                aria-label={`${exp.role}, ${exp.company}`}
                                onClick={() => goTo(index)}
                                className={`h-2 rounded-full transition-all duration-300 ${
                                    index === selectedIndex
                                        ? "w-7 bg-[#2563EB] shadow-[0_0_10px_rgba(37,99,235,0.6)]"
                                        : "w-2 bg-[#3f3f46] hover:bg-[#52525b]"
                                }`}
                            />
                        ))}
                    </div>

                    <span className="shrink-0 whitespace-nowrap font-mono text-[13px] text-[#E6F0FA]" aria-live="polite">
                        {formatCount(selectedIndex, items.length)}
                    </span>
                </div>
            </div>

            {mounted && createPortal(
                <AnimatePresence>
                {expandedItem && expandedIndex !== null && (
                    <motion.div
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 pt-16 backdrop-blur-md sm:p-6 sm:pt-20"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.28 }}
                        onClick={closeExpanded}
                    >
                        <button
                            type="button"
                            onClick={(event) => {
                                event.stopPropagation();
                                navigateExpanded(-1);
                            }}
                            aria-label={copy.previous}
                            className="absolute left-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#E6F0FA] transition-colors hover:bg-white/10 sm:inline-flex lg:left-8"
                        >
                            <ArrowLeft size={20} />
                        </button>
                        <button
                            type="button"
                            onClick={(event) => {
                                event.stopPropagation();
                                navigateExpanded(1);
                            }}
                            aria-label={copy.next}
                            className="absolute right-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#3b82f6] bg-[#2563EB] text-white shadow-[0_0_22px_rgba(37,99,235,0.3)] transition-colors hover:bg-[#1d4ed8] sm:inline-flex lg:right-8"
                        >
                            <ArrowRight size={20} />
                        </button>

                        <motion.div
                            ref={dialogRef}
                            role="dialog"
                            aria-modal="true"
                            aria-label={copy.details}
                            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 18 }}
                            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
                            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
                            transition={{ type: "spring", stiffness: 280, damping: 28 }}
                            onClick={(event) => event.stopPropagation()}
                            className="relative flex max-h-[calc(100vh-5.5rem)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[rgba(96,165,250,0.48)] bg-[linear-gradient(160deg,#151515_0%,#111_55%)] shadow-[0_0_0_1px_rgba(37,99,235,0.12),0_24px_70px_rgba(0,0,0,0.55),0_0_50px_rgba(37,99,235,0.14)] sm:max-h-[calc(100vh-7rem)]"
                        >
                            <button
                                ref={closeRef}
                                type="button"
                                onClick={closeExpanded}
                                aria-label={copy.close}
                                className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#E6F0FA] transition-colors hover:border-[rgba(96,165,250,0.35)] hover:bg-[rgba(37,99,235,0.16)] hover:text-white sm:right-4 sm:top-4"
                            >
                                <X size={16} />
                            </button>

                            <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5 pt-12 sm:px-8 sm:pb-7 sm:pt-10">
                                <AnimatePresence mode="wait" custom={slideDirection}>
                                    <motion.div
                                        key={`${language}-${expandedIndex}`}
                                        custom={slideDirection}
                                        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: slideDirection * 28 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: slideDirection * -20 }}
                                        transition={{ duration: 0.22 }}
                                    >
                                        <p className="mb-3 font-mono text-xs text-[#a1a1aa]">
                                            {formatCount(expandedIndex, items.length)}
                                        </p>
                                        <h3 className="pr-10 text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                                            {expandedItem.role}
                                        </h3>
                                        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                            <p className="text-base font-medium text-[#60A5FA] sm:text-lg">
                                                {expandedItem.company}
                                            </p>
                                            <PeriodBadge period={expandedItem.period} />
                                        </div>

                                        <div className="mt-6 border-t border-white/7 pt-6">
                                            <ActivityList items={expandedItem.description} size="detail" />
                                        </div>

                                        <TechTags techs={expandedItem.techs} />
                                    </motion.div>
                                </AnimatePresence>
                            </div>

                            <div className="flex items-center justify-between border-t border-white/7 px-5 py-3 sm:hidden">
                                <button
                                    type="button"
                                    onClick={() => navigateExpanded(-1)}
                                    aria-label={copy.previous}
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#E6F0FA]"
                                >
                                    <ArrowLeft size={18} />
                                </button>
                                <span className="font-mono text-xs text-[#E6F0FA]">
                                    {formatCount(expandedIndex, items.length)}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => navigateExpanded(1)}
                                    aria-label={copy.next}
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3b82f6] bg-[#2563EB] text-white"
                                >
                                    <ArrowRight size={18} />
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>,
                document.body
            )}
        </section>
    );
}
