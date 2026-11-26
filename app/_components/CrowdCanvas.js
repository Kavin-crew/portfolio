"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const randomRange = (min, max) => min + Math.random() * (max - min);
const shuffle = (array) => {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

/**
 * CrowdCanvas
 * A crowd of sprite-sheet characters walking across a canvas.
 * The canvas fills its parent, so size the parent (height + position: relative).
 *
 * Props
 * - src               Path to the sprite sheet (e.g. "/images/all-peeps.png")
 * - columns           Number of sprites across the sheet (default 15)
 * - rows              Number of sprites down the sheet (default 7)
 * - speed             Walk speed in px per second (default 140)
 * - density           Crowd size multiplier. 1 = roughly one walker per 14px of width (default 1)
 * - peepHeightRatio   Walker height as a fraction of the canvas height (default 0.42)
 * - minPeepHeight     Smallest walker height in px, keeps mobile legible (default 120)
 * - maxPeepHeight     Largest walker height in px (default 360)
 * - className         Extra classes for the <canvas>
 */
export function CrowdCanvas({
  src,
  columns = 15,
  rows = 7,
  speed = 140,
  density = 1,
  peepHeightRatio = 0.42,
  minPeepHeight = 120,
  maxPeepHeight = 360,
  className = "",
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const stage = { width: 0, height: 0 };
    const allPeeps = [];
    let available = [];
    const crowd = [];

    let dpr = 1;
    let peepScale = 1;
    let ready = false;
    let destroyed = false;
    let ticking = false;
    let lastWidth = 0;
    let lastHeight = 0;

    const img = new Image();

    // PEEPS
    const createPeep = (rect) => ({
      rect, // [sx, sy, sw, sh] inside the sprite sheet
      width: rect[2],
      height: rect[3],
      x: 0,
      y: 0,
      anchorY: 0,
      scaleX: 1,
      walk: null,
    });

    const createPeeps = () => {
      const rectWidth = img.naturalWidth / columns;
      const rectHeight = img.naturalHeight / rows;
      for (let i = 0; i < columns * rows; i++) {
        allPeeps.push(
          createPeep([
            (i % columns) * rectWidth,
            ((i / columns) | 0) * rectHeight,
            rectWidth,
            rectHeight,
          ]),
        );
      }
    };

    // Scale every peep so they stay in proportion to the canvas on any screen
    const applyScale = () => {
      const sourceHeight = allPeeps[0].rect[3];
      const targetHeight = clamp(
        stage.height * peepHeightRatio,
        minPeepHeight,
        maxPeepHeight,
      );
      peepScale = targetHeight / sourceHeight;
      allPeeps.forEach((peep) => {
        peep.width = peep.rect[2] * peepScale;
        peep.height = peep.rect[3] * peepScale;
      });
    };

    // WALK
    const resetPeep = (peep) => {
      const direction = Math.random() > 0.5 ? 1 : -1;
      // Depth: some peeps walk higher up the stage (further away)
      const depth = gsap.parseEase("power2.in")(Math.random());
      const offsetY = stage.height * (0.12 - 0.3 * depth);
      const startY = stage.height - peep.height + offsetY;

      let startX;
      let endX;
      if (direction === 1) {
        startX = -peep.width;
        endX = stage.width;
        peep.scaleX = 1;
      } else {
        startX = stage.width + peep.width;
        endX = 0;
        peep.scaleX = -1;
      }

      peep.x = startX;
      peep.y = startY;
      peep.anchorY = startY;

      return { startX, startY, endX };
    };

    const normalWalk = (peep, { startY, startX, endX }) => {
      const distance = Math.abs(endX - startX);
      const xDuration = distance / speed;
      const yDuration = 0.25;
      const bob = peep.height * 0.03;

      const tl = gsap.timeline();
      tl.timeScale(randomRange(0.5, 1.5));
      tl.to(peep, { duration: xDuration, x: endX, ease: "none" }, 0);
      tl.to(
        peep,
        {
          duration: yDuration,
          repeat: Math.max(1, Math.round(xDuration / yDuration)),
          yoyo: true,
          y: startY - bob,
        },
        0,
      );
      return tl;
    };

    // CROWD
    const addPeepToCrowd = () => {
      if (destroyed || !available.length) return null;

      const index = (Math.random() * available.length) | 0;
      const peep = available.splice(index, 1)[0];

      peep.walk = normalWalk(peep, resetPeep(peep)).eventCallback(
        "onComplete",
        () => {
          removePeepFromCrowd(peep);
          addPeepToCrowd();
        },
      );

      crowd.push(peep);
      crowd.sort((a, b) => a.anchorY - b.anchorY); // draw far peeps first
      return peep;
    };

    const removePeepFromCrowd = (peep) => {
      const i = crowd.indexOf(peep);
      if (i > -1) crowd.splice(i, 1);
      available.push(peep);
    };

    const initCrowd = () => {
      // Fewer walkers on narrow screens so mobile doesn't feel cramped
      const count = clamp(
        Math.round((stage.width / 14) * density),
        8,
        allPeeps.length,
      );

      for (let i = 0; i < count; i++) {
        const peep = addPeepToCrowd();
        if (!peep) break;
        peep.walk.progress(Math.random());
        if (reduceMotion) peep.walk.pause();
      }
    };

    // RENDER
    const render = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, stage.width, stage.height);

      crowd.forEach((peep) => {
        ctx.save();
        ctx.translate(peep.x, peep.y);
        ctx.scale(peep.scaleX, 1);
        ctx.drawImage(
          img,
          peep.rect[0],
          peep.rect[1],
          peep.rect[2],
          peep.rect[3],
          peep.scaleX === -1 ? -peep.width : 0,
          0,
          peep.width,
          peep.height,
        );
        ctx.restore();
      });
    };

    const startTicker = () => {
      if (ticking || !ready) return;
      gsap.ticker.add(render);
      ticking = true;
    };

    const stopTicker = () => {
      if (!ticking) return;
      gsap.ticker.remove(render);
      ticking = false;
    };

    // RESIZE
    const resize = () => {
      if (!ready || destroyed) return;

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      // Ignore tiny height changes (mobile browser bars) so the crowd doesn't reset while scrolling
      if (lastWidth === width && Math.abs(lastHeight - height) < 60) return;
      lastWidth = width;
      lastHeight = height;

      stage.width = width;
      stage.height = height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;

      crowd.forEach((peep) => peep.walk && peep.walk.kill());
      crowd.length = 0;
      available = shuffle(allPeeps);

      applyScale();
      initCrowd();
      render();
    };

    // INIT
    img.onload = () => {
      if (destroyed) return;
      createPeeps();
      ready = true;
      resize();
      startTicker();
    };
    img.src = src;

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    // Stop drawing while the canvas is off screen
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) startTicker();
      else stopTicker();
    });
    intersectionObserver.observe(canvas);

    return () => {
      destroyed = true;
      img.onload = null;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      stopTicker();
      crowd.forEach((peep) => peep.walk && peep.walk.kill());
    };
  }, [
    src,
    columns,
    rows,
    speed,
    density,
    peepHeightRatio,
    minPeepHeight,
    maxPeepHeight,
  ]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-50 md:h-120 w-full ${className}`}
    />
  );
}

export default CrowdCanvas;
