import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { IconDownload } from "@tabler/icons-react";
import { NAV_ITEMS } from "../data/portfolioData";

const Navbar = ({ activeId, onSelect }) => {
  const handleClick = (e, id) => {
    e.preventDefault();
    if (onSelect) {
      onSelect(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="pointer-events-auto max-w-5xl mx-auto rounded-full border border-white/10 bg-black/70 backdrop-blur-xl px-3.5 sm:px-5 py-2 flex items-center justify-between gap-2 shadow-[0_8px_32px_rgba(0,0,0,0.65)]">
        {/* Brand monogram */}
        <a
          href="#hero"
          onClick={(e) => handleClick(e, "hero")}
          className="font-display font-medium tracking-wider text-sm sm:text-base text-white shrink-0 pl-1"
        >
          VISHAL<span className="text-cyan-400">.</span>
        </a>

        {/* Active-tracked section links */}
        <nav aria-label="Primary navigation" className="flex items-center gap-0.5 sm:gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleClick(e, item.id)}
                className={`relative px-2.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm transition-colors ${
                  isActive ? "text-white" : "text-neutral-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
          <Link
            to={`${process.env.PUBLIC_URL || ""}/off-the-clock`}
            className="hidden sm:inline-flex px-3.5 py-1.5 rounded-full text-sm text-cyan-300/90 hover:text-cyan-200 transition-colors"
          >
            Life
          </Link>
        </nav>

        {/* Direct Resume download */}
        <a
          href={`${process.env.PUBLIC_URL}/resume.pdf`}
          download
          className="shrink-0 inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full bg-white text-black text-xs sm:text-sm font-medium hover:bg-cyan-300 transition-colors"
        >
          <span className="hidden sm:inline">Resume</span>
          <IconDownload size={14} stroke={2} />
        </a>
      </div>
    </header>
  );
};

export default Navbar;
