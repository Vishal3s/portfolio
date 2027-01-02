import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  IconArrowLeft,
  IconArrowUpRight,
  IconBrandLetterboxd,
  IconBrandStrava,
  IconCalendar,
  IconClock,
  IconCode,
  IconExternalLink,
  IconLock,
  IconMountain,
  IconRepeat,
  IconRoute,
  IconStarFilled,
} from "@tabler/icons-react";
import { CursorGlow, Reveal, ScrollProgress } from "../components/Fx";
import { CONTACT_INFO } from "../data/portfolioData";

const TABS = ["All", "Letterboxd", "Strava"];

const formatShortDate = (iso) => {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

const formatRating = (r) => {
  if (typeof r !== "number" || Number.isNaN(r)) return "Unrated";
  const full = Math.floor(r);
  const half = r - full >= 0.5;
  return "★".repeat(full) + (half ? "½" : "");
};

const OffTheClock = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [tab, setTab] = useState("All");
  const [filmFilter, setFilmFilter] = useState("all");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    let active = true;
    const url = `${process.env.PUBLIC_URL}/data/activity.json`;
    fetch(url, { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (active) setData(json);
      })
      .catch((err) => {
        if (active) setError(err.message || "Failed to load activity feed");
      });
    return () => {
      active = false;
    };
  }, []);

  const homePath = `${process.env.PUBLIC_URL || ""}/`;
  const lb = data?.letterboxd;
  const st = data?.strava;
  const films = lb?.films || [];
  const visibleFilms =
    filmFilter === "five" ? films.filter((f) => typeof f.rating === "number" && f.rating >= 5) : films;
  const activities = st?.activities || [];

  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
      <ScrollProgress />
      <CursorGlow />

      {/* Subtle ambient background glows */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_12%_10%,rgba(0,224,84,0.06),transparent_48%)]" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_88%_18%,rgba(252,76,2,0.07),transparent_45%)]" />

      {/* Top Navigation Bar */}
      <header className="fixed top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
        <div className="pointer-events-auto max-w-6xl mx-auto rounded-full border border-white/10 bg-black/75 backdrop-blur-xl px-3.5 sm:px-5 py-2 flex items-center justify-between gap-3 shadow-[0_8px_32px_rgba(0,0,0,0.65)]">
          <Link
            to={homePath}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-neutral-300 hover:text-white transition-colors shrink-0"
          >
            <IconArrowLeft size={15} />
            <span>Portfolio</span>
          </Link>

          <div className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-neutral-400 truncate">
            VISHAL<span className="text-cyan-400">.</span> / OFF THE CLOCK
          </div>

          <a
            href={`${process.env.PUBLIC_URL}/data/activity.json`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/15 bg-white/[0.04] font-mono text-[10px] sm:text-[11px] text-neutral-300 hover:border-cyan-400/60 hover:text-cyan-300 transition-colors"
          >
            <IconCode size={13} />
            <span className="hidden sm:inline">JSON feed</span>
          </a>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-24">
        {/* Editorial Header */}
        <div className="border-b border-white/10 pb-8 mb-12">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 mb-5">
            <span>00 / LIVE SYNCED ENDPOINT</span>
            <span className="inline-flex items-center gap-2 text-neutral-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              {data?.syncedAt ? `Synced ${formatShortDate(data.syncedAt)}` : "Syncing feed..."}
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium tracking-tight leading-[0.98] text-white">
                Cinema &amp;{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ade80] via-cyan-300 to-[#ff783c]">
                  Miles.
                </span>
              </h1>
              <p className="text-sm sm:text-base text-neutral-400 max-w-xl mt-4 leading-relaxed">
                A dedicated feed synced from my{" "}
                <span className="text-white font-normal">Letterboxd</span> film diary and{" "}
                <span className="text-white font-normal">Strava</span> athlete profile — updated
                automatically via GitHub Actions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={CONTACT_INFO.letterboxd}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00e054]/35 bg-[#00e054]/10 text-sm text-[#4ade80] hover:bg-[#00e054] hover:text-black transition-colors"
              >
                <IconBrandLetterboxd size={16} />
                <span>Letterboxd</span>
                <IconArrowUpRight size={14} />
              </a>
              <a
                href={CONTACT_INFO.strava}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#fc4c02]/35 bg-[#fc4c02]/10 text-sm text-[#ff783c] hover:bg-[#fc4c02] hover:text-white transition-colors"
              >
                <IconBrandStrava size={16} />
                <span>Strava</span>
                <IconArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Section Switcher Pills */}
          <div className="mt-8 inline-flex items-center gap-1 p-1 rounded-full border border-white/10 bg-neutral-950">
            {TABS.map((t) => {
              const active = tab === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`relative px-4 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm transition-colors ${
                    active ? "text-black font-medium" : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="otc-tab"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">{t}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading & Error states */}
        {!data && !error && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 animate-pulse">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="aspect-[2/3] rounded-2xl bg-neutral-900 border border-white/5" />
            ))}
          </div>
        )}

        {error && (
          <div className="rounded-3xl border border-rose-500/30 bg-rose-950/20 p-6 text-center font-mono text-sm text-rose-200">
            Could not load synced feed ({error}). Try refreshing in a moment.
          </div>
        )}

        {/* ───────── LETTERBOXD SECTION ───────── */}
        {data && (tab === "All" || tab === "Letterboxd") && (
          <section className="mb-20">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#4ade80] mb-1.5">
                  <IconBrandLetterboxd size={15} />
                  <span>Letterboxd · @{lb?.handle}</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-normal text-white">
                  Recent film diary
                </h2>
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-full border border-white/10 bg-neutral-950">
                <button
                  type="button"
                  onClick={() => setFilmFilter("all")}
                  className={`px-3.5 py-1 rounded-full font-mono text-[11px] transition-colors ${
                    filmFilter === "all"
                      ? "bg-[#00e054] text-black font-medium"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  All ({films.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilmFilter("five")}
                  className={`px-3.5 py-1 rounded-full font-mono text-[11px] transition-colors inline-flex items-center gap-1 ${
                    filmFilter === "five"
                      ? "bg-[#00e054] text-black font-medium"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  <IconStarFilled size={11} /> 5★ ({lb?.stats?.fiveStarCount || 0})
                </button>
              </div>
            </div>

            {/* Letterboxd Stats Strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Films in Feed", value: lb?.stats?.totalLogged ?? "—" },
                {
                  label: "Avg Rating",
                  value: lb?.stats?.avgRating ? `${lb.stats.avgRating} / 5` : "—",
                },
                { label: "5-Star Picks", value: lb?.stats?.fiveStarCount ?? "—" },
                { label: "Latest Watch", value: formatShortDate(lb?.stats?.latestWatch) },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-neutral-950 px-5 py-4"
                >
                  <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                    {stat.label}
                  </div>
                  <div className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-white mt-1">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Poster Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {visibleFilms.map((film, i) => (
                <Reveal key={`${film.title}-${film.watchedDate || i}`} delay={(i % 5) * 0.04}>
                  <a
                    href={film.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full rounded-2xl border border-white/10 bg-neutral-950 overflow-hidden hover:border-[#00e054]/55 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="relative aspect-[2/3] bg-neutral-900 overflow-hidden">
                      {film.poster ? (
                        <img
                          src={film.poster}
                          alt={`${film.title} poster`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-4 text-center font-display text-lg text-neutral-500">
                          {film.title}
                        </div>
                      )}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                      {typeof film.rating === "number" && (
                        <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/80 backdrop-blur-md border border-[#00e054]/40 font-mono text-[10px] text-[#4ade80]">
                          {formatRating(film.rating)}
                        </span>
                      )}

                      {film.rewatch && (
                        <span
                          className="absolute top-2.5 left-2.5 w-6 h-6 rounded-full bg-black/80 border border-white/15 flex items-center justify-center text-cyan-300"
                          title="Rewatch"
                        >
                          <IconRepeat size={12} />
                        </span>
                      )}
                    </div>

                    <div className="p-3.5">
                      <h3 className="font-display text-base font-medium text-white truncate group-hover:text-[#4ade80] transition-colors">
                        {film.title}
                      </h3>
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-neutral-500 mt-1">
                        <span>{film.year || "—"}</span>
                        <span className="inline-flex items-center gap-1 truncate">
                          <IconCalendar size={10} />
                          {formatShortDate(film.watchedDate)}
                        </span>
                      </div>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* ───────── STRAVA SECTION ───────── */}
        {data && (tab === "All" || tab === "Strava") && (
          <section>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#ff783c] mb-1.5">
                  <IconBrandStrava size={15} />
                  <span>Strava · Athlete #{st?.athleteId}</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-normal text-white">
                  Training &amp; miles
                </h2>
              </div>

              <a
                href={CONTACT_INFO.strava}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-400 hover:text-[#ff783c] transition-colors"
              >
                Open Strava profile <IconExternalLink size={14} />
              </a>
            </div>

            {activities.length > 0 ? (
              <>
                {st?.stats && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                      {
                        label: "YTD Run Distance",
                        value: `${st.stats.ytdDistanceKm} km`,
                      },
                      {
                        label: "YTD Runs",
                        value: st.stats.ytdRuns,
                      },
                      {
                        label: "All-Time Distance",
                        value: `${st.stats.allTimeDistanceKm} km`,
                      },
                      {
                        label: "All-Time Elevation",
                        value: `${st.stats.allTimeElevationM} m`,
                      },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border border-white/10 bg-neutral-950 px-5 py-4"
                      >
                        <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                          {stat.label}
                        </div>
                        <div className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-white mt-1">
                          {stat.value}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="border-y border-white/10 divide-y divide-white/10">
                  {activities.map((act) => (
                    <a
                      key={act.id}
                      href={act.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 px-2 sm:px-4 hover:bg-white/[0.025] transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5 mb-1">
                          <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-[#fc4c02]/40 bg-[#fc4c02]/10 text-[#ff783c]">
                            {act.sportType}
                          </span>
                          <span className="font-mono text-xs text-neutral-500">
                            {formatShortDate(act.date)}
                          </span>
                        </div>
                        <div className="font-display text-xl font-medium text-white group-hover:text-[#ff783c] transition-colors truncate">
                          {act.name}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 sm:gap-6 font-mono text-xs text-neutral-300 shrink-0">
                        <span className="inline-flex items-center gap-1.5">
                          <IconRoute size={14} className="text-[#fc4c02]" />
                          {act.distanceKm} km
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <IconClock size={14} className="text-neutral-500" />
                          {act.durationFormatted}
                        </span>
                        <span className="text-cyan-300">{act.paceOrSpeed}</span>
                        <span className="inline-flex items-center gap-1.5 text-neutral-400">
                          <IconMountain size={14} />
                          {act.elevationM} m
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </>
            ) : (
              <div className="rounded-3xl border border-white/10 bg-neutral-950 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="w-11 h-11 rounded-2xl border border-[#fc4c02]/35 bg-[#fc4c02]/10 flex items-center justify-center text-[#fc4c02]">
                      <IconBrandStrava size={22} />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-medium text-white">
                        {st?.athlete?.name || "VISHAL E"}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 mt-0.5">
                        <span className="font-mono text-xs text-neutral-500">
                          Athlete #{st?.athleteId}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-[#fc4c02]/35 bg-[#fc4c02]/10 font-mono text-[10px] uppercase tracking-wider text-[#ff783c]">
                          <IconLock size={10} />
                          {st?.athlete?.visibility === "FollowersOnly"
                            ? "Followers Only"
                            : st?.athlete?.visibility || "Private"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-neutral-400 leading-relaxed">
                    Your Strava profile is currently set to{" "}
                    <span className="text-white">Followers Only</span>, so unauthenticated sync
                    only exposes your athlete name and ID. Once you either add Strava API secrets
                    to GitHub Actions or set Strava Privacy → Profile Page to{" "}
                    <span className="text-white">Everyone</span>, your runs, rides, distances, and
                    elevation stats will populate here automatically.
                  </p>
                  <div className="font-mono text-[11px] text-neutral-500">
                    GitHub Secrets: STRAVA_CLIENT_ID · STRAVA_CLIENT_SECRET · STRAVA_REFRESH_TOKEN
                  </div>
                </div>

                <a
                  href={CONTACT_INFO.strava}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#fc4c02] text-white text-sm font-medium hover:bg-[#ff601f] transition-colors"
                >
                  Follow on Strava
                  <IconArrowUpRight size={16} />
                </a>
              </div>
            )}
          </section>
        )}

        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-neutral-500">
          <Link to={homePath} className="hover:text-cyan-300 transition-colors">
            ← Back to main portfolio
          </Link>
          <span>Synced via scripts/sync-activity.mjs · Updated every 6h</span>
        </footer>
      </main>
    </div>
  );
};

export default OffTheClock;
