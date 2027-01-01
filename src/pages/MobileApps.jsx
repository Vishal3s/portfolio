import React, { useState } from "react";
import { IconArrowUpRight, IconDeviceMobile } from "@tabler/icons-react";
import { Reveal, SectionTitle } from "../components/Fx";
import PhoneShowcase from "../components/PhoneShowcase";
import { MOBILE_APPS } from "../data/portfolioData";

const MobileApps = () => {
  const [activeId, setActiveId] = useState(MOBILE_APPS[0].id);

  return (
    <section className="py-24 bg-neutral-950 text-white px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <SectionTitle kicker="02 / mobile" title="Native & Flutter apps" />

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-12 items-center">
          {/* Left: Selectable app showcase cards */}
          <div className="space-y-5">
            {MOBILE_APPS.map((app, i) => {
              const isSelected = activeId === app.id;
              const isCyan = app.accent === "cyan";

              return (
                <Reveal key={app.id} delay={i * 0.08}>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveId(app.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveId(app.id);
                      }
                    }}
                    className={`relative rounded-3xl border p-6 sm:p-7 cursor-pointer transition-all duration-300 text-left ${
                      isSelected
                        ? isCyan
                          ? "border-cyan-400/60 bg-black shadow-[0_0_50px_-15px_rgba(34,211,238,0.35)]"
                          : "border-violet-400/60 bg-black shadow-[0_0_50px_-15px_rgba(139,92,246,0.38)]"
                        : "border-white/10 bg-black/50 hover:border-white/25"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[11px] border ${
                            isCyan
                              ? "border-cyan-400/30 bg-cyan-500/10 text-cyan-300"
                              : "border-violet-400/30 bg-violet-500/10 text-violet-300"
                          }`}
                        >
                          <IconDeviceMobile size={13} />
                          {app.platform}
                        </span>
                        <span className="font-mono text-[11px] text-neutral-500">
                          {app.packageId}
                        </span>
                      </div>
                      <a
                        href={app.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-mono text-xs text-neutral-400 hover:text-white transition-colors"
                      >
                        GitHub <IconArrowUpRight size={14} />
                      </a>
                    </div>

                    <h3 className="font-display text-2xl font-medium tracking-normal text-white">
                      {app.name}
                    </h3>
                    <p className="text-neutral-400 text-sm sm:text-base mt-2 leading-relaxed">
                      {app.desc}
                    </p>

                    <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2 mt-5 text-xs sm:text-sm text-neutral-300">
                      {app.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                              isCyan ? "bg-cyan-400" : "bg-violet-400"
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 mt-5">
                      {app.tags.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.03] text-neutral-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Right: Interactive phone stage */}
          <Reveal delay={0.14}>
            <PhoneShowcase activeAppId={activeId} />
            <p className="font-mono text-xs text-neutral-500 text-center mt-4">
              {activeId === "spendemic"
                ? "Try switching tabs or locking the biometric vault"
                : "Double-tap the glowing right edge (or tap Simulate)"}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default MobileApps;
