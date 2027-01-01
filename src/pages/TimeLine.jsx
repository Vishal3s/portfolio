import React from "react";
import { IconDownload, IconExternalLink } from "@tabler/icons-react";
import { Reveal, SectionTitle } from "../components/Fx";
import { TIMELINE } from "../data/portfolioData";

const TimeLine = () => (
  <section className="py-24 bg-neutral-950 text-white px-6 border-t border-white/5">
    <div className="max-w-6xl mx-auto">
      <SectionTitle kicker="04 / journey" title="Milestones & credentials" />

      {/* Horizontal 5-node milestone strip on desktop */}
      <div className="relative">
        <div className="hidden lg:block absolute top-[22px] inset-x-6 h-px bg-gradient-to-r from-violet-500/40 via-cyan-400/50 to-emerald-400/40" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {TIMELINE.map((t, i) => (
            <Reveal key={`${t.year}-${t.title}`} delay={i * 0.06}>
              <div className="relative h-full rounded-2xl border border-white/10 bg-black/60 p-5 hover:border-cyan-400/40 transition-colors">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.85)] ring-4 ring-neutral-950" />
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-violet-500/35 text-violet-300">
                    {t.tag}
                  </span>
                </div>
                <div className="font-mono text-xs text-cyan-400 mb-1">{t.year}</div>
                <h3 className="font-display text-lg font-medium tracking-normal text-white">
                  {t.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 mt-1.5 leading-relaxed">
                  {t.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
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
              B.Tech CSE (AI &amp; Robotics) · VIT Chennai · Expected May 2027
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

export default TimeLine;
