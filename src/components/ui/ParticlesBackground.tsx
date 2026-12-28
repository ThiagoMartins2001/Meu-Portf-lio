"use client";

import { useEffect, useRef } from "react";

export function ParticlesBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let particles: Particle[] = [];

        // Resize
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        };

        // Particle Class
        class Particle {
            x: number;
            y: number;
            size: number;
            speedY: number;
            speedX: number;
            opacity: number;

            constructor() {
                this.x = Math.random() * canvas!.width;
                this.y = Math.random() * canvas!.height;
                // Subtle size
                this.size = Math.random() * 1.5 + 0.5;
                // Downward movement (snow)
                this.speedY = Math.random() * 0.5 + 0.2;
                // Slight drift
                this.speedX = Math.random() * 0.2 - 0.1;
                // Low opacity for "barely visible"
                this.opacity = Math.random() * 0.3 + 0.1;
            }

            update() {
                this.y += this.speedY;
                this.x += this.speedX;

                // Reset if goes off screen
                if (this.y > canvas!.height) {
                    this.y = 0 - this.size;
                    this.x = Math.random() * canvas!.width;
                }
                if (this.x > canvas!.width) {
                    this.x = 0;
                }
                if (this.x < 0) {
                    this.x = canvas!.width;
                }
            }

            draw() {
                ctx!.fillStyle = `rgba(230, 240, 250, ${this.opacity})`;
                ctx!.beginPath();
                ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx!.fill();
            }
        }

        const initParticles = () => {
            particles = [];
            const numberOfParticles = Math.floor((canvas.width * canvas.height) / 10000);

            for (let i = 0; i < numberOfParticles; i++) {
                particles.push(new Particle());
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach((particle) => {
                particle.update();
                particle.draw();
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        // Events
        window.addEventListener("resize", resize);

        // Init
        resize();
        animate();

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
        />
    );
}
