"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import AnimatedText from "@/components/ui/AnimatedText";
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

export default function HeroSection() {
  const personal = getPersonalInfo();
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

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
  }, []);

  const handleScrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* 3D Background Canvas — minimal wireframe line-art, off-center */}
      <Suspense fallback={<div className="hero-canvas-fallback" />}>
        <HeroScene scrollProgress={scrollProgress} />
      </Suspense>

      {/* Floating dot field — antigravity-style, cursor-reactive parallax */}
      <Suspense fallback={null}>
        <FloatingDots />
      </Suspense>

      {/* Ambient gradient blobs */}
      <div className="gradient-blob absolute left-1/4 top-1/4 h-96 w-96 bg-[var(--accent-blue)]" />
      <div className="gradient-blob absolute bottom-1/4 right-1/4 h-80 w-80 bg-[var(--accent-violet)]" style={{ animationDelay: "3s" }} />

      {/* Ambient tint focused behind the text block, guarantees readability — dark scrim in dark mode, soft light wash in light mode */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(var(--hero-tint-rgb),0.55)_0%,rgba(var(--hero-tint-rgb),0.15)_60%,transparent_100%)]" />

      {/* Gradient overlay for text readability, blending into the page background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--bg-primary)]" />

      {/* Hero Content */}
      <motion.div
        style={{
          opacity: Math.max(0, 1 - scrollProgress * 1.6),
          transform: `translateY(${scrollProgress * 60}px) scale(${1 - scrollProgress * 0.08})`,
        }}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
      >
        {/* Name */}
        <AnimatedText
          text={personal.name}
          as="h1"
          className="mb-4 text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
          variant="fade-up"
          delay={0.4}
          staggerDelay={0.05}
        />

        {/* Title with gradient */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="hero-title-gradient mb-6 text-xl font-semibold sm:text-2xl md:text-3xl"
          style={{ fontFamily: "var(--font-outfit)" }}
        >
          {personal.title}
        </motion.h2>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
        >
          {personal.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            onClick={handleScrollToProjects}
            id="cta-view-work"
            className="group relative overflow-hidden rounded-full px-8 py-3 font-medium text-white transition-all duration-300"
            style={{ background: "var(--gradient-primary)" }}
          >
            <span className="relative z-10">View My Work</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent-violet)] to-[var(--accent-blue)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </button>

          <a
            href={`mailto:${personal.email}`}
            id="cta-contact"
            className="glass glass-hover rounded-full px-8 py-3 font-medium text-[var(--text-primary)] transition-all duration-300"
          >
            Get in Touch
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
