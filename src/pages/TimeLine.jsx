import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  IconAward,
  IconBriefcase,
  IconChevronLeft,
  IconChevronRight,
  IconDownload,
  IconExternalLink,
  IconTrophy,
} from "@tabler/icons-react";
import { Reveal, SectionTitle } from "../components/Fx";
import { ACHIEVEMENTS, EXPERIENCE, TIMELINE } from "../data/portfolioData";

const TimeLine = () => {
  const [activeIdx, setActiveIdx] = useState(TIMELINE.length - 1);
  const active = TIMELINE[activeIdx];
  const progressPct = ((activeIdx + 1) / TIMELINE.length) * 100;

  const stepMilestone = (delta) => {
    setActiveIdx((prev) => (prev + delta + TIMELINE.length) % TIMELINE.length);
  };

  return (
    <section className="py-24 bg-neutral-950 text-white px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <SectionTitle kicker="04 / journey" title="Milestones & credentials" />

        {/* Asymmetric Interactive Milestone Dossier */}
        <Reveal>
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Sculptural Kinetic Year Spotlight */}
            <div className="lg:col-span-5 relative rounded-3xl border border-white/10 bg-black p-6 sm:p-8 flex flex-col justify-between overflow-hidden min-h-[360px]">
              {/* Soft ambient studio glow */}
              <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-violet-600/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-cyan-500/15 blur-3xl" />

              {/* Top metadata + Prev/Next controls */}
              <div className="relative z-10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-neutral-400">
                    {String(activeIdx + 1).padStart(2, "0")} /{" "}
                    {String(TIMELINE.length).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full border border-cyan-400/35 bg-cyan-500/10 text-cyan-300">
                    {active.tag}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => stepMilestone(-1)}
                    aria-label="Previous milestone"
                    className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center text-neutral-300 hover:border-cyan-400/60 hover:text-cyan-300 transition-colors"
                  >
                    <IconChevronLeft size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepMilestone(1)}
                    aria-label="Next milestone"
                    className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center text-neutral-300 hover:border-cyan-400/60 hover:text-cyan-300 transition-colors"
                  >
                    <IconChevronRight size={15} />
                  </button>
                </div>
              </div>

              {/* Animated Giant Year & Story */}
              <div className="relative z-10 my-7 flex-1 flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${active.year}-${active.title}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="font-display text-6xl sm:text-7xl lg:text-[5rem] leading-none font-medium tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-violet-200 to-cyan-300">
                      {active.year}
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-normal text-white mt-4">
                      {active.title}
                    </h3>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-cyan-400/90 mt-1.5">
                      {active.location}
                    </div>
                    <p className="text-sm text-neutral-300 leading-relaxed mt-4">
                      {active.details}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-5">
                      {active.highlights.map((chip) => (
                        <span
                          key={chip}
                          className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.04] text-neutral-200"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom timeline progress scrubber */}
              <div className="relative z-10 pt-2">
                <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400"
                    animate={{ width: `${progressPct}%` }}
                    transition={{ type: "spring", stiffness: 220, damping: 28 }}
                  />
                </div>
                <div className="flex items-center justify-between mt-2.5 font-mono text-[10px] tracking-widest text-neutral-500">
                  <span>2023</span>
                  <span className="text-neutral-600 hidden sm:inline">
                    Select a row to inspect
                  </span>
                  <span>2027</span>
                </div>
              </div>
            </div>

            {/* Right: Interactive Chronological Ledger (hairline rows) */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="border-y border-white/10 divide-y divide-white/10">
                {TIMELINE.map((t, i) => {
                  const isActive = i === activeIdx;
                  return (
                    <button
                      key={`${t.year}-${t.title}`}
                      type="button"
                      onClick={() => setActiveIdx(i)}
                      onMouseEnter={() => setActiveIdx(i)}
                      onFocus={() => setActiveIdx(i)}
                      className={`group relative w-full text-left px-4 sm:px-6 py-5 sm:py-6 flex items-center justify-between gap-4 transition-colors focus:outline-none ${
                        isActive ? "bg-white/[0.035]" : "hover:bg-white/[0.02]"
                      }`}
                    >
                      {/* Smooth sliding left active indicator */}
                      {isActive && (
                        <motion.span
                          layoutId="milestone-active-bar"
                          transition={{ type: "spring", stiffness: 360, damping: 32 }}
                          className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-violet-400 via-cyan-400 to-emerald-400"
                        />
                      )}

                      <div className="flex items-start sm:items-center gap-4 sm:gap-6 min-w-0">
                        <div className="shrink-0 w-16 sm:w-20">
                          <div
                            className={`font-mono text-[10px] tracking-widest ${
                              isActive ? "text-cyan-400" : "text-neutral-600"
                            }`}
                          >
                            {String(i + 1).padStart(2, "0")}
                          </div>
                          <div
                            className={`font-mono text-xs sm:text-sm mt-0.5 transition-colors ${
                              isActive
                                ? "text-white"
                                : "text-neutral-400 group-hover:text-neutral-200"
                            }`}
                          >
                            {t.year}
                          </div>
                        </div>

                        <div
                          className={`min-w-0 transition-transform duration-300 ${
                            isActive ? "translate-x-1" : "group-hover:translate-x-1"
                          }`}
                        >
                          <div
                            className={`font-display text-xl sm:text-2xl font-medium tracking-normal transition-colors ${
                              isActive
                                ? "text-white"
                                : "text-neutral-400 group-hover:text-white"
                            }`}
                          >
                            {t.title}
                          </div>
                          <p
                            className={`text-xs sm:text-sm mt-1 truncate transition-colors ${
                              isActive
                                ? "text-neutral-300"
                                : "text-neutral-500 hidden sm:block"
                            }`}
                          >
                            {t.desc}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border transition-colors ${
                          isActive
                            ? "border-cyan-400/45 bg-cyan-500/10 text-cyan-300"
                            : "border-white/10 text-neutral-500 group-hover:border-white/25 group-hover:text-neutral-300"
                        }`}
                      >
                        {t.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Experience & Recognition Grid */}
        <div className="grid lg:grid-cols-2 gap-5 mt-10">
          {/* Experience */}
          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl border border-white/10 bg-black/60 p-6 sm:p-7 flex flex-col">
              <div className="flex items-center gap-2.5 mb-5">
                <span className="w-9 h-9 rounded-xl border border-cyan-400/30 bg-cyan-500/10 flex items-center justify-center text-cyan-300 shrink-0">
                  <IconBriefcase size={18} />
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-neutral-400">
                  Experience
                </span>
              </div>

              {EXPERIENCE.map((exp) => (
                <div key={exp.company} className="flex-1 flex flex-col">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display text-2xl font-medium tracking-normal text-white">
                        {exp.company}
                      </h3>
                      <p className="text-sm text-cyan-300 mt-0.5">{exp.role}</p>
                    </div>
                    <span className="font-mono text-xs text-neutral-500">{exp.period}</span>
                  </div>

                  <ul className="space-y-2.5 mt-5 text-sm text-neutral-300 leading-relaxed">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-white/5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-white/10 bg-neutral-950 text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Patent & Achievements */}
          <Reveal delay={0.14}>
            <div className="h-full rounded-3xl border border-white/10 bg-black/60 p-6 sm:p-7 flex flex-col">
              <div className="flex items-center gap-2.5 mb-5">
                <span className="w-9 h-9 rounded-xl border border-violet-400/30 bg-violet-500/10 flex items-center justify-center text-violet-300 shrink-0">
                  <IconTrophy size={18} />
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-neutral-400">
                  Patent &amp; Achievements
                </span>
              </div>

              <div className="space-y-3">
                {ACHIEVEMENTS.map((item) => {
                  const isPatent = item.badge === "Patent";
                  return (
                    <div
                      key={item.title}
                      className={`rounded-2xl border p-3.5 sm:p-4 transition-colors ${
                        isPatent
                          ? "border-cyan-400/40 bg-gradient-to-r from-violet-950/40 via-black to-cyan-950/30"
                          : "border-white/10 bg-neutral-950/60 hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5 min-w-0">
                          {isPatent && (
                            <IconAward size={18} className="text-cyan-300 mt-0.5 shrink-0" />
                          )}
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-white leading-snug">
                              {item.title}
                            </div>
                            <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`shrink-0 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                            isPatent
                              ? "border-cyan-400/40 bg-cyan-500/10 text-cyan-300"
                              : "border-white/10 bg-white/[0.03] text-neutral-400"
                          }`}
                        >
                          {item.badge}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Download-only Resume action bar (no embedded iframe) */}
        <Reveal delay={0.18}>
          <div className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-br from-violet-950/35 via-black to-cyan-950/25 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="font-mono text-xs text-cyan-400 uppercase tracking-widest mb-1.5">
                Resume · One-page PDF
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-normal text-white">
                Need the full summary?
              </h3>
              <p className="text-sm text-neutral-400 mt-1">
                B.Tech CSE (AI &amp; Robotics) · VIT Chennai · 8.58 CGPA · Expected May 2027
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={`${process.env.PUBLIC_URL}/resume.pdf`}
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-cyan-300 transition-colors"
              >
                <IconDownload size={16} />
                Download PDF
              </a>
              <a
                href={`${process.env.PUBLIC_URL}/resume.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white text-sm hover:border-cyan-400 hover:text-cyan-300 transition-colors"
              >
                Open PDF
                <IconExternalLink size={15} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default TimeLine;
