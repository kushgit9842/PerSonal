"use client";

import React from "react";
import { motion } from "framer-motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  staggerDelay?: number;
  variant?: "fade-up" | "slide-in" | "letter-by-letter";
  style?: React.CSSProperties;
}

export default function AnimatedText({
  text,
  className = "",
  as: Component = "span",
  delay = 0,
  staggerDelay = 0.03,
  variant = "fade-up",
  style,
}: AnimatedTextProps) {
  if (variant === "letter-by-letter") {
    const letters = text.split("");

    return (
      <Component className={className} aria-label={text} style={style}>
        {letters.map((letter, index) => (
          <motion.span
            key={`${letter}-${index}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: delay + index * staggerDelay,
              ease: [0.25, 0.46, 0.45, 0.94] as const,
            }}
            style={{ display: "inline-block" }}
            aria-hidden="true"
          >
            {letter === " " ? "\u00A0" : letter}
          </motion.span>
        ))}
      </Component>
    );
  }

  // Word-by-word animation for fade-up and slide-in
  const words = text.split(" ");

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: variant === "fade-up" ? 30 : 0,
      x: variant === "slide-in" ? -30 : 0,
    },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.5,
        delay: delay + i * staggerDelay,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    }),
  };

  return (
    <Component className={className} aria-label={text} style={style}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          custom={index}
          initial="hidden"
          animate="visible"
          variants={wordVariants}
          style={{ display: "inline-block", marginRight: "0.3em" }}
          aria-hidden="true"
        >
          {word}
        </motion.span>
      ))}
    </Component>
  );
}
