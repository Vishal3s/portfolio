import React, { Suspense, lazy, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { IconArrowDown, IconArrowRight, IconDownload } from "@tabler/icons-react";
import SculptureFallback from "../components/SculptureFallback";
import { Typewriter } from "../components/Fx";

const CyberSculpture = lazy(() => import("../components/CyberSculpture"));

const ROLE_WORDS = [
  "AI & Full-Stack Engineer",
  "Agentic AI Builder",
  "Mobile App Engineer",
  "CSE · AI & Robotics",
];

const EASE_LUXURY = [0.22, 1, 0.36, 1];

const LandingPage = () => {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const stageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const stageOpacity = useTransform(scrollYProgress, [0, 0.92], [1, 0.25]);

  const headlineY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.15]);

  return (
    <div
      ref={heroRef}
      className="min-h-[100svh] flex flex-col justify-between pt-24 sm:pt-28 pb-7 sm:pb-9 px-6 sm:px-10 bg-black relative overflow-hidden"
    >
      {/* Ambient architectural studio gradients */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_18%,rgba(139,92,246,0.14),transparent_52%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_88%_82%,rgba(34,211,238,0.10),transparent_48%)]" />

      {/* Full-canvas atmospheric 3D gallery centerpiece with scroll depth */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : { y: stageY, scale: stageScale, opacity: stageOpacity }
        }
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        {prefersReducedMotion ? (
          <SculptureFallback />
        ) : (
          <Suspense fallback={<SculptureFallback />}>
            <CyberSculpture />
          </Suspense>
        )}
      </motion.div>

      {/* Subtle radial contrast vignette behind headline & bottom seam fade */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_90%_58%_at_50%_46%,rgba(0,0,0,0.62),rgba(0,0,0,0.22)_58%,transparent_88%)] lg:bg-[radial-gradient(ellipse_56%_60%_at_28%_50%,rgba(0,0,0,0.78),rgba(0,0,0,0.34)_54%,transparent_88%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-32 bg-gradient-to-t from-black via-black/80 to-transparent" />

      {/* 1. Top Editorial Metadata Hairline */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE_LUXURY }}
        className="relative z-10 max-w-6xl w-full mx-auto border-b border-white/10 pb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.15em] sm:tracking-[0.2em] text-neutral-400"
      >
        <span className="whitespace-nowrap">
          <span className="text-neutral-500">00 /</span> PORTFOLIO · VISHAL E S
        </span>

        <span className="hidden md:inline whitespace-nowrap text-neutral-500">
          VIT CHENNAI · AI &amp; ROBOTICS
        </span>

        <span className="inline-flex items-center gap-2 whitespace-nowrap text-neutral-300">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          OPEN TO INTERNSHIPS
        </span>
      </motion.div>

      {/* 2. Centerpiece Typographic Stage */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: headlineY, opacity: headlineOpacity }}
        className="relative z-10 max-w-6xl w-full mx-auto flex-1 flex flex-col justify-center py-10 sm:py-14 pointer-events-none will-change-transform"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: EASE_LUXURY }}
          className="flex items-center gap-3.5 mb-5 sm:mb-7"
        >
          <span className="h-px w-8 sm:w-12 bg-gradient-to-r from-violet-400 via-fuchsia-300 to-cyan-300" />
          <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.24em] text-neutral-300">
            Creative Engineer &amp; Designer
          </p>
        </motion.div>

        <h1 className="font-display font-medium tracking-[-0.03em]">
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.14, ease: EASE_LUXURY }}
            className="block text-[clamp(2.85rem,7.2vw,6.15rem)] leading-[0.95] text-white/95"
          >
            Hello, I&apos;m
          </motion.span>
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22, ease: EASE_LUXURY }}
            className="block sm:pl-10 lg:pl-16 text-[clamp(3.85rem,11vw,9.25rem)] leading-[0.9] text-transparent bg-clip-text bg-gradient-to-r from-white via-violet-200 to-cyan-300"
          >
            Vishal.
          </motion.span>
        </h1>
      </motion.div>

      {/* 3. Bottom Architectural Dock Row */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: EASE_LUXURY }}
        className="relative z-10 max-w-6xl w-full mx-auto border-t border-white/10 pt-5 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 md:gap-5 lg:gap-8 items-end"
      >
        {/* Left: Manifesto bio + live rotating Typewriter */}
        <div className="space-y-2.5">
          <p className="text-sm font-light text-neutral-400 leading-relaxed max-w-sm">
            Building full-stack AI platforms, FastAPI &amp; PyTorch pipelines, and Flutter/Kotlin
            mobile apps at <span className="text-neutral-200 font-normal">VIT Chennai</span>.
          </p>
          <p className="font-mono text-xs sm:text-sm text-cyan-300 h-5 flex items-center">
            <span className="text-neutral-600 mr-1.5">&gt;</span>
            <Typewriter words={ROLE_WORDS} />
          </p>
        </div>

        {/* Center: Minimal animated scroll hairline */}
        <div className="hidden md:flex justify-center pb-0.5">
          <a
            href="#work"
            className="group inline-flex flex-col items-center gap-2 text-neutral-500 hover:text-cyan-300 transition-colors"
          >
            <span className="relative h-7 w-px bg-white/15 overflow-hidden">
              {!prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={{ y: ["-100%", "220%"] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-transparent via-cyan-300 to-transparent"
                />
              )}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em]">
              Scroll to explore
              <IconArrowDown
                size={12}
                stroke={1.75}
                className="group-hover:translate-y-0.5 transition-transform"
              />
            </span>
          </a>
        </div>

        {/* Right: Aligned CTAs + subtle 3D interaction cue */}
        <div className="flex flex-col md:items-end gap-3">
          <div className="flex flex-wrap items-center md:justify-end gap-2 lg:gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-full bg-white text-black text-xs sm:text-sm font-medium whitespace-nowrap hover:bg-cyan-300 transition-colors"
            >
              Explore work
              <IconArrowRight
                size={15}
                stroke={2}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </a>
            <a
              href={`${process.env.PUBLIC_URL}/resume.pdf`}
              download
              className="group inline-flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-full border border-white/15 bg-white/[0.03] backdrop-blur-sm text-white text-xs sm:text-sm font-medium whitespace-nowrap hover:border-cyan-400/70 hover:text-cyan-300 transition-colors"
            >
              Resume
              <IconDownload
                size={15}
                stroke={1.85}
                className="group-hover:translate-y-0.5 transition-transform"
              />
            </a>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 whitespace-nowrap">
            INTERACTIVE 3D · MOVE CURSOR
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default LandingPage;
