import { createElement, useEffect, useRef, type ReactNode } from "react";

/**
 * Scroll-reveal.
 *
 * Progressive enhancement, no dependencies (native IntersectionObserver + CSS):
 *  - The server (and any visitor without JavaScript) always renders the element fully
 *    visible, as a plain wrapper with no animation markup. Content is never
 *    conditionally mounted.
 *  - After hydration, only elements that start BELOW the fold get `data-reveal="hidden"`.
 *    They are off-screen, so nothing visible changes and layout is untouched
 *    (opacity + transform only). Anything already in view, or already scrolled past,
 *    is left alone, so above-the-fold content is never hidden or delayed.
 *  - When an element approaches the viewport it flips to `data-reveal="shown"` once,
 *    and is then never hidden again.
 *  - Elements revealed in the same observer callback are staggered (a few ms apart,
 *    capped) in reading order.
 *  - prefers-reduced-motion: nothing is ever hidden (and CSS neutralises it as well).
 *
 * The attributes are set imperatively after hydration, so React never renders them
 * and there is nothing to mismatch.
 */

const TRIGGER_OFFSET_PX = 40; // reveal once an element is this far into the viewport
const STAGGER_MS = 85;
const MAX_STAGGER_MS = 340;

let observer: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver | null {
  if (observer) return observer;
  if (typeof IntersectionObserver === "undefined") return null;
  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort(
          (a, b) =>
            a.boundingClientRect.top - b.boundingClientRect.top ||
            a.boundingClientRect.left - b.boundingClientRect.left,
        );
      visible.forEach((entry, i) => {
        const el = entry.target as HTMLElement;
        el.style.setProperty("--reveal-delay", `${Math.min(i * STAGGER_MS, MAX_STAGGER_MS)}ms`);
        el.dataset["reveal"] = "shown";
        observer?.unobserve(el);
      });
    },
    { rootMargin: `0px 0px -${TRIGGER_OFFSET_PX}px 0px`, threshold: 0 },
  );
  return observer;
}

function prefersReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

function register(el: HTMLElement): () => void {
  const io = getObserver();
  if (!io || prefersReducedMotion()) return () => {};
  // Already on screen (even partly) or scrolled past: leave it visible, never animate it.
  if (el.getBoundingClientRect().top < window.innerHeight) return () => {};
  el.dataset["reveal"] = "hidden";
  io.observe(el);
  return () => {
    io.unobserve(el);
    // Strict-mode re-mounts or unmounts must never strand an element in the hidden state.
    if (el.dataset["reveal"] === "hidden") delete el.dataset["reveal"];
  };
}

type RevealTag = "div" | "section" | "li" | "figure" | "p" | "ul";

export function Reveal({
  as = "div",
  className,
  children,
}: {
  as?: RevealTag;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    return el ? register(el) : undefined;
  }, []);
  return createElement(as, { ref, className }, children);
}
