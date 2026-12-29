"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLenis } from "lenis/react";
import { useLanguage } from "@/context/LanguageContext";

const ROTATION_MS_PER_CARD = 8000;
const STEP_MS = 520;
const DRAG_THRESHOLD = 8;

type ExperienceItem = {
    company: string;
    role: string;
    period: string;
    description: string[];
    techs: string[];
};

type StepAnimation = {
    from: number;
    delta: number;
    start: number;
    duration: number;
};

function clamp(value: number, min: number, max: number) {
    return Math.min(max, Math.max(min, value));
}

function wrapProgress(value: number, count: number) {
    return ((value % count) + count) % count;
}

function wrappedDiff(index: number, progress: number, count: number) {
    let diff = wrapProgress(index - progress, count);
    if (diff > count / 2) diff -= count;
    return diff;
}

function nearestIndex(progress: number, count: number) {
    return Math.round(progress) % count;
}

function shortestDelta(from: number, to: number, count: number) {
    let delta = wrapProgress(to - from, count);
    if (delta > count / 2) delta -= count;
    return delta;
}

function stepTarget(progress: number, direction: -1 | 1) {
    if (direction === 1) return Math.floor(progress + 1e-4) + 1;
    return Math.ceil(progress - 1e-4) - 1;
}

function easeOutCubic(t: number) {
    return 1 - (1 - t) ** 3;
}

function smoothstep(value: number) {
    const t = clamp(value, 0, 1);
    return t * t * (3 - 2 * t);
}

function frontness(abs: number) {
    return smoothstep(1 - clamp(abs, 0, 1));
}

function formatCount(index: number, total: number) {
    return `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
}

function depthSettings(isMobile: boolean, isTablet: boolean) {
    return {
        maxRotate: 0,
        sideScale: isMobile ? 0.88 : 0.86,
        pull: isMobile ? 14 : isTablet ? 18 : 22,
        sideWidth: isMobile ? 95 : isTablet ? 82 : 80,
        depth: isMobile ? -28 : -40,
    };
}

function applyCoverflow(slides: HTMLElement[], progress: number, hoveredIndex: number | null = null) {
    const count = slides.length;
    if (count === 0) return;

    const width = window.innerWidth;
    const isMobile = width < 640;
    const isTablet = width < 1024;
    const { maxRotate, sideScale, pull, sideWidth, depth } = depthSettings(isMobile, isTablet);
    const slideWidth = slides[0]?.offsetWidth ?? 0;

    slides.forEach((node, slideIndex) => {
        const normalized = wrappedDiff(slideIndex, progress, count);
        const abs = Math.abs(normalized);
        const rotate = clamp(normalized, -1.7, 1.7) * maxRotate * -1;
        const hoverScale = slideIndex === hoveredIndex ? 1.02 : 1;
        const scale = (1 - Math.min(abs, 1.35) * (1 - sideScale)) * hoverScale;
        const translateX = normalized * -pull;
        const translateY = Math.min(abs, 1) * (isMobile ? 4 : 10);
        const translateZ = depth * Math.min(abs, 1);
        const front = frontness(abs);
        const zIndex = Math.round(40 + front * 20);
        const farFade = abs > 1.45 ? clamp(1 - (abs - 1.45) * 1.4, 0, 1) : 1;
        const opacity = farFade * (0.82 + 0.18 * front);

        node.style.transform = `translateX(calc(-50% + ${normalized * slideWidth}px))`;
        node.style.zIndex = String(Math.max(1, zIndex));
        node.style.opacity = String(opacity);

        const cardNode = node.querySelector<HTMLElement>("[data-experience-card]");
        if (!cardNode) return;

        const t = clamp(abs, 0, 1);
        const cardWidth = 100 - t * (100 - sideWidth);
        const unusedPx = slideWidth * (1 - cardWidth / 100);
        const alignShift = -clamp(normalized, -1, 1) * (unusedPx / 2);

        cardNode.style.width = `${cardWidth}%`;
        cardNode.style.marginLeft = "auto";
        cardNode.style.marginRight = "auto";
        cardNode.style.transform = `translateX(calc(${translateX}% + ${alignShift}px)) translateY(${translateY}px) translateZ(${translateZ}px) rotateY(${rotate}deg) scale(${scale})`;
        cardNode.style.transformOrigin = "center center";
        cardNode.style.setProperty("--front", front.toFixed(3));
        cardNode.style.borderColor = `color-mix(in srgb, rgba(255,255,255,0.13), rgba(96,165,250,0.48) ${Math.round(front * 100)}%)`;
        cardNode.style.backgroundColor = "#111";
        cardNode.style.backgroundImage = `linear-gradient(160deg, rgba(21,21,21,${front}) 0%, rgba(17,17,17,${front}) 55%)`;
        cardNode.style.boxShadow = `0 0 0 1px rgba(37,99,235,${0.12 * front}), 0 ${18 + 2 * front}px ${45 + 15 * front}px rgba(0,0,0,${0.35 + 0.15 * front}), 0 0 ${45 * front}px rgba(37,99,235,${0.12 * front})`;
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

    const [selectedIndex, setSelectedIndex] = useState(0);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
    const [dragging, setDragging] = useState(false);
    const [pageHidden, setPageHidden] = useState(false);
    const [reduceMotion, setReduceMotion] = useState(false);
    const [slideDirection, setSlideDirection] = useState(1);
    const [mounted, setMounted] = useState(false);
    const [compactViewport, setCompactViewport] = useState(false);

    const lenis = useLenis();
    const dialogRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const carouselRef = useRef<HTMLDivElement>(null);
    const viewportRef = useRef<HTMLDivElement>(null);
    const dragMoved = useRef(false);
    const dragState = useRef<{ startX: number; startProgress: number; lastProgress: number } | null>(null);
    const progressRef = useRef(0);
    const stepRef = useRef<StepAnimation | null>(null);
    const hoveredIndexRef = useRef<number | null>(null);
    const pausedRef = useRef(false);
    const selectedIndexRef = useRef(0);
    hoveredIndexRef.current = hoveredIndex;
    const expanded = expandedIndex !== null;
    pausedRef.current = hoveredIndex !== null || expanded || dragging || pageHidden;

    const slides = useCallback(() => {
        return Array.from(viewportRef.current?.querySelectorAll<HTMLElement>("[data-experience-slide]") ?? []);
    }, []);

    const renderCoverflow = useCallback(() => {
        applyCoverflow(slides(), progressRef.current, hoveredIndexRef.current);
        const nextIndex = nearestIndex(progressRef.current, items.length);
        if (nextIndex !== selectedIndexRef.current) {
            selectedIndexRef.current = nextIndex;
            setSelectedIndex(nextIndex);
        }
    }, [items.length, slides]);

    const startStep = useCallback(
        (delta: number) => {
            if (Math.abs(delta) < 1e-4) return;
            stepRef.current = {
                from: progressRef.current,
                delta,
                start: performance.now(),
                duration: STEP_MS,
            };
        },
        []
    );

    const scrollPrev = useCallback(() => {
        const target = stepTarget(progressRef.current, -1);
        startStep(target - progressRef.current);
    }, [startStep]);

    const scrollNext = useCallback(() => {
        const target = stepTarget(progressRef.current, 1);
        startStep(target - progressRef.current);
    }, [startStep]);

    const goTo = useCallback(
        (index: number) => {
            startStep(shortestDelta(progressRef.current, index, items.length));
        },
        [items.length, startStep]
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
            progressRef.current = next;
            stepRef.current = null;
            selectedIndexRef.current = next;
            setSelectedIndex(next);
        },
        [expandedIndex, items.length]
    );

    useEffect(() => {
        let frame = 0;
        let last = performance.now();

        const tick = (now: number) => {
            const dt = Math.min(48, now - last);
            last = now;
            const step = stepRef.current;

            if (step) {
                const t = clamp((now - step.start) / step.duration, 0, 1);
                progressRef.current = wrapProgress(step.from + step.delta * easeOutCubic(t), items.length);
                if (t >= 1) {
                    progressRef.current = wrapProgress(step.from + step.delta, items.length);
                    stepRef.current = null;
                }
            } else if (!pausedRef.current && !dragState.current) {
                progressRef.current = wrapProgress(
                    progressRef.current + dt / ROTATION_MS_PER_CARD,
                    items.length
                );
            }

            renderCoverflow();
            frame = window.requestAnimationFrame(tick);
        };

        frame = window.requestAnimationFrame(tick);
        return () => window.cancelAnimationFrame(frame);
    }, [items.length, renderCoverflow]);

    useEffect(() => {
        renderCoverflow();
    }, [hoveredIndex, language, renderCoverflow]);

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
        onVisibility();
        document.addEventListener("visibilitychange", onVisibility);
        return () => document.removeEventListener("visibilitychange", onVisibility);
    }, []);

    useEffect(() => {
        const endDrag = () => {
            const drag = dragState.current;
            if (!drag) {
                setDragging(false);
                return;
            }

            dragState.current = null;
            setDragging(false);

            if (!dragMoved.current) return;

            const direction: -1 | 1 = drag.lastProgress >= drag.startProgress ? 1 : -1;
            const target = stepTarget(progressRef.current, direction);
            startStep(target - progressRef.current);
        };

        window.addEventListener("pointerup", endDrag);
        window.addEventListener("pointercancel", endDrag);
        return () => {
            window.removeEventListener("pointerup", endDrag);
            window.removeEventListener("pointercancel", endDrag);
        };
    }, [startStep]);

    useEffect(() => {
        if (expanded) return;

        const hoveredCard = document.querySelector<HTMLElement>("[data-experience-card]:hover");
        const index = hoveredCard?.dataset.experienceIndex;
        setHoveredIndex(index == null ? null : Number(index));
    }, [expanded]);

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
        setExpandedIndex(index);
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
                </motion.div>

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
                        className="group relative"
                        onPointerLeave={(event) => {
                            if (event.pointerType !== "mouse") return;
                            setHoveredIndex(null);
                        }}
                    >
                        <button
                            type="button"
                            onClick={scrollPrev}
                            aria-label={copy.previous}
                            className="absolute left-1 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#2563EB] bg-[#2563EB] text-white opacity-0 shadow-[0_0_22px_rgba(37,99,235,0.3)] transition-[opacity,background-color] duration-200 pointer-events-none hover:bg-[#1d4ed8] focus-visible:pointer-events-auto focus-visible:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100 sm:left-2 [@media(hover:hover)_and_(pointer:fine)]:flex"
                        >
                            <ArrowLeft size={19} />
                        </button>
                        <button
                            type="button"
                            onClick={scrollNext}
                            aria-label={copy.next}
                            className="absolute right-1 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#2563EB] bg-[#2563EB] text-white opacity-0 shadow-[0_0_22px_rgba(37,99,235,0.3)] transition-[opacity,background-color] duration-200 pointer-events-none hover:bg-[#1d4ed8] focus-visible:pointer-events-auto focus-visible:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100 sm:right-2 [@media(hover:hover)_and_(pointer:fine)]:flex"
                        >
                            <ArrowRight size={19} />
                        </button>
                    <div
                        className="overflow-hidden py-4 [perspective:1500px] sm:py-6"
                        ref={viewportRef}
                        onPointerDown={(event) => {
                            if (event.pointerType === "mouse" && event.button !== 0) return;
                            dragMoved.current = false;
                            stepRef.current = null;
                            dragState.current = {
                                startX: event.clientX,
                                startProgress: progressRef.current,
                                lastProgress: progressRef.current,
                            };
                            setDragging(true);
                            event.currentTarget.setPointerCapture(event.pointerId);
                        }}
                        onPointerMove={(event) => {
                            const drag = dragState.current;
                            if (!drag) return;
                            const dx = event.clientX - drag.startX;
                            if (Math.abs(dx) > DRAG_THRESHOLD) dragMoved.current = true;
                            if (!dragMoved.current) return;

                            const slideWidth = slides()[0]?.offsetWidth || 1;
                            drag.lastProgress = drag.startProgress - dx / slideWidth;
                            progressRef.current = wrapProgress(drag.lastProgress, items.length);
                            renderCoverflow();
                        }}
                    >
                        <div className="relative h-[456px] touch-pan-y [transform-style:preserve-3d] sm:h-[487px] lg:h-[529px]">
                            {items.map((exp, index) => {
                                const active = index === selectedIndex;
                                const focusItems = compactViewport ? exp.description.slice(0, 2) : exp.description;

                                return (
                                    <div
                                        key={index}
                                        data-experience-slide
                                        className="absolute top-0 left-1/2 h-full w-[76%] px-1.5 sm:w-[64%] sm:px-2 lg:w-[50%] [transform-style:preserve-3d]"
                                    >
                                        <button
                                            type="button"
                                            data-experience-card
                                            data-experience-index={index}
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
                                            className="relative flex h-[456px] w-full cursor-pointer flex-col rounded-2xl border border-white/13 bg-[#111] p-5 text-left shadow-[0_18px_45px_rgba(0,0,0,0.35)] sm:h-[487px] sm:p-6 lg:h-[529px] lg:p-[1.875rem]"
                                            style={{ ["--front" as string]: index === 0 ? 1 : 0 }}
                                        >
                                            <div className="relative min-h-0 flex-1">
                                                <div
                                                    className="flex h-full min-h-0 flex-col"
                                                    style={{ opacity: "calc(1 - var(--front, 0))" }}
                                                >
                                                    <PeriodBadge period={exp.period} />
                                                    <h3 className="mt-4 text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl lg:text-[24px]">
                                                        {exp.role}
                                                    </h3>
                                                    <p className="mt-2 text-sm font-medium leading-snug text-[#60A5FA] sm:text-[15px]">
                                                        {exp.company}
                                                    </p>
                                                    <div className="mt-4 min-h-0 flex-1 overflow-hidden border-t border-white/7 pt-4">
                                                        <ActivityList items={exp.description.slice(0, 1)} />
                                                        <p className="mt-4 text-[13px] font-semibold text-[#60A5FA]">
                                                            {copy.seeAll.replace("{n}", String(exp.description.length))}
                                                        </p>
                                                    </div>
                                                    <TechTags techs={exp.techs} compact />
                                                </div>
                                                <div
                                                    className="absolute inset-0 flex min-h-0 flex-col"
                                                    style={{ opacity: "var(--front, 0)" }}
                                                >
                                                    {compactViewport ? (
                                                        <>
                                                            <PeriodBadge period={exp.period} />
                                                            <h3 className="mt-4 text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl lg:text-[24px]">
                                                                {exp.role}
                                                            </h3>
                                                            <p className="mt-2 text-sm font-medium leading-snug text-[#60A5FA] sm:text-[15px]">
                                                                {exp.company}
                                                            </p>
                                                            <div className="mt-4 min-h-0 flex-1 overflow-hidden border-t border-white/7 pt-4">
                                                                <ActivityList items={focusItems} />
                                                                <p className="mt-4 text-[13px] font-semibold text-[#60A5FA]">
                                                                    {copy.seeAll.replace("{n}", String(exp.description.length))}
                                                                </p>
                                                            </div>
                                                        </>
                                                    ) : (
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
                                                    )}
                                                    <TechTags techs={exp.techs} compact={compactViewport} />
                                                </div>
                                            </div>
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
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
                            className="absolute left-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#2563EB] bg-[#2563EB] text-white shadow-[0_0_22px_rgba(37,99,235,0.3)] transition-colors hover:bg-[#1d4ed8] sm:inline-flex lg:left-8"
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
                            className="absolute right-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#2563EB] bg-[#2563EB] text-white shadow-[0_0_22px_rgba(37,99,235,0.3)] transition-colors hover:bg-[#1d4ed8] sm:inline-flex lg:right-8"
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
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2563EB] bg-[#2563EB] text-white shadow-[0_0_22px_rgba(37,99,235,0.3)]"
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
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2563EB] bg-[#2563EB] text-white shadow-[0_0_22px_rgba(37,99,235,0.3)]"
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
