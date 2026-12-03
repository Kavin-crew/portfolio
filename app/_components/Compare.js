"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";

/**
 * Compare — before/after image slider with autoplay.
 * Zero extra dependencies (no framer-motion, no icon packs).
 *
 * Props
 * - firstImage / secondImage   image src (first = left/"before", second = right/"after")
 * - firstLabel / secondLabel   optional corner badges ("Old site", "New site")
 * - alt1 / alt2                alt text for each image
 * - className                  sizing + radius of the wrapper (set an aspect ratio!)
 * - slideMode                  "hover" | "drag"  (manual control)
 * - autoplay                   boolean
 * - autoplayDuration           ms for one full left -> right -> left cycle
 * - initialPercentage          starting position when autoplay is off
 * - showHandlebar              show the round grip on the divider
 * - priority                   pass true for above-the-fold usage
 */
export function Compare({
  firstImage,
  secondImage,
  firstLabel,
  secondLabel,
  alt1 = "Before",
  alt2 = "After",
  className = "aspect-16/10 w-full rounded-2xl",
  slideMode = "hover",
  autoplay = true,
  autoplayDuration = 6000,
  initialPercentage = 50,
  showHandlebar = true,
  priority = false,
}) {
  const containerRef = useRef(null);
  const topRef = useRef(null);
  const lineRef = useRef(null);
  const labelRef = useRef(null);

  const percentRef = useRef(initialPercentage);
  const phaseRef = useRef(0); // elapsed ms inside the autoplay cycle
  const pausedRef = useRef(false); // true while pointer is interacting
  const visibleRef = useRef(true); // false when scrolled off screen
  const draggingRef = useRef(false);
  const rafRef = useRef(0);

  // Write position straight to the DOM — no React re-render on every frame.
  const apply = useCallback((p) => {
    const clamped = Math.min(100, Math.max(0, p));
    percentRef.current = clamped;
    containerRef.current?.setAttribute(
      "aria-valuenow",
      String(Math.round(clamped)),
    );
    if (topRef.current)
      topRef.current.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    if (lineRef.current) lineRef.current.style.left = `${clamped}%`;
    if (labelRef.current) {
      // fade the "after" badge out as the slider covers it
      labelRef.current.style.opacity = clamped > 88 ? "0" : "1";
    }
  }, []);

  // Cosine ease: 0 -> 100 -> 0 smoothly (slows at both ends)
  const percentFromPhase = (t, d) =>
    ((1 - Math.cos((2 * Math.PI * t) / d)) / 2) * 100;
  // Inverse, so autoplay resumes from wherever the user left the slider
  const phaseFromPercent = (p, d) =>
    (d / (2 * Math.PI)) * Math.acos(1 - (2 * p) / 100);

  // Autoplay loop
  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!autoplay || reduce) {
      apply(percentRef.current);
      return;
    }

    phaseRef.current = phaseFromPercent(percentRef.current, autoplayDuration);
    let last = performance.now();

    const tick = (now) => {
      const dt = now - last;
      last = now;
      if (!pausedRef.current && visibleRef.current) {
        phaseRef.current = (phaseRef.current + dt) % autoplayDuration;
        apply(percentFromPhase(phaseRef.current, autoplayDuration));
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [autoplay, autoplayDuration, apply]);

  // Pause when off-screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const moveTo = (clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    apply(((clientX - rect.left) / rect.width) * 100);
  };

  const resume = () => {
    pausedRef.current = false;
    phaseRef.current = phaseFromPercent(percentRef.current, autoplayDuration);
  };

  const onPointerEnter = () => {
    pausedRef.current = true;
  };

  const onPointerLeave = () => {
    draggingRef.current = false;
    resume();
    if (!autoplay) apply(initialPercentage);
  };

  const onPointerDown = (e) => {
    pausedRef.current = true;
    if (slideMode === "drag") {
      draggingRef.current = true;
      e.currentTarget.setPointerCapture?.(e.pointerId);
      moveTo(e.clientX);
    }
  };

  const onPointerUp = (e) => {
    draggingRef.current = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    if (e.pointerType !== "mouse") resume(); // touch has no "leave"
  };

  const onPointerMove = (e) => {
    if (slideMode === "hover" || draggingRef.current) moveTo(e.clientX);
  };

  const onKeyDown = (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    pausedRef.current = true;
    apply(percentRef.current + (e.key === "ArrowRight" ? 5 : -5));
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Compare before and after"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={initialPercentage}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerMove={onPointerMove}
      onKeyDown={onKeyDown}
      onBlur={resume}
      className={`group relative select-none overflow-hidden bg-neutral-950 outline-offset-4 focus-visible:outline-2 focus-visible:outline-orange-500 ${
        slideMode === "drag" ? "cursor-ew-resize" : "cursor-col-resize"
      } ${className}`}
      style={{ touchAction: "pan-y" }}
    >
      {/* Second image (base layer, "after") */}
      <Image
        src={secondImage}
        alt={alt2}
        fill
        priority={priority}
        draggable={false}
        sizes="(min-width: 1024px) 960px, 100vw"
        className="object-contain object-top bg-black"
      />

      {/* First image (top layer, clipped from the right, "before") */}
      <div
        ref={topRef}
        className="absolute inset-0 will-change-[clip-path]"
        style={{ clipPath: `inset(0 ${100 - initialPercentage}% 0 0)` }}
      >
        <Image
          src={firstImage}
          alt={alt1}
          fill
          priority={priority}
          draggable={false}
          sizes="(min-width: 1024px) 960px, 100vw"
          className="object-contain object-top bg-black"
        />
      </div>

      {/* Labels */}
      {firstLabel && (
        <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-(--color-btn-sec-bg) px-3 py-1 text-xs font-medium text-(--color-btn-sec-text) backdrop-blur">
          {firstLabel}
        </span>
      )}
      {secondLabel && (
        <span
          ref={labelRef}
          className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-(--color-btn-primary) px-3 py-1 text-xs font-medium text-(--color-btn-text) hover:bg-(--color-btn-primary-hover) transition-opacity duration-200"
        >
          {secondLabel}
        </span>
      )}

      {/* Divider + grip */}
      <div
        ref={lineRef}
        className="pointer-events-none absolute top-0 bottom-0 z-10 w-px -translate-x-1/2 bg-white/90 shadow-[0_0_12px_rgba(255,255,255,0.6)]"
        style={{ left: `${initialPercentage}%` }}
      >
        {showHandlebar && (
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-(--icon-bg) text-(--icon-primary) shadow-lg ring-1 ring-(--icon-border) transition-transform group-active:scale-95">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 7l-5 5 5 5" />
              <path d="M15 7l5 5-5 5" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

export default Compare;
