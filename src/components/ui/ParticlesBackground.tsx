"use client";

import { useEffect, useRef } from "react";

class Particle {
    x: number;
    y: number;
    size: number;
    speedY: number;
    speedX: number;
    opacity: number;
    viewWidth: number;
    viewHeight: number;

    constructor(viewWidth: number, viewHeight: number) {
        this.viewWidth = viewWidth;
        this.viewHeight = viewHeight;
        this.x = Math.random() * viewWidth;
        this.y = Math.random() * viewHeight;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedY = Math.random() * 0.5 + 0.2;
        this.speedX = Math.random() * 0.2 - 0.1;
        this.opacity = Math.random() * 0.3 + 0.1;
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;

        if (this.y > this.viewHeight) {
            this.y = 0 - this.size;
            this.x = Math.random() * this.viewWidth;
        }
        if (this.x > this.viewWidth) {
            this.x = 0;
        }
        if (this.x < 0) {
            this.x = this.viewWidth;
        }
    }

    draw(ctx: CanvasRenderingContext2D) {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

export function ParticlesBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let particles: Particle[] = [];
        let resizeTimeout: ReturnType<typeof setTimeout> | undefined;

        const getViewportSize = () => {
            const width = document.documentElement.clientWidth;
            const height = window.visualViewport?.height ?? window.innerHeight;
            return { width, height };
        };

        const initParticles = (width: number, height: number) => {
            particles = [];
            const isMobile = width < 640;
            const density = isMobile ? 18000 : 10000;
            const maxParticles = isMobile ? 40 : 140;
            const numberOfParticles = Math.min(
                maxParticles,
                Math.floor((width * height) / density)
            );

            for (let i = 0; i < numberOfParticles; i++) {
                particles.push(new Particle(width, height));
            }
        };

        const resize = () => {
            const { width, height } = getViewportSize();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            initParticles(width, height);
        };

        const scheduleResize = () => {
            if (resizeTimeout) clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(resize, 120);
        };

        const animate = () => {
            const { width, height } = getViewportSize();
            ctx.clearRect(0, 0, width, height);

            particles.forEach((particle) => {
                particle.update();
                particle.draw(ctx);
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        window.addEventListener("resize", scheduleResize);
        window.visualViewport?.addEventListener("resize", scheduleResize);

        resize();
        animate();

        return () => {
            window.removeEventListener("resize", scheduleResize);
            window.visualViewport?.removeEventListener("resize", scheduleResize);
            if (resizeTimeout) clearTimeout(resizeTimeout);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full max-w-full pointer-events-none z-0"
            aria-hidden="true"
        />
    );
}
