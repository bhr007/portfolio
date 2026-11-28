"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseAlpha: number;
  color: string;
  originalX: number;
  originalY: number;
}

export default function DiffusionCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const dpr = window.devicePixelRatio || 1;

    const updateSize = () => {
      if (!canvas) return;
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };

    updateSize();

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    if (prefersReducedMotion || isMobile) return;

    const particleCount = 160;

    const updateParticles = () => {
      const isDark = document.documentElement.classList.contains("dark");
      // Bold, highly saturated colors for light mode, vibrant neon for dark mode
      const colors = isDark
        ? ["#ff6600", "#00f0ff", "#9d4edd", "#38bdf8", "#ff3366", "#f59e0b"]
        : ["#e11d48", "#2563eb", "#7c3aed", "#d97706", "#059669", "#ea580c"];

      const width = window.innerWidth;
      const height = window.innerHeight;
      const newParticles: Particle[] = [];

      for (let i = 0; i < particleCount; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        newParticles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          size: isDark ? (Math.random() * 2.5 + 1.2) : (Math.random() * 3.5 + 2.0),
          baseAlpha: isDark ? (Math.random() * 0.7 + 0.3) : (Math.random() * 0.6 + 0.4),
          color: colors[Math.floor(Math.random() * colors.length)],
          originalX: x,
          originalY: y,
        });
      }
      return newParticles;
    };

    let particles = updateParticles();

    const observer = new MutationObserver(() => {
      particles = updateParticles();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    let mouseX = -1000;
    let mouseY = -1000;
    let isHovered = false;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      isHovered = true;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
      isHovered = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    const handleResize = () => {
      updateSize();
      particles = updateParticles();
    };
    window.addEventListener("resize", handleResize);

    let isVisible = true;
    const handleVisibilityChange = () => {
      isVisible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const render = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const curWidth = window.innerWidth;
      const curHeight = window.innerHeight;
      const isDark = document.documentElement.classList.contains("dark");

      ctx.clearRect(0, 0, curWidth, curHeight);

      // Atmospheric gradient
      const gradient = ctx.createRadialGradient(
        curWidth * 0.5,
        curHeight * 0.25,
        100,
        curWidth * 0.5,
        curHeight * 0.25,
        curWidth * 0.85
      );
      if (isDark) {
        gradient.addColorStop(0, "rgba(255, 102, 0, 0.08)");
        gradient.addColorStop(0.5, "rgba(0, 240, 255, 0.04)");
        gradient.addColorStop(1, "transparent");
      } else {
        gradient.addColorStop(0, "rgba(217, 119, 6, 0.05)");
        gradient.addColorStop(0.5, "rgba(37, 99, 235, 0.03)");
        gradient.addColorStop(1, "transparent");
      }
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, curWidth, curHeight);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.vx += (Math.random() - 0.5) * 0.08;
        p.vy += (Math.random() - 0.5) * 0.08;

        p.vx *= 0.96;
        p.vy *= 0.96;

        p.x += p.vx;
        p.y += p.vy;

        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 220;

        if (isHovered && dist < maxDist) {
          const force = (1 - dist / maxDist) * 5;
          p.x -= (dx / dist) * force * 3.5;
          p.y -= (dy / dist) * force * 3.5;
        } else {
          p.x += (p.originalX - p.x) * 0.025;
          p.y += (p.originalY - p.y) * 0.025;
        }

        if (p.x < 0) p.x = curWidth;
        if (p.x > curWidth) p.x = 0;
        if (p.y < 0) p.y = curHeight;
        if (p.y > curHeight) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.baseAlpha;
        ctx.shadowBlur = isDark ? 12 : 10;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1.0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hidden md:block fixed inset-0 pointer-events-none z-50 opacity-100 dark:mix-blend-screen"
      aria-hidden="true"
    />
  );
}
