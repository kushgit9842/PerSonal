"use client";

import React, { useEffect, useRef } from "react";

interface Dot {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  radius: number;
  depth: number; // 0 (far, barely reacts) → 1 (near, reacts strongly)
  driftPhase: number;
  driftSpeed: number;
  opacity: number;
}

const DOT_COLOR = "59, 130, 246"; // accent-blue, matches design tokens

export default function FloatingDots() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dots: Dot[] = [];
    let pointer = { x: 0, y: 0 };
    let animationId = 0;

    const DOT_COUNT = isTouch ? 40 : 70;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent?.clientWidth ?? window.innerWidth;
      height = parent?.clientHeight ?? window.innerHeight;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

      dots = Array.from({ length: DOT_COUNT }, () => {
        const depth = Math.random();
        const x = Math.random() * width;
        const y = Math.random() * height;
        return {
          x,
          y,
          baseX: x,
          baseY: y,
          radius: 1 + depth * 2.5,
          depth,
          driftPhase: Math.random() * Math.PI * 2,
          driftSpeed: 0.4 + depth * 0.6,
          opacity: 0.15 + depth * 0.35,
        };
      });
      pointer = { x: width / 2, y: height / 2 };
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    let time = 0;
    const draw = () => {
      time += 0.008;
      ctx.clearRect(0, 0, width, height);

      for (const dot of dots) {
        // Gentle constant drift, independent of the cursor
        const driftX = Math.cos(time * dot.driftSpeed + dot.driftPhase) * 8;
        const driftY = Math.sin(time * dot.driftSpeed * 0.8 + dot.driftPhase) * 10;

        // Parallax toward the cursor — nearer (larger) dots move more
        const dx = (pointer.x - width / 2) * dot.depth * 0.08;
        const dy = (pointer.y - height / 2) * dot.depth * 0.08;

        dot.x = dot.baseX + driftX + dx;
        dot.y = dot.baseY + driftY + dy;

        const gradient = ctx.createRadialGradient(
          dot.x,
          dot.y,
          0,
          dot.x,
          dot.y,
          dot.radius * 2.2
        );
        gradient.addColorStop(0, `rgba(${DOT_COLOR}, ${dot.opacity})`);
        gradient.addColorStop(1, `rgba(${DOT_COLOR}, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.radius * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    if (!isTouch) window.addEventListener("pointermove", handlePointerMove);

    if (!prefersReducedMotion) {
      draw();
    } else {
      // Draw a single static frame and stop
      draw();
      cancelAnimationFrame(animationId);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0"
      aria-hidden="true"
    />
  );
}
