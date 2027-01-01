import React, { useState } from "react";
import { motion } from "motion/react";
import {
  IconActivityHeartbeat,
  IconArrowUpRight,
  IconHeart,
  IconPlane,
  IconShieldLock,
  IconSparkles,
  IconStethoscope,
} from "@tabler/icons-react";
import { Reveal, SectionTitle } from "../components/Fx";
import { WEB_AND_DESIGN_WORK } from "../data/portfolioData";

const FILTERS = ["All", "AI & Web", "Systems", "UI/UX"];

const ICON_MAP = {
  activity: IconActivityHeartbeat,
  sparkles: IconSparkles,
  shield: IconShieldLock,
  heart: IconHeart,
  stethoscope: IconStethoscope,
  plane: IconPlane,
};

const Projects = () => {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? WEB_AND_DESIGN_WORK
      : WEB_AND_DESIGN_WORK.filter((item) => item.category === filter);

  return (
    <section className="py-24 bg-black text-white px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <SectionTitle kicker="01 / web & ai" title="Selected work" />

        {/* Category Filter Pills */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap justify-center items-center gap-1 p-1 rounded-full border border-white/10 bg-neutral-950">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative px-4 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm transition-colors ${
                    active ? "text-black font-medium" : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {filtered.map((p, i) => {
            const Icon = ICON_MAP[p.iconKey] || IconActivityHeartbeat;
            const spanFull = p.featured && (filter === "All" || filter === "AI & Web");

            return (
              <Reveal
                key={p.id}
                delay={(i % 2) * 0.08}
                className={spanFull ? "md:col-span-2" : ""}
              >
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative block h-full rounded-3xl border border-white/10 bg-neutral-950 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 ${
                    spanFull ? "p-8 sm:p-10" : "p-7"
                  }`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${p.gradient} opacity-40 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  <div
                    className={`relative ${
                      spanFull ? "grid md:grid-cols-[1.35fr_0.65fr] gap-8 items-end" : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/15 flex items-center justify-center text-cyan-300 shrink-0">
                            <Icon size={22} />
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-400">
                                {p.category}
                                {spanFull ? " · Featured" : ""}
                              </span>
                              {p.live && (
                                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 font-mono text-[9px] uppercase tracking-widest text-emerald-300">
                                  <span className="relative flex h-1.5 w-1.5">
                                    <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                                  </span>
                                  Live
                                </span>
                              )}
                            </div>
                            <div className="font-mono text-xs text-neutral-400 mt-0.5">
                              {p.subtitle}
                            </div>
                          </div>
                        </div>
                        {!spanFull && (
                          <IconArrowUpRight className="text-neutral-500 group-hover:text-cyan-300 transition-colors shrink-0" />
                        )}
                      </div>

                      <h3
                        className={`font-display font-medium tracking-normal text-white mb-2.5 ${
                          spanFull ? "text-3xl sm:text-4xl" : "text-2xl"
                        }`}
                      >
                        {p.name}
                      </h3>
                      <p className="text-neutral-400 leading-relaxed mb-6 max-w-2xl">{p.desc}</p>

                      <div className="flex flex-wrap gap-2">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className="text-xs font-mono px-2.5 py-1 rounded-full bg-black/50 text-violet-200 border border-white/10"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {spanFull && (
                      <div className="flex flex-col items-start md:items-end justify-between gap-6">
                        <div className="grid grid-cols-2 gap-2 w-full md:w-auto">
                          <div className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3">
                            <div className="font-mono text-[10px] uppercase text-neutral-500">
                              Pipeline
                            </div>
                            <div className="text-sm text-white mt-0.5">MediaPipe + PyTorch</div>
                          </div>
                          <div className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3">
                            <div className="font-mono text-[10px] uppercase text-neutral-500">
                              Inference
                            </div>
                            <div className="text-sm text-cyan-300 mt-0.5">EfficientNet KL 0–4</div>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300 group-hover:text-cyan-300 transition-colors">
                          {p.live ? "Launch live app" : "View project"}{" "}
                          <IconArrowUpRight size={16} />
                        </span>
                      </div>
                    )}
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
