"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Observes an element and returns `true` once it enters the viewport.
 * Used to trigger the entrance animations (`.animate-in`) on scroll.
 * Fires only once (does not revert when the element leaves the screen).
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.15,
) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}
