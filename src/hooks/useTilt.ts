"use client";

import { useEffect, useRef } from "react";
import VanillaTilt from "vanilla-tilt";

interface TiltOptions {
  max?: number;
  perspective?: number;
  scale?: number;
  speed?: number;
  glare?: boolean;
  maxGlare?: number;
  gyroscope?: boolean;
}

export function useTilt<T extends HTMLElement>(options: TiltOptions = {}) {
  const ref = useRef<T>(null);

  const {
    max = 8,
    perspective = 1000,
    scale = 1.02,
    speed = 400,
    glare = true,
    maxGlare = 0.15,
    gyroscope = false,
  } = options;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Only apply tilt on non-touch devices
    const isTouchDevice =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    VanillaTilt.init(element, {
      max,
      perspective,
      scale,
      speed,
      glare,
      "max-glare": maxGlare,
      gyroscope,
    });

    return () => {
      // Clean up vanilla-tilt instance
      const tiltElement = element as HTMLElement & {
        vanillaTilt?: { destroy: () => void };
      };
      if (tiltElement.vanillaTilt) {
        tiltElement.vanillaTilt.destroy();
      }
    };
  }, [max, perspective, scale, speed, glare, maxGlare, gyroscope]);

  return ref;
}
