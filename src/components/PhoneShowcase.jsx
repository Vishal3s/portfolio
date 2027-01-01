import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  IconBattery4,
  IconBrandSpotify,
  IconFingerprint,
  IconHandClick,
  IconLock,
  IconLockOpen,
  IconMessage,
  IconPlayerPause,
  IconPlayerPlay,
  IconScan,
  IconSparkles,
  IconWifi,
} from "@tabler/icons-react";

const SPENDEMIC_TABS = {
  overview: {
    label: "Overview",
    title: "Monthly Spend",
    value: "₹48,250",
    meta: "14% under budget",
    accent: "text-cyan-300",
    barPct: "68%",
    barColor: "from-violet-500 to-cyan-400",
  },
  trips: {
    label: "Trips",
    title: "Goa Trip Budget",
    value: "₹18,400",
    meta: "₹6,600 remaining",
    accent: "text-emerald-300",
    barPct: "74%",
    barColor: "from-emerald-400 to-cyan-400",
  },
  invest: {
    label: "Invest",
    title: "Portfolio Value",
    value: "₹1.42L",
    meta: "+9.4% overall",
    accent: "text-violet-300",
    barPct: "82%",
    barColor: "from-fuchsia-400 to-violet-500",
  },
};

const SpendemicScreen = () => {
  const [tab, setTab] = useState("overview");
  const [locked, setLocked] = useState(false);
  const current = SPENDEMIC_TABS[tab];

  return (
    <div className="relative flex-1 flex flex-col px-4 pt-3 pb-4 text-white">
      {/* App Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="font-display text-lg font-medium leading-tight">Spendemic</div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider">
              Offline-first
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setLocked((v) => !v)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-white/15 bg-white/5 hover:border-cyan-400/60 transition-colors text-[11px] font-mono text-neutral-300"
          aria-label={locked ? "Unlock biometric preview" : "Lock biometric preview"}
        >
          {locked ? <IconLock size={13} className="text-cyan-400" /> : <IconLockOpen size={13} className="text-emerald-400" />}
          <span>{locked ? "Locked" : "Unlocked"}</span>
        </button>
      </div>

      {/* Segmented Tabs */}
      <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10 mb-4">
        {Object.entries(SPENDEMIC_TABS).map(([key, item]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`py-1.5 rounded-lg text-[11px] font-medium transition-colors ${
              tab === key ? "bg-white text-black" : "text-neutral-400 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Primary Metric Card */}
      <motion.div
        key={tab}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900 to-neutral-950 p-4 mb-3"
      >
        <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
          {current.title}
        </div>
        <div className="font-display text-3xl font-medium tracking-tight mt-1">
          {current.value}
        </div>
        <div className={`text-xs mt-1 ${current.accent}`}>{current.meta}</div>
        <div className="h-1.5 w-full rounded-full bg-white/10 mt-3 overflow-hidden">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${current.barColor}`}
            style={{ width: current.barPct }}
          />
        </div>
      </motion.div>

      {/* AI Insight Chip */}
      <div className="rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-3 py-2.5 flex items-center gap-2 mb-4">
        <IconSparkles size={15} className="text-cyan-300 shrink-0" />
        <span className="text-[11px] text-cyan-100 leading-snug">
          AI: Dining spend down 14% this week.
        </span>
      </div>

      {/* Auto-capture feed */}
      <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 mb-2">
        Recent auto-capture
      </div>
      <div className="space-y-2">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-violet-500/15 text-violet-300 flex items-center justify-center shrink-0">
              <IconMessage size={14} />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-medium truncate">UPI Coffee</div>
              <div className="font-mono text-[10px] text-neutral-500">SMS Auto-Capture</div>
            </div>
          </div>
          <span className="font-mono text-xs text-neutral-200 shrink-0">-₹240</span>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-cyan-500/15 text-cyan-300 flex items-center justify-center shrink-0">
              <IconScan size={14} />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-medium truncate">Pharmacy</div>
              <div className="font-mono text-[10px] text-neutral-500">Receipt OCR</div>
            </div>
          </div>
          <span className="font-mono text-xs text-neutral-200 shrink-0">-₹680</span>
        </div>
      </div>

      {/* Biometric lock overlay */}
      <AnimatePresence>
        {locked && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center px-6 text-center z-20"
          >
            <button
              type="button"
              onClick={() => setLocked(false)}
              className="w-16 h-16 rounded-2xl border border-cyan-400/50 bg-cyan-400/10 flex items-center justify-center text-cyan-300 hover:bg-cyan-400/20 transition-colors mb-4"
            >
              <IconFingerprint size={32} />
            </button>
            <div className="font-display text-lg font-medium">Vault Locked</div>
            <p className="text-xs text-neutral-400 mt-1">
              Tap fingerprint to unlock offline ledger
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SpotifyTapScreen = () => {
  const [playerOpen, setPlayerOpen] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [rippleKey, setRippleKey] = useState(0);
  const lastTapRef = useRef(0);

  const triggerSpotify = () => {
    setRippleKey((k) => k + 1);
    setPlayerOpen(true);
    setPlaying(true);
  };

  const handleEdgeTap = () => {
    const now = Date.now();
    if (now - lastTapRef.current < 450) {
      triggerSpotify();
      lastTapRef.current = 0;
    } else {
      lastTapRef.current = now;
    }
  };

  return (
    <div className="relative flex-1 flex flex-col justify-between px-4 pt-6 pb-4 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.22),transparent_60%)] overflow-hidden">
      {/* Android ambient clock */}
      <div className="text-center mt-4">
        <div className="font-display text-5xl font-medium tracking-tight text-white">14:20</div>
        <div className="font-mono text-[11px] text-neutral-400 mt-1">Wed, Dec 30</div>
        <div className="inline-flex items-center gap-1.5 mt-4 px-3 py-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 text-[10px] font-mono text-emerald-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Edge Overlay Service · Active
        </div>
      </div>

      {/* Subtle 4x2 home screen icons */}
      <div className="grid grid-cols-4 gap-3 px-2 my-4">
        {["bg-white/10", "bg-cyan-400/20", "bg-violet-400/20", "bg-white/10", "bg-emerald-400/20", "bg-white/10", "bg-white/10", "bg-fuchsia-400/20"].map(
          (bg, idx) => (
            <div key={idx} className={`aspect-square rounded-2xl border border-white/10 ${bg}`} />
          )
        )}
      </div>

      {/* Hint button for easy single-click demo */}
      <div className="flex flex-col items-center gap-2 z-10 mb-1">
        <button
          type="button"
          onClick={triggerSpotify}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-white/5 hover:border-emerald-400/60 hover:text-emerald-300 transition-colors text-xs text-neutral-200"
        >
          <IconHandClick size={14} />
          <span>{playerOpen ? "Replay Edge Trigger" : "Simulate Double-Tap"}</span>
        </button>
      </div>

      {/* Glowing invisible screen-edge double-tap zone */}
      <button
        type="button"
        onClick={handleEdgeTap}
        aria-label="Double-tap right screen edge to launch Spotify"
        className="group absolute right-0 top-[28%] h-36 w-6 flex items-center justify-end pr-0.5 z-20 cursor-pointer focus:outline-none"
      >
        <span className="h-28 w-1.5 rounded-full bg-gradient-to-b from-cyan-400 via-emerald-400 to-violet-400 opacity-80 group-hover:opacity-100 shadow-[0_0_16px_rgba(52,211,153,0.9)] animate-pulse" />
        <span className="pointer-events-none absolute right-5 whitespace-nowrap px-2 py-1 rounded bg-black/85 border border-white/10 font-mono text-[9px] text-emerald-300 opacity-90">
          2× tap edge
        </span>
      </button>

      {/* Edge ripple feedback */}
      <AnimatePresence>
        {rippleKey > 0 && (
          <motion.span
            key={rippleKey}
            initial={{ scale: 0.2, opacity: 0.7 }}
            animate={{ scale: 3.6, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="pointer-events-none absolute right-0 top-[44%] w-16 h-16 -mt-8 -mr-8 rounded-full border-2 border-emerald-400/80 z-10"
          />
        )}
      </AnimatePresence>

      {/* Slide-up Spotify mini player */}
      <AnimatePresence>
        {playerOpen && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="rounded-2xl border border-emerald-400/35 bg-[#0f1712]/95 backdrop-blur-md p-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.6)] z-30"
          >
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <IconBrandSpotify size={20} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-white truncate">Midnight City</div>
                  <div className="font-mono text-[10px] text-emerald-300/90 truncate">
                    {playing ? "Now Playing · Spotify" : "Paused"}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause playback" : "Play playback"}
                className="w-8 h-8 rounded-full bg-emerald-400 text-black flex items-center justify-center shrink-0 hover:bg-emerald-300 transition-colors"
              >
                {playing ? <IconPlayerPause size={14} /> : <IconPlayerPlay size={14} />}
              </button>
            </div>
            {/* Equalizer bars */}
            <div className="flex items-end gap-1 h-4 mt-3 px-1">
              {[0, 0.15, 0.3, 0.1, 0.25, 0.4, 0.2, 0.05].map((delay, i) => (
                <span
                  key={i}
                  className={`flex-1 rounded-full bg-emerald-400/80 ${playing ? "eq-bar" : "h-1"}`}
                  style={playing ? { animationDelay: `${delay}s` } : undefined}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const PhoneShowcase = ({ activeAppId }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 10 });
  };

  const handleLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      className="relative flex items-center justify-center py-2"
      style={{ perspective: "1000px" }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {/* Ambient radial glow */}
      <div
        className={`pointer-events-none absolute w-72 h-72 rounded-full blur-3xl transition-colors duration-500 ${
          activeAppId === "spendemic" ? "bg-cyan-500/20" : "bg-violet-500/25"
        }`}
      />

      <motion.div
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="relative w-[290px] sm:w-[310px] mx-auto rounded-[2.6rem] p-2.5 bg-gradient-to-b from-neutral-600/60 via-neutral-800/50 to-neutral-950 border border-white/15 shadow-[0_30px_90px_-20px_rgba(34,211,238,0.28)]"
      >
        {/* Inner OLED Screen */}
        <div className="relative rounded-[2.1rem] bg-[#07080d] h-[540px] overflow-hidden flex flex-col border border-white/5">
          {/* Status bar */}
          <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[11px] font-mono text-neutral-400 shrink-0">
            <span>9:41</span>
            <span className="w-16 h-4 rounded-full bg-black border border-white/10" />
            <span className="flex items-center gap-1">
              <IconWifi size={12} />
              <IconBattery4 size={13} />
            </span>
          </div>

          {/* Animated screen switch */}
          <AnimatePresence mode="wait">
            {activeAppId === "spendemic" ? (
              <motion.div
                key="spendemic"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.25 }}
                className="flex-1 flex flex-col min-h-0"
              >
                <SpendemicScreen />
              </motion.div>
            ) : (
              <motion.div
                key="spotifytap"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="flex-1 flex flex-col min-h-0"
              >
                <SpotifyTapScreen />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom gesture indicator */}
          <div className="flex justify-center pb-2.5 pt-1 shrink-0">
            <span className="w-24 h-1 rounded-full bg-white/20" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PhoneShowcase;
