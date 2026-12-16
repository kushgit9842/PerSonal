"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { getPersonalInfo } from "@/lib/data";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navLinks = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const personal = getPersonalInfo();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  // Track scroll position for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section via Intersection Observer
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    [{ id: "hero" }, ...navLinks].forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: "-40% 0px -60% 0px" }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-navbar" : "bg-transparent"
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo / Name */}
        <a
          href="#hero"
          onClick={() => setIsOpen(false)}
          className="text-lg font-bold tracking-tight text-[var(--text-primary)] transition-colors hover:text-[var(--accent-blue)]"
          style={{ fontFamily: "var(--font-outfit)" }}
          id="nav-logo"
        >
          {personal.name.split(" ")[0]}
          <span className="text-[var(--accent-blue)]">.</span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setIsOpen(false)}
              id={`nav-${id}`}
              className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                activeSection === id
                  ? "text-[var(--accent-blue)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {label}
              {activeSection === id && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-[var(--accent-blue)]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </a>
          ))}
          <a href={personal.resumeUrl} className="px-3 py-2 text-sm font-semibold">View resume</a>
          <ThemeToggle className="ml-2" />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            id="nav-mobile-toggle"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="glass-navbar overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
              onClick={() => setIsOpen(false)}
                  id={`nav-mobile-${id}`}
                  className={`rounded-lg px-4 py-3 text-left text-base font-medium transition-colors ${
                    activeSection === id
                      ? "text-[var(--accent-blue)] bg-[var(--glass-bg)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {label}
                </a>
              ))}
              <a href={personal.resumeUrl} className="px-4 py-3 font-medium">View resume</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
