"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register the ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export type AnimationType =
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "scale-up"
  | "reveal-3d"
  | "stagger-children";

interface ScrollAnimationOptions {
  type?: AnimationType;
  duration?: number;
  delay?: number;
  stagger?: number;
  start?: string;
  end?: string;
  once?: boolean;
}

export function useScrollAnimation<T extends HTMLElement>(
  options: ScrollAnimationOptions = {}
) {
  const ref = useRef<T>(null);
  const {
    type = "fade-up",
    duration = 0.8,
    delay = 0,
    stagger = 0.1,
    start = "top 85%",
    end = "bottom 15%",
    once = true,
  } = options;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let fromVars: gsap.TweenVars = {};
    let toVars: gsap.TweenVars = {};

    switch (type) {
      case "fade-up":
        fromVars = { opacity: 0, y: 60 };
        toVars = { opacity: 1, y: 0 };
        break;
      case "fade-down":
        fromVars = { opacity: 0, y: -60 };
        toVars = { opacity: 1, y: 0 };
        break;
      case "fade-left":
        fromVars = { opacity: 0, x: -60 };
        toVars = { opacity: 1, x: 0 };
        break;
      case "fade-right":
        fromVars = { opacity: 0, x: 60 };
        toVars = { opacity: 1, x: 0 };
        break;
      case "scale-up":
        fromVars = { opacity: 0, scale: 0.8 };
        toVars = { opacity: 1, scale: 1 };
        break;
      case "reveal-3d":
        gsap.set(element, { transformPerspective: 1000 });
        fromVars = { opacity: 0, y: 90, scale: 0.9, rotateX: -18 };
        toVars = { opacity: 1, y: 0, scale: 1, rotateX: 0 };
        break;
      case "stagger-children":
        // Animate direct children with stagger
        gsap.set(element.children, { opacity: 0, y: 40 });
        gsap.to(element.children, {
          opacity: 1,
          y: 0,
          duration,
          stagger,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start,
            end,
            toggleActions: once
              ? "play none none none"
              : "play reverse play reverse",
          },
        });
        return;
    }

    gsap.set(element, fromVars);
    gsap.to(element, {
      ...toVars,
      duration,
      delay,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start,
        end,
        toggleActions: once
          ? "play none none none"
          : "play reverse play reverse",
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === element) {
          trigger.kill();
        }
      });
    };
  }, [type, duration, delay, stagger, start, end, once]);

  return ref;
}
