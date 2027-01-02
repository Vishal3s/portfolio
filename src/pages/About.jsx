import React from "react";
import { Link } from "react-router-dom";
import {
  IconArrowUpRight,
  IconBrandLetterboxd,
  IconBrandStrava,
  IconMapPin,
} from "@tabler/icons-react";
import { CountUp, Reveal, SectionTitle } from "../components/Fx";
import Terminal from "../components/Terminal";
import { CONTACT_INFO, SKILL_GROUPS, STATS } from "../data/portfolioData";

const About = () => (
  <section className="py-24 bg-black text-white w-full px-6 border-t border-white/5">
    <div className="max-w-6xl mx-auto">
      <SectionTitle kicker="03 / about" title="Identity & stack" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Tile 1: Portrait & Bio */}
        <Reveal className="lg:col-span-5">
          <div className="h-full rounded-3xl border border-white/10 bg-neutral-950 p-5 sm:p-6 flex flex-col gap-5">
            <div className="group relative h-60 sm:h-64 rounded-2xl overflow-hidden border border-white/10 bg-neutral-950">
              <img
                src={`${process.env.PUBLIC_URL}/img1.png`}
                alt="Vishal E S"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover scale-[1.68] origin-[50%_58%] object-[50%_56%] contrast-[1.08] saturate-[0.72] brightness-[0.9] group-hover:saturate-100 group-hover:brightness-100 transition-all duration-500"
              />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.75)_100%)]" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/15 bg-black/65 backdrop-blur-md font-mono text-[11px] text-neutral-200">
                <IconMapPin size={12} className="text-cyan-400" />
                VIT Chennai · AI &amp; Robotics
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                I&apos;m <span className="text-white font-medium">Vishal</span>, a final-year B.Tech
                CSE (<span className="text-cyan-300">AI &amp; Robotics</span>) student at VIT Chennai,
                former Agentic AI Intern at <span className="text-white font-medium">Kavi India</span>,
                and an <span className="text-cyan-300">Approved Patent</span> holder.
              </p>
              <p className="text-sm text-neutral-400 leading-relaxed">
                I build production PyTorch, FastAPI, and LLM web platforms alongside offline-first
                Flutter and native Kotlin Android apps.
              </p>
            </div>

            {/* Off the clock strip */}
            <div className="pt-4 mt-auto border-t border-white/10">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                  Off the clock
                </span>
                <Link
                  to={`${process.env.PUBLIC_URL || ""}/off-the-clock`}
                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-cyan-400 hover:text-cyan-200 transition-colors"
                >
                  Live log →
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={CONTACT_INFO.letterboxd}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-black/50 px-3 py-2.5 hover:border-[#00e054]/50 transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <IconBrandLetterboxd size={18} className="text-[#00e054] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-white truncate">Letterboxd</div>
                      <div className="font-mono text-[10px] text-neutral-500 truncate">Film log</div>
                    </div>
                  </div>
                  <IconArrowUpRight
                    size={13}
                    className="text-neutral-600 group-hover:text-[#00e054] transition-colors shrink-0"
                  />
                </a>

                <a
                  href={CONTACT_INFO.strava}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-black/50 px-3 py-2.5 hover:border-[#fc4c02]/50 transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <IconBrandStrava size={18} className="text-[#fc4c02] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-white truncate">Strava</div>
                      <div className="font-mono text-[10px] text-neutral-500 truncate">
                        Runs &amp; rides
                      </div>
                    </div>
                  </div>
                  <IconArrowUpRight
                    size={13}
                    className="text-neutral-600 group-hover:text-[#fc4c02] transition-colors shrink-0"
                  />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Tile 2: Upgraded Interactive Terminal */}
        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="h-full rounded-3xl border border-white/10 bg-neutral-950 p-4 sm:p-5 flex flex-col">
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="font-mono text-xs uppercase tracking-widest text-neutral-400">
                Interactive shell
              </span>
              <span className="font-mono text-[11px] text-cyan-400">{"type \"help\""}</span>
            </div>
            <div className="flex-1">
              <Terminal />
            </div>
          </div>
        </Reveal>

        {/* Tile 3: Compact 2x2 Metrics */}
        <Reveal delay={0.12} className="lg:col-span-4">
          <div className="h-full grid grid-cols-2 gap-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-3xl border border-white/10 bg-neutral-950 p-5 flex flex-col items-center justify-center text-center hover:border-cyan-400/40 transition-colors"
              >
                <div className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-300">
                  {s.plain ? s.to : <CountUp to={s.to} decimals={s.decimals || 0} />}
                </div>
                <div className="font-mono text-[11px] text-neutral-500 mt-1.5 uppercase tracking-wider">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Tile 4: Categorized Stack Matrix */}
        <Reveal delay={0.16} className="lg:col-span-8">
          <div className="h-full rounded-3xl border border-white/10 bg-neutral-950 p-6 grid sm:grid-cols-2 gap-5">
            {SKILL_GROUPS.map((g) => (
              <div
                key={g.title}
                className="group relative rounded-2xl border border-white/10 bg-black/50 p-4 overflow-hidden"
              >
                <div
                  className={`pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full blur-3xl bg-gradient-to-br ${g.glow} to-transparent opacity-50 group-hover:opacity-100 transition-opacity`}
                />
                <h3 className="relative font-mono text-xs uppercase tracking-widest text-neutral-400 mb-3">
                  {g.title}
                </h3>
                <div className="relative flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-full text-xs border border-white/10 bg-neutral-900 text-neutral-200 hover:border-cyan-400/60 hover:text-cyan-300 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;
