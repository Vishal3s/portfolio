import React from "react";

/** Pure CSS architectural orbital fallback for lazy loading, reduced motion, or non-WebGL */
const SculptureFallback = () => (
  <div className="relative w-full h-full flex items-center justify-center lg:justify-end lg:pr-[12%]">
    <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[430px] lg:h-[430px] flex items-center justify-center opacity-85">
      <div className="absolute inset-0 rounded-full border border-violet-400/25 rotate-12" />
      <div className="absolute inset-6 rounded-full border border-cyan-400/35 -rotate-45" />
      <div className="absolute inset-12 rounded-full border border-white/15 rotate-45" />
      <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br from-violet-500/35 via-neutral-950 to-cyan-400/35 border border-white/15 shadow-[0_0_96px_rgba(34,211,238,0.22)]" />
    </div>
  </div>
);

export default SculptureFallback;
