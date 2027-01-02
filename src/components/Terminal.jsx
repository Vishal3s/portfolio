import React, { useEffect, useRef, useState } from "react";

const FILES = {
  whoami: [
    "Vishal E S — Final-year B.Tech CSE (AI & Robotics) @ VIT Chennai",
    "Agentic AI Intern alum (Kavi India) · Approved Patent holder.",
  ],
  experience: [
    "Kavi India · Agentic AI Intern (Mar 2025 – Jun 2025)",
    "  FastAPI, LLMs, OCR, PyMuPDF PDF-to-data pipelines & Google Sheets sync.",
  ],
  patent: [
    "Approved Patent — Home Assistance System for Hearing and Speech Impaired Users",
    "Runner-up — DataSprint 24h Hackathon (Wellify) & WebSphere Hackathon",
    "8th / 90+ Teams — V-Vortex '26 Hackathon (TrustGrid)",
    "Subject Topper — Grade 12 Computer Science (91.8% CBSE)",
  ],
  apps: [
    "1. Spendemic   (Flutter · Android) — offline-first AI finance, trips & OCR",
    "2. Spotify Tap (Kotlin · Compose)  — invisible edge double-tap overlay",
  ],
  projects: [
    "1. ArthroSense AI [LIVE] — https://arthrosense.netlify.app/",
    "2. Velai                 — AI job scraper & FAISS resume matcher",
    "3. TrustGrid             — Polygon blockchain + RFID/OpenCV IoT security",
    "4. Wellify               — AI corporate wellness (DataSprint Runner-up)",
    "5. Lohar                 — surgical instruments e-commerce UI (Figma)",
    "6. SurviWise             — disaster & emergency contacts UI (Figma)",
    "7. TourEase              — editorial tourism prototype (Figma)",
  ],
  skills: [
    "ai/ml    : PyTorch · LLMs · Agentic AI · RAG · LangChain · MediaPipe · FAISS · OCR",
    "backend  : FastAPI · React · Node.js · REST APIs · Docker · OpenCV · PyMuPDF",
    "mobile   : Flutter · Dart · Kotlin · Jetpack Compose · Android",
    "langs    : Python · Java · C++ · C · SQL · JavaScript · TypeScript · HTML · CSS",
    "data/ops : PostgreSQL · SQLite · Supabase · ChromaDB · Ollama · Gemini API · Polygon",
  ],
  education: [
    "VIT Chennai · B.Tech CSE (AI & Robotics) · CGPA 8.58/10 · 2023–2027",
    "St. Britto's Academy · Grade 12 CBSE 91.8% · Subject Topper (CS) · 2023",
  ],
  resume: ["Updated PDF ready — click 'Resume' in the top bar or inside the Journey strip."],
  offtheclock: [
    "Live synced page: /off-the-clock (Letterboxd film diary + Strava profile)",
    "Raw JSON feed   : /data/activity.json",
  ],
  contact: [
    "email     : vishal.e.s123@gmail.com",
    "github    : github.com/Vishal3s",
    "letterboxd: letterboxd.com/vishal_e_s",
    "strava    : strava.com/athletes/117506454",
    "live feed : /off-the-clock",
  ],
  coffee: ["☕ brewing... done. Productivity +42%"],
};

const HELP = ["commands: " + Object.keys(FILES).join(", ") + ", clear, help"];

const Terminal = () => {
  const [lines, setLines] = useState([
    { t: "vishal-os v2.1 — type 'help', 'experience', 'patent', or 'projects'.", k: "sys" },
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
          try: experience · patent · projects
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
