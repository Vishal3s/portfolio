import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { IconChevronUp } from "@tabler/icons-react";

const CHAPTERS = [
  { id: "hero", num: "00", label: "Hero", accent: "#8b5cf6" },
  { id: "work", num: "01", label: "Work", accent: "#a78bfa" },
  { id: "apps", num: "02", label: "Mobile", accent: "#22d3ee" },
  { id: "about", num: "03", label: "About", accent: "#38bdf8" },
  { id: "journey", num: "04", label: "Journey", accent: "#2dd4bf" },
  { id: "contact", num: "05", label: "Contact", accent: "#34d399" },
];

const RAIL_WIDTH = 28;
const RAIL_HEIGHT = 250;
const RAIL_TOP = 15;
const RAIL_STEP = 44;
const RAIL_CENTER_X = 14;
const RAIL_AMPLITUDE = 5;
const BEZIER_HANDLE_RATIO = 0.42;

const RAIL_NODES = CHAPTERS.map((chapter, index) => ({
  ...chapter,
  x: RAIL_CENTER_X + (index % 2 === 0 ? RAIL_AMPLITUDE : -RAIL_AMPLITUDE),
  y: RAIL_TOP + index * RAIL_STEP,
}));

const RAIL_PATH = RAIL_NODES.reduce((acc, node, index) => {
  if (index === 0) return `M ${node.x} ${node.y}`;
  const prev = RAIL_NODES[index - 1];
  const dy = node.y - prev.y;
  const cy1 = prev.y + dy * BEZIER_HANDLE_RATIO;
  const cy2 = node.y - dy * BEZIER_HANDLE_RATIO;
  return `${acc} C ${prev.x} ${cy1}, ${node.x} ${cy2}, ${node.x} ${node.y}`;
}, "");

/** Evaluates exact (x, y) on the harmonic Bezier spine for progress p in [0, 1]. */
function getRailPoint(progress) {
  const clamped = Math.max(0, Math.min(1, progress));
  const segments = RAIL_NODES.length - 1;
  const scaled = clamped * segments;
  const index = Math.min(segments - 1, Math.floor(scaled));
  const u = scaled - index;
  const omt = 1 - u;

  const p0 = RAIL_NODES[index];
  const p1 = RAIL_NODES[index + 1];
  const dy = p1.y - p0.y;
  const cy1 = p0.y + dy * BEZIER_HANDLE_RATIO;
  const cy2 = p1.y - dy * BEZIER_HANDLE_RATIO;

  const x =
    omt * omt * omt * p0.x +
    3 * omt * omt * u * p0.x +
    3 * omt * u * u * p1.x +
    u * u * u * p1.x;

  const y =
    omt * omt * omt * p0.y +
    3 * omt * omt * u * cy1 +
    3 * omt * u * u * cy2 +
    u * u * u * p1.y;

  return { x, y };
}

/** Subtle static backdrop shown when prefers-reduced-motion is enabled. */
const StaticAmbientBackdrop = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 z-[4] overflow-hidden"
  >
    <div
      className="absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full opacity-[0.07] blur-[120px]"
      style={{
        background:
          "radial-gradient(circle, rgba(139,92,246,0.9) 0%, rgba(34,211,238,0.35) 55%, transparent 75%)",
      }}
    />
    <div
      className="absolute -bottom-36 left-[-10%] h-[380px] w-[380px] rounded-full opacity-[0.06] blur-[120px]"
      style={{
        background:
          "radial-gradient(circle, rgba(34,211,238,0.85) 0%, rgba(52,211,153,0.35) 55%, transparent 75%)",
      }}
    />
  </div>
);

/** Continuous scroll-driven ambient kinetic ribbons and orbital arc layer. */
const AmbientKineticLayer = ({ progress }) => {
  // Chromatic atmospheric auras transitioning across violet -> cyan -> emerald
  const violetOpacity = useTransform(progress, [0, 0.25, 0.55, 0.85, 1], [0.13, 0.11, 0.05, 0.04, 0.06]);
  const violetX = useTransform(progress, [0, 0.5, 1], ["14vw", "-18vw", "8vw"]);
  const violetY = useTransform(progress, [0, 0.5, 1], ["-10vh", "18vh", "42vh"]);

  const cyanOpacity = useTransform(progress, [0, 0.2, 0.5, 0.8, 1], [0.05, 0.1, 0.13, 0.1, 0.07]);
  const cyanX = useTransform(progress, [0, 0.5, 1], ["-22vw", "16vw", "-10vw"]);
  const cyanY = useTransform(progress, [0, 0.5, 1], ["28vh", "-6vh", "22vh"]);

  const emeraldOpacity = useTransform(progress, [0, 0.42, 0.74, 1], [0, 0.03, 0.1, 0.13]);
  const emeraldX = useTransform(progress, [0, 0.6, 1], ["24vw", "4vw", "-14vw"]);
  const emeraldY = useTransform(progress, [0, 0.6, 1], ["46vh", "24vh", "-4vh"]);

  // Flowing SVG harmonic ribbon transforms
  const ribbonY = useTransform(progress, [0, 0.5, 1], [-45, 35, -30]);
  const ribbonX = useTransform(progress, [0, 0.5, 1], [24, -28, 18]);
  const ribbonRotate = useTransform(progress, [0, 0.5, 1], [-4, 4.5, -2.5]);
  const primaryLength = useTransform(progress, [0, 0.5, 1], [0.34, 0.86, 0.62]);
  const primaryOffset = useTransform(progress, [0, 1], [0.02, 0.36]);
  const secondaryLength = useTransform(progress, [0, 0.5, 1], [0.28, 0.74, 0.55]);
  const secondaryOffset = useTransform(progress, [0, 1], [0.42, 0.04]);

  // Orbital arc assembly transforms
  const orbitX = useTransform(progress, [0, 0.33, 0.68, 1], ["26vw", "-26vw", "22vw", "-16vw"]);
  const orbitY = useTransform(progress, [0, 0.33, 0.68, 1], ["-16vh", "6vh", "14vh", "-8vh"]);
  const orbitRotate = useTransform(progress, [0, 1], [0, 220]);
  const innerOrbitRotate = useTransform(progress, [0, 1], [0, -170]);
  const orbitScale = useTransform(progress, [0, 0.5, 1], [0.92, 1.08, 0.96]);
  const orbitArcLength = useTransform(progress, [0, 0.5, 1], [0.24, 0.56, 0.38]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[4] overflow-hidden"
    >
      {/* Scroll-morphing chromatic atmospheric washes */}
      <motion.div
        style={{ opacity: violetOpacity, x: violetX, y: violetY }}
        className="absolute top-[8%] right-[12%] h-[460px] w-[460px] rounded-full blur-[130px] will-change-transform"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(139,92,246,0.95) 0%, rgba(139,92,246,0.28) 48%, transparent 74%)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ opacity: cyanOpacity, x: cyanX, y: cyanY }}
        className="absolute top-[28%] left-[14%] h-[480px] w-[480px] rounded-full blur-[135px] will-change-transform"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(34,211,238,0.9) 0%, rgba(56,189,248,0.25) 50%, transparent 74%)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ opacity: emeraldOpacity, x: emeraldX, y: emeraldY }}
        className="absolute bottom-[6%] right-[18%] h-[440px] w-[440px] rounded-full blur-[130px] will-change-transform"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(52,211,153,0.88) 0%, rgba(34,211,238,0.24) 50%, transparent 74%)",
          }}
        />
      </motion.div>

      {/* Flowing kinetic energy ribbon SVG */}
      <motion.svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        style={{ x: ribbonX, y: ribbonY, rotate: ribbonRotate }}
        className="absolute inset-[-6%] h-[112%] w-[112%] opacity-[0.42] will-change-transform"
      >
        <defs>
          <linearGradient id="sj-ribbon-primary" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.15" />
            <stop offset="35%" stopColor="#8b5cf6" stopOpacity="0.85" />
            <stop offset="68%" stopColor="#22d3ee" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0.2" />
          </linearGradient>

          <linearGradient id="sj-ribbon-secondary" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.15" />
            <stop offset="48%" stopColor="#a78bfa" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0.75" />
          </linearGradient>

          <filter id="sj-ribbon-blur" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        {/* Faint structural guide threads */}
        <path
          d="M -120 740 C 260 610, 430 220, 760 360 C 1090 500, 1230 150, 1580 230"
          fill="none"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
        />
        <path
          d="M -140 250 C 230 430, 460 720, 820 520 C 1150 335, 1270 675, 1580 535"
          fill="none"
          stroke="rgba(255,255,255,0.035)"
          strokeWidth="1"
          strokeDasharray="4 10"
        />

        {/* Primary luminous halo + core thread */}
        <motion.path
          d="M -120 740 C 260 610, 430 220, 760 360 C 1090 500, 1230 150, 1580 230"
          fill="none"
          stroke="url(#sj-ribbon-primary)"
          strokeWidth="7"
          strokeLinecap="round"
          filter="url(#sj-ribbon-blur)"
          opacity="0.32"
          style={{ pathLength: primaryLength, pathOffset: primaryOffset }}
        />
        <motion.path
          d="M -120 740 C 260 610, 430 220, 760 360 C 1090 500, 1230 150, 1580 230"
          fill="none"
          stroke="url(#sj-ribbon-primary)"
          strokeWidth="1.35"
          strokeLinecap="round"
          style={{ pathLength: primaryLength, pathOffset: primaryOffset }}
        />

        {/* Counter-flowing secondary energy filament */}
        <motion.path
          d="M -140 250 C 230 430, 460 720, 820 520 C 1150 335, 1270 675, 1580 535"
          fill="none"
          stroke="url(#sj-ribbon-secondary)"
          strokeWidth="5"
          strokeLinecap="round"
          filter="url(#sj-ribbon-blur)"
          opacity="0.22"
          style={{ pathLength: secondaryLength, pathOffset: secondaryOffset }}
        />
        <motion.path
          d="M -140 250 C 230 430, 460 720, 820 520 C 1150 335, 1270 675, 1580 535"
          fill="none"
          stroke="url(#sj-ribbon-secondary)"
          strokeWidth="1.1"
          strokeLinecap="round"
          style={{ pathLength: secondaryLength, pathOffset: secondaryOffset }}
        />
      </motion.svg>

      {/* Celestial orbital arc assembly (stacked SVGs for exact center-origin GPU rotation) */}
      <motion.div
        style={{ x: orbitX, y: orbitY, scale: orbitScale }}
        className="absolute left-1/2 top-1/2 -ml-[34vmin] -mt-[34vmin] h-[68vmin] w-[68vmin] max-h-[640px] max-w-[640px] opacity-[0.46] will-change-transform"
      >
        {/* Outer rotating harmonic orbit */}
        <motion.svg
          viewBox="0 0 400 400"
          style={{ rotate: orbitRotate }}
          className="absolute inset-0 h-full w-full overflow-visible will-change-transform"
        >
          <defs>
            <linearGradient id="sj-orbit-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#22d3ee" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#34d399" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <circle
            cx="200"
            cy="200"
            r="182"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
            strokeDasharray="2 9"
          />
          <motion.circle
            cx="200"
            cy="200"
            r="182"
            fill="none"
            stroke="url(#sj-orbit-grad)"
            strokeWidth="1.35"
            strokeLinecap="round"
            style={{ pathLength: orbitArcLength }}
          />
          <circle cx="382" cy="200" r="2.6" fill="#22d3ee" opacity="0.8" />
          <circle cx="18" cy="200" r="2" fill="#8b5cf6" opacity="0.65" />
        </motion.svg>

        {/* Inner counter-rotating telemetry ring */}
        <motion.svg
          viewBox="0 0 400 400"
          style={{ rotate: innerOrbitRotate }}
          className="absolute inset-0 h-full w-full overflow-visible will-change-transform"
        >
          <defs>
            <linearGradient id="sj-orbit-inner" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <circle
            cx="200"
            cy="200"
            r="134"
            fill="none"
            stroke="rgba(255,255,255,0.045)"
            strokeWidth="0.9"
          />
          <circle
            cx="200"
            cy="200"
            r="134"
            fill="none"
            stroke="url(#sj-orbit-inner)"
            strokeWidth="1"
            strokeDasharray="88 260"
            strokeLinecap="round"
          />
          <circle cx="200" cy="66" r="2" fill="#34d399" opacity="0.7" />
        </motion.svg>
      </motion.div>
    </div>
  );
};

const ScrollJourney = ({ activeId = "hero", onSelect }) => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const springProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.3,
  });
  const activeProgress = prefersReducedMotion ? scrollYProgress : springProgress;

  const [scrollPercent, setScrollPercent] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileContainerRef = useRef(null);

  useMotionValueEvent(activeProgress, "change", (latest) => {
    const next = Math.max(0, Math.min(100, Math.round(latest * 100)));
    setScrollPercent((prev) => (prev === next ? prev : next));
  });

  // Traveling orb coordinates locked to the harmonic Bezier spine
  const orbX = useTransform(activeProgress, (p) => getRailPoint(p).x);
  const orbY = useTransform(activeProgress, (p) => getRailPoint(p).y);

  const activeIndex = Math.max(
    0,
    CHAPTERS.findIndex((chapter) => chapter.id === activeId)
  );
  const activeChapter = CHAPTERS[activeIndex] || CHAPTERS[0];
  const percentText = `${String(scrollPercent).padStart(2, "0")}%`;

  const handleChapterSelect = (id) => {
    setMobileOpen(false);
    if (onSelect) {
      onSelect(id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
    }
  };

  // Close mobile popover on outside pointer interaction or Escape key
  useEffect(() => {
    if (!mobileOpen) return undefined;

    const handlePointerDown = (event) => {
      if (
        mobileContainerRef.current &&
        !mobileContainerRef.current.contains(event.target)
      ) {
        setMobileOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      {/* 1. Ambient Scroll-Driven Kinetic Energy Layer */}
      {prefersReducedMotion ? (
        <StaticAmbientBackdrop />
      ) : (
        <AmbientKineticLayer progress={activeProgress} />
      )}

      {/* 2. Desktop Interactive Scroll Telemetry Wayfinder */}
      <nav
        aria-label="Scroll telemetry wayfinder"
        className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-2.5 select-none"
      >
        <div className="relative rounded-full border border-white/10 bg-black/60 backdrop-blur-xl px-2 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.65)]">
          <div
            className="relative"
            style={{ width: RAIL_WIDTH, height: RAIL_HEIGHT }}
          >
            {/* Vertical harmonic sine-wave energy spine */}
            <svg
              width={RAIL_WIDTH}
              height={RAIL_HEIGHT}
              viewBox={`0 0 ${RAIL_WIDTH} ${RAIL_HEIGHT}`}
              className="overflow-visible pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="sj-rail-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="52%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
                <filter id="sj-rail-glow" x="-80%" y="-20%" width="260%" height="140%">
                  <feGaussianBlur stdDeviation="2.8" />
                </filter>
              </defs>

              {/* Base subtle harmonic guide */}
              <path
                d={RAIL_PATH}
                fill="none"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              {/* Soft glowing halo progress stroke */}
              <motion.path
                d={RAIL_PATH}
                fill="none"
                stroke="url(#sj-rail-grad)"
                strokeWidth="4.5"
                strokeLinecap="round"
                opacity="0.35"
                filter="url(#sj-rail-glow)"
                style={{ pathLength: activeProgress }}
              />

              {/* Crisp luminous progress stroke */}
              <motion.path
                d={RAIL_PATH}
                fill="none"
                stroke="url(#sj-rail-grad)"
                strokeWidth="1.75"
                strokeLinecap="round"
                style={{ pathLength: activeProgress }}
              />

              {/* Traveling luminous energy orb */}
              <motion.circle
                cx={orbX}
                cy={orbY}
                r="6.5"
                fill="#22d3ee"
                opacity="0.32"
                filter="url(#sj-rail-glow)"
              />
              <motion.circle
                cx={orbX}
                cy={orbY}
                r="2.6"
                fill="#ffffff"
              />
            </svg>

            {/* 6 interactive chapter nodes anchored along the harmonic wave */}
            {RAIL_NODES.map((node, index) => {
              const isActive = node.id === activeChapter.id;
              const isPassed = index < activeIndex;

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleChapterSelect(node.id)}
                  aria-label={`Jump to ${node.num} ${node.label}`}
                  aria-current={isActive ? "location" : undefined}
                  style={{ left: node.x, top: node.y }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80"
                >
                  {/* Magnetic active halo ring */}
                  {isActive && (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : "sj-active-node-ring"}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 360, damping: 28 }
                      }
                      style={{
                        borderColor: node.accent,
                        boxShadow: `0 0 14px ${node.accent}99`,
                      }}
                      className="absolute h-5 w-5 rounded-full border bg-white/10"
                    />
                  )}

                  {/* Node core dot */}
                  <span
                    style={
                      isActive
                        ? { boxShadow: `0 0 10px ${node.accent}` }
                        : undefined
                    }
                    className={`relative z-10 rounded-full transition-all duration-200 ${
                      isActive
                        ? "h-2.5 w-2.5 bg-white"
                        : isPassed
                          ? "h-2 w-2 bg-cyan-400/80 ring-1 ring-cyan-300/40 group-hover:scale-125 group-hover:bg-white"
                          : "h-2 w-2 bg-neutral-700 ring-1 ring-white/25 group-hover:scale-125 group-hover:bg-cyan-300"
                    }`}
                  />

                  {/* Expand-on-hover chapter label pill */}
                  <span
                    className={`pointer-events-none absolute right-full mr-3.5 top-1/2 -translate-y-1/2 flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1 backdrop-blur-xl shadow-[0_6px_24px_rgba(0,0,0,0.75)] transition-all duration-200 opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 ${
                      isActive
                        ? "border-cyan-400/45 bg-black/90"
                        : "border-white/15 bg-black/80"
                    }`}
                  >
                    <span className="font-mono text-[10px] tracking-wider text-cyan-400">
                      {node.num}
                    </span>
                    <span className="font-display font-medium text-xs tracking-wide text-white">
                      {node.label}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live IBM Plex Mono scroll percentage telemetry readout */}
        <div
          aria-live="off"
          className="flex flex-col items-center rounded-2xl border border-white/10 bg-black/65 backdrop-blur-xl px-2.5 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.6)]"
        >
          <span className="font-mono text-[10px] font-medium tabular-nums tracking-wider text-neutral-200">
            {percentText}
          </span>
          <span className="font-mono text-[9px] tracking-widest uppercase text-cyan-400/90">
            {activeChapter.num}
          </span>
        </div>
      </nav>

      {/* 3. Mobile Compact Floating Glass Chapter Pill & Popover */}
      <div
        ref={mobileContainerRef}
        className="lg:hidden fixed bottom-4 right-4 z-40"
      >
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="scroll-journey-mobile-popover"
              role="dialog"
              aria-label="Chapter navigation"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: prefersReducedMotion ? 0.08 : 0.18, ease: "easeOut" }}
              className="absolute bottom-full right-0 mb-2.5 w-52 rounded-2xl border border-white/15 bg-black/90 backdrop-blur-xl p-2 shadow-[0_14px_40px_rgba(0,0,0,0.85)]"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-2.5 pb-2 mb-1.5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                  Chapters
                </span>
                <span className="font-mono text-[10px] tabular-nums tracking-wider text-cyan-400">
                  {percentText}
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                {CHAPTERS.map((chapter) => {
                  const isActive = chapter.id === activeChapter.id;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => handleChapterSelect(chapter.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors ${
                        isActive
                          ? "bg-white/10 text-white border border-cyan-400/30"
                          : "text-neutral-300 hover:bg-white/[0.06] hover:text-white border border-transparent"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`font-mono text-[11px] ${
                            isActive ? "text-cyan-400" : "text-neutral-500"
                          }`}
                        >
                          {chapter.num}
                        </span>
                        <span className="font-display font-medium text-sm tracking-wide">
                          {chapter.label}
                        </span>
                      </span>
                      {isActive && (
                        <span
                          style={{
                            backgroundColor: chapter.accent,
                            boxShadow: `0 0 8px ${chapter.accent}`,
                          }}
                          className="h-2 w-2 rounded-full"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Compact floating glass chapter trigger pill */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="scroll-journey-mobile-popover"
          aria-label={`Current section ${activeChapter.num} ${activeChapter.label}, ${percentText} scrolled. Toggle chapter navigation`}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/80 backdrop-blur-xl pl-2 pr-3 py-1.5 text-white shadow-[0_8px_28px_rgba(0,0,0,0.75)] transition-colors hover:border-cyan-400/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80"
        >
          {/* Live circular SVG scroll-progress ring */}
          <span className="relative flex h-7 w-7 items-center justify-center shrink-0">
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              className="-rotate-90"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="sj-mobile-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="55%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
              </defs>
              <circle
                cx="14"
                cy="14"
                r="11.5"
                fill="none"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="2"
              />
              <motion.circle
                cx="14"
                cy="14"
                r="11.5"
                fill="none"
                stroke="url(#sj-mobile-ring)"
                strokeWidth="2.2"
                strokeLinecap="round"
                style={{ pathLength: activeProgress }}
              />
            </svg>
            <span className="absolute font-mono text-[9px] font-medium text-cyan-300">
              {activeChapter.num}
            </span>
          </span>

          <span className="flex items-center gap-1.5">
            <span className="font-display font-medium text-xs tracking-wide text-white">
              {activeChapter.label}
            </span>
            <span className="font-mono text-[10px] tabular-nums text-neutral-400">
              {percentText}
            </span>
          </span>

          <IconChevronUp
            size={14}
            stroke={2}
            className={`text-neutral-400 transition-transform duration-200 ${
              mobileOpen ? "rotate-180 text-cyan-400" : ""
            }`}
          />
        </button>
      </div>
    </>
  );
};

export default ScrollJourney;
