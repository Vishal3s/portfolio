import React from "react";
import {
  IconAward,
  IconBriefcase,
  IconDownload,
  IconExternalLink,
  IconTrophy,
} from "@tabler/icons-react";
import { Reveal, SectionTitle } from "../components/Fx";
import { ACHIEVEMENTS, EXPERIENCE, TIMELINE } from "../data/portfolioData";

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

export default TimeLine;
