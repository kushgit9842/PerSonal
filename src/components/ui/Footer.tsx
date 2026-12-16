"use client";

import React from "react";
import { getPersonalInfo } from "@/lib/data";

export default function Footer() {
  const personal = getPersonalInfo();
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-20 border-t border-[var(--glass-border)] bg-[var(--bg-secondary)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <button
          onClick={handleScrollToTop}
          className="text-lg font-bold tracking-tight text-[var(--text-primary)] transition-colors hover:text-[var(--accent-blue)]"
          style={{ fontFamily: "var(--font-outfit)" }}
        >
          {personal.name.split(" ")[0]}
          <span className="text-[var(--accent-blue)]">.</span>
        </button>

        <p className="text-sm text-[var(--text-muted)]">
          © {currentYear} {personal.name}. All rights reserved.
        </p>

        <div className="flex gap-4 text-sm text-[var(--text-muted)]">
          <a href={personal.resumeUrl} className="underline">Résumé (PDF)</a>
        </div>
      </div>
    </footer>
  );
}
