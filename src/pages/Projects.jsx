import React, { useState } from "react";
import { motion } from "motion/react";
import {
  IconActivityHeartbeat,
  IconAlertTriangle,
  IconArrowUpRight,
  IconEye,
  IconHeart,
  IconPlane,
  IconShieldLock,
  IconSparkles,
  IconStethoscope,
} from "@tabler/icons-react";
import { Reveal, SectionTitle } from "../components/Fx";
import DesignPreviewModal from "../components/DesignPreviewModal";
import { WEB_AND_DESIGN_WORK } from "../data/portfolioData";

const FILTERS = ["All", "AI & Web", "Systems", "UI/UX"];

const ICON_MAP = {
  activity: IconActivityHeartbeat,
  sparkles: IconSparkles,
  shield: IconShieldLock,
  heart: IconHeart,
  stethoscope: IconStethoscope,
  alert: IconAlertTriangle,
  plane: IconPlane,
};

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const [activeDesign, setActiveDesign] = useState(null);

  const designProjects = WEB_AND_DESIGN_WORK.filter((item) => item.isDesignShowcase);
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

            if (p.isDesignShowcase) {
              return (
                <Reveal key={p.id} delay={(i % 2) * 0.08}>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveDesign(p)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveDesign(p);
                      }
                    }}
                    className="group relative flex flex-col h-full rounded-3xl border border-white/10 bg-neutral-950 p-6 sm:p-7 overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 text-left focus:outline-none focus-visible:border-cyan-400"
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${p.gradient} opacity-40 group-hover:opacity-100 transition-opacity duration-300`}
                    />

                    {/* Browser-framed UI thumbnail preview */}
                    <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#07080d] mb-5 shrink-0">
                      <div className="flex items-center justify-between gap-2 px-3 py-2 bg-white/[0.04] border-b border-white/10">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-red-500/75" />
                          <span className="w-2 h-2 rounded-full bg-yellow-400/75" />
                          <span className="w-2 h-2 rounded-full bg-green-500/75" />
                        </div>
                        <span className="font-mono text-[10px] text-neutral-400 truncate px-2 py-0.5 rounded bg-black/50 border border-white/5">
                          {p.displayUrl || `${p.id}.design`}
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-wider text-cyan-300 shrink-0">
                          {p.isPrototype ? "Proto" : "Figma"}
                        </span>
                      </div>

                      <div className="relative h-48 sm:h-52 overflow-hidden bg-neutral-950">
                        <img
                          src={`${process.env.PUBLIC_URL}/${p.previewImage}`}
                          alt={`${p.name} UI preview`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/75 to-transparent" />
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 font-mono text-[10px] text-white opacity-90 group-hover:border-cyan-400/60 group-hover:text-cyan-200 transition-colors">
                          <IconEye size={12} />
                          Preview UI
                        </span>
                      </div>
                    </div>

                    <div className="relative flex-1 flex flex-col">
                      <div className="flex items-center gap-2.5 mb-2">
                        <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/15 flex items-center justify-center text-cyan-300 shrink-0">
                          <Icon size={16} />
                        </div>
                        <div className="min-w-0">
                          <div className="font-mono text-[10px] uppercase tracking-widest text-cyan-400">
                            {p.category} · Interactive Showcase
                          </div>
                          <div className="font-mono text-xs text-neutral-400 truncate">
                            {p.subtitle}
                          </div>
                        </div>
                      </div>

                      <h3 className="font-display text-2xl font-medium tracking-normal text-white mt-2 mb-2">
                        {p.name}
                      </h3>
                      <p className="text-neutral-400 text-sm sm:text-base leading-relaxed mb-5 flex-1">
                        {p.desc}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-5">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className="text-xs font-mono px-2.5 py-1 rounded-full bg-black/50 text-violet-200 border border-white/10"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-white/10">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 group-hover:text-white transition-colors">
                          <IconEye size={15} />
                          Preview full site
                        </span>
                        <a
                          href={p.figmaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-mono text-xs text-neutral-400 hover:text-cyan-300 transition-colors"
                        >
                          Figma
                          <IconArrowUpRight size={14} />
                        </a>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            }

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

      {/* Interactive Full-Page UI & Figma Embed Modal */}
      <DesignPreviewModal
        project={activeDesign}
        allDesigns={designProjects}
        onSelectProject={setActiveDesign}
        onClose={() => setActiveDesign(null)}
      />
    </section>
  );
};

export default Projects;
