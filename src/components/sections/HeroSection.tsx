"use client";

import React, { Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";


import { getPersonalInfo } from "@/lib/data";

// Lazy-load Three.js canvas — never SSR
const HeroScene = dynamic(
  () => import("@/components/three/HeroScene"),
  {
    ssr: false,
    loading: () => <div className="hero-canvas-fallback" />,
  }
);

// Lazy-load the floating dot field — canvas-based, never SSR
const FloatingDots = dynamic(
  () => import("@/components/three/FloatingDots"),
  { ssr: false }
);

const motionQuery = "(prefers-reduced-motion: no-preference)";
function subscribeToMotion(callback: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export default function HeroSection() {
  const allowMotion = useSyncExternalStore(subscribeToMotion, () => window.matchMedia(motionQuery).matches, () => false);
  const personal = getPersonalInfo();
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !allowMotion) return;

    let ticking = false;

    const updateProgress = () => {
      const rect = section.getBoundingClientRect();
      const height = rect.height || 1;
      // 0 while hero fills the viewport, → 1 as it scrolls fully out of view
      const progress = Math.min(1, Math.max(0, -rect.top / height));
      setScrollProgress(progress);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [allowMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex items-center justify-center overflow-hidden pb-8 pt-24 sm:pb-12 sm:pt-32"
    >
      {/* 3D Background Canvas — minimal wireframe line-art, off-center */}
      <Suspense fallback={<div className="hero-canvas-fallback" />}>
        {allowMotion && <HeroScene scrollProgress={scrollProgress} />}
      </Suspense>

      {/* Floating dot field — antigravity-style, cursor-reactive parallax */}
      <Suspense fallback={null}>
        {allowMotion && <FloatingDots />}
      </Suspense>

      {/* Ambient gradient blobs */}
      <div className="gradient-blob absolute left-1/4 top-1/4 h-96 w-96 bg-[var(--accent-blue)]" />
      <div className="gradient-blob absolute bottom-1/4 right-1/4 h-80 w-80 bg-[var(--accent-violet)]" style={{ animationDelay: "3s" }} />

      {/* Ambient tint focused behind the text block, guarantees readability — dark scrim in dark mode, soft light wash in light mode */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(var(--hero-tint-rgb),0.55)_0%,rgba(var(--hero-tint-rgb),0.15)_60%,transparent_100%)]" />

      {/* Gradient overlay for text readability, blending into the page background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--bg-primary)]" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">{personal.name}</h1>
        <p className="hero-title-gradient mt-4 text-xl font-semibold sm:text-3xl">{personal.title}</p>
        <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-[var(--text-secondary)] sm:text-lg">{personal.tagline}</p>
        <p className="mt-3 text-sm text-[var(--text-secondary)]">{personal.location} · NIT Jaipur</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#experience" className="rounded-full bg-blue-700 px-6 py-3 font-medium text-white hover:bg-blue-600">View experience</a>
          <a href={personal.resumeUrl} className="glass glass-hover rounded-full px-6 py-3 font-medium">View resume</a>
        </div>
      </div>
    </section>
  );
}
