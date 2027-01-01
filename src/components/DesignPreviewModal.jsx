import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  IconBrandFigma,
  IconBrowser,
  IconChevronLeft,
  IconChevronRight,
  IconExternalLink,
  IconLoader2,
  IconX,
  IconZoomIn,
  IconZoomOut,
} from "@tabler/icons-react";

const DesignPreviewModal = ({ project, allDesigns, onSelectProject, onClose }) => {
  const [mode, setMode] = useState("scroll");
  const [zoomFull, setZoomFull] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  // Reset view mode & loading state whenever active design changes
  useEffect(() => {
    setMode("scroll");
    setZoomFull(false);
    setIframeLoaded(false);
  }, [project?.id]);

  // Lock body scroll and listen for Escape / Left / Right keys when open
  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (allDesigns.length > 1 && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        const idx = allDesigns.findIndex((d) => d.id === project.id);
        if (idx === -1) return;
        const nextIdx =
          e.key === "ArrowRight"
            ? (idx + 1) % allDesigns.length
            : (idx - 1 + allDesigns.length) % allDesigns.length;
        onSelectProject(allDesigns[nextIdx]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, allDesigns, onSelectProject, onClose]);

  const currentIdx = project ? allDesigns.findIndex((d) => d.id === project.id) : -1;
  const goRelative = (delta) => {
    if (currentIdx === -1 || allDesigns.length < 2) return;
    const nextIdx = (currentIdx + delta + allDesigns.length) % allDesigns.length;
    onSelectProject(allDesigns[nextIdx]);
  };

  const embedUrl = project
    ? `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(project.figmaUrl)}`
    : "";

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="design-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-xl p-3 sm:p-6 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} UI showcase`}
        >
          <motion.div
            key="design-modal-panel"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl h-[90vh] max-h-[860px] rounded-3xl border border-white/15 bg-[#08090f] shadow-[0_32px_100px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden"
          >
            {/* Top Studio Toolbar */}
            <div className="shrink-0 px-4 sm:px-5 py-3 border-b border-white/10 bg-white/[0.03] flex flex-wrap items-center justify-between gap-3">
              {/* Left: Window dots + title */}
              <div className="flex items-center gap-3 min-w-0">
                <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-lg font-medium text-white truncate">
                      {project.name}
                    </h3>
                    <span className="hidden md:inline font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                      {project.isPrototype ? "Interactive Proto" : "Design File"}
                    </span>
                  </div>
                  <p className="font-mono text-[11px] text-neutral-400 truncate">
                    {project.subtitle}
                  </p>
                </div>
              </div>

              {/* Center: Mode switcher */}
              <div className="flex items-center gap-1 p-1 rounded-full border border-white/10 bg-black/60">
                <button
                  type="button"
                  onClick={() => setMode("scroll")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-colors ${
                    mode === "scroll"
                      ? "bg-white text-black font-medium"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  <IconBrowser size={14} />
                  <span>Full-Page Scroll</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIframeLoaded(false);
                    setMode("figma");
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-colors ${
                    mode === "figma"
                      ? "bg-white text-black font-medium"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  <IconBrandFigma size={14} />
                  <span>Interactive Figma</span>
                </button>
              </div>

              {/* Right: Zoom (scroll mode) + Open in Figma + Close */}
              <div className="flex items-center gap-2 shrink-0">
                {mode === "scroll" && (
                  <button
                    type="button"
                    onClick={() => setZoomFull((z) => !z)}
                    className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-white/15 text-xs font-mono text-neutral-300 hover:border-cyan-400/60 hover:text-cyan-300 transition-colors"
                    title={zoomFull ? "Fit to width" : "Actual size"}
                  >
                    {zoomFull ? <IconZoomOut size={14} /> : <IconZoomIn size={14} />}
                    <span>{zoomFull ? "Fit" : "100%"}</span>
                  </button>
                )}
                <a
                  href={project.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 text-xs text-neutral-200 hover:border-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  <span className="hidden sm:inline">Open in Figma</span>
                  <IconExternalLink size={14} />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close design preview"
                  className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center text-neutral-300 hover:text-white hover:border-white/40 transition-colors"
                >
                  <IconX size={16} />
                </button>
              </div>
            </div>

            {/* Viewport Area */}
            <div className="relative flex-1 min-h-0 bg-[#040509] overflow-hidden">
              {mode === "scroll" ? (
                <div className="w-full h-full overflow-y-auto overflow-x-auto px-3 sm:px-6 py-5">
                  <div
                    className={`mx-auto rounded-2xl overflow-hidden border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.65)] bg-neutral-950 ${
                      zoomFull ? "w-max max-w-none" : "max-w-5xl w-full"
                    }`}
                  >
                    <img
                      src={`${process.env.PUBLIC_URL}/${project.previewImage}`}
                      alt={`${project.name} full-page UI design`}
                      className={zoomFull ? "block max-w-none" : "block w-full h-auto"}
                    />
                  </div>
                  <p className="text-center font-mono text-[11px] text-neutral-500 mt-4 pb-2">
                    Scroll to inspect the full-page layout · Switch to &ldquo;Interactive Figma&rdquo; to click through frames
                  </p>
                </div>
              ) : (
                <div className="relative w-full h-full flex flex-col">
                  {!iframeLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#040509] z-10 pointer-events-none">
                      <IconLoader2 size={24} className="text-cyan-400 animate-spin" />
                      <span className="font-mono text-xs text-neutral-400">
                        Loading live Figma {project.isPrototype ? "prototype" : "canvas"}...
                      </span>
                    </div>
                  )}
                  <iframe
                    src={embedUrl}
                    title={`${project.name} Interactive Figma Embed`}
                    allowFullScreen
                    onLoad={() => setIframeLoaded(true)}
                    className="w-full flex-1 border-0 bg-neutral-950"
                  />
                  <div className="shrink-0 px-4 py-2 border-t border-white/10 bg-black/80 text-center font-mono text-[10px] text-neutral-500">
                    Tip: If Figma asks to sign in, open the file in Figma or set sharing to &ldquo;Anyone with the link can view&rdquo;.
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Switcher Bar */}
            <div className="shrink-0 px-4 sm:px-5 py-3 border-t border-white/10 bg-white/[0.03] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {allDesigns.map((d) => {
                  const active = d.id === project.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => onSelectProject(d)}
                      className={`px-3 py-1 rounded-full font-mono text-xs transition-colors ${
                        active
                          ? "bg-cyan-400/15 border border-cyan-400/50 text-cyan-200"
                          : "border border-white/10 text-neutral-400 hover:text-white hover:border-white/25"
                      }`}
                    >
                      {d.name}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => goRelative(-1)}
                  aria-label="Previous design"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-white/10 text-xs font-mono text-neutral-300 hover:border-cyan-400/60 hover:text-cyan-300 transition-colors"
                >
                  <IconChevronLeft size={14} />
                  <span className="hidden sm:inline">Prev</span>
                </button>
                <span className="font-mono text-[11px] text-neutral-500 px-1">
                  {String(currentIdx + 1).padStart(2, "0")} /{" "}
                  {String(allDesigns.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => goRelative(1)}
                  aria-label="Next design"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-white/10 text-xs font-mono text-neutral-300 hover:border-cyan-400/60 hover:text-cyan-300 transition-colors"
                >
                  <span className="hidden sm:inline">Next</span>
                  <IconChevronRight size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DesignPreviewModal;
