import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";

/** Fade/slide-in on scroll */
export const Reveal = ({ children, delay = 0, y = 30, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

/** Thin gradient bar showing page scroll progress */
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400"
    />
  );
};

/** Soft spotlight that follows the cursor */
export const CursorGlow = () => {
  const ref = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (ref.current) {
        ref.current.style.background = `radial-gradient(500px circle at ${e.clientX}px ${e.clientY}px, rgba(34,211,238,0.10), transparent 60%)`;
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return <div ref={ref} className="pointer-events-none fixed inset-0 z-[5]" />;
};

/** Count up when scrolled into view */
export const CountUp = ({ to, decimals = 0, suffix = "" }) => {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1400;
      const tick = (t) => {
        const p = Math.min((t - start) / dur, 1);
        setVal(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
};

/** Rotating typewriter */
export const Typewriter = ({ words, className = "" }) => {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    const t = setTimeout(
      () => {
        if (!del) {
          setText(word.slice(0, text.length + 1));
          if (text.length + 1 === word.length) setTimeout(() => setDel(true), 1200);
        } else {
          setText(word.slice(0, text.length - 1));
          if (text.length - 1 === 0) {
            setDel(false);
            setI(i + 1);
          }
        }
      },
      del ? 40 : 85
    );
    return () => clearTimeout(t);
  }, [text, del, i, words]);
  return (
    <span className={className}>
      {text}
      <span className="animate-pulse text-cyan-400">▍</span>
    </span>
  );
};

export const SectionTitle = ({ kicker, title }) => (
  <Reveal className="text-center mb-14">
    <p className="font-mono text-cyan-400 text-sm tracking-widest uppercase mb-2">{kicker}</p>
    <h2 className="font-display text-4xl md:text-5xl font-medium tracking-normal bg-clip-text text-transparent bg-gradient-to-r from-white to-neutral-500">
      {title}
    </h2>
  </Reveal>
);
