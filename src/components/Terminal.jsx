import React, { useEffect, useRef, useState } from "react";

const FILES = {
  whoami: [
    "Vishal E S — B.Tech CSE (AI & Robotics) @ VIT Chennai",
    "Builds AI web apps, Flutter & native Android apps, and Figma UIs.",
  ],
  apps: [
    "1. Spendemic   (Flutter · Android) — offline-first AI finance, trips & OCR",
    "2. Spotify Tap (Kotlin · Compose)  — invisible edge double-tap overlay",
  ],
  projects: [
    "1. ArthroSense – AI joint health & biomechanics web platform",
    "2. NotAlone    – anonymous cybersecurity awareness community",
    "3. Surviwise   – disaster tracker + emergency cyber contacts",
    "4. Lohar       – surgical instruments e-commerce UI (Figma)",
    "5. TourEase    – tourism website UI (Figma)",
  ],
  skills: [
    "mobile   : Flutter · Dart · Kotlin · Jetpack Compose · Android",
    "web      : React · Tailwind CSS · Three.js · HTML · CSS",
    "langs    : Python · Java · C · C++",
    "design   : Figma · UI/UX · Git · GitHub · Vercel · Clerk",
    "core     : DSA · OOP · Problem Solving",
  ],
  education: [
    "VIT Chennai · B.Tech CSE (AI & Robotics) · CGPA 8.64 · exp. May 2027",
    "St. Britto's Academy · HSC 91.8% · 2023",
  ],
  resume: ["PDF ready — click 'Resume' in the top bar or inside the Journey strip."],
  contact: ["email : vishal.e.s123@gmail.com", "github: github.com/Vishal3s"],
  coffee: ["☕ brewing... done. Productivity +42%"],
};

const HELP = ["commands: " + Object.keys(FILES).join(", ") + ", clear, help"];

const Terminal = () => {
  const [lines, setLines] = useState([
    { t: "vishal-os v2.0 — type 'help', 'apps', or 'projects'.", k: "sys" },
  ]);
  const [input, setInput] = useState("");
  const boxRef = useRef(null);

  useEffect(() => {
    if (boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight;
  }, [lines]);

  const run = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    setInput("");
    if (!cmd) return;
    if (cmd === "clear") return setLines([]);
    const out = cmd === "help" ? HELP : FILES[cmd] || [`command not found: ${cmd}`];
    setLines((l) => [
      ...l,
      { t: `$ ${cmd}`, k: "cmd" },
      ...out.map((t) => ({ t, k: "out" })),
    ]);
  };

  return (
    <div
      className="h-full min-h-[300px] flex flex-col rounded-2xl overflow-hidden border border-white/10 bg-[#05060a] text-left"
      onClick={() => boxRef.current?.querySelector("input")?.focus()}
    >
      <div className="flex items-center justify-between px-4 py-2.5 bg-white/[0.03] border-b border-white/10 shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
          <span className="ml-2 text-xs font-mono text-neutral-500">vishal@portfolio: ~</span>
        </div>
        <span className="text-[10px] font-mono text-neutral-600 hidden sm:inline">
          try: apps · projects · skills
        </span>
      </div>
      <div ref={boxRef} className="flex-1 overflow-y-auto p-4 font-mono text-xs sm:text-sm space-y-1.5">
        {lines.map((l, i) => (
          <div
            key={i}
            className={
              l.k === "cmd"
                ? "text-cyan-400"
                : l.k === "sys"
                ? "text-violet-400"
                : "text-neutral-300"
            }
          >
            {l.t}
          </div>
        ))}
        <form onSubmit={run} className="flex gap-2 text-emerald-400 pt-1">
          <span>$</span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-transparent outline-none text-white"
            spellCheck={false}
            autoComplete="off"
            aria-label="terminal input"
          />
        </form>
      </div>
    </div>
  );
};

export default Terminal;
