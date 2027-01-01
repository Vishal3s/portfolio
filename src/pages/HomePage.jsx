import React, { useCallback, useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import ScrollJourney from "../components/ScrollJourney";
import { CursorGlow, ScrollProgress } from "../components/Fx";
import LandingPage from "./LandingPage";
import Projects from "./Projects";
import MobileApps from "./MobileApps";
import About from "./About";
import TimeLine from "./TimeLine";
import Contact from "./Contact";

const SECTION_IDS = ["hero", "work", "apps", "about", "journey", "contact"];

const SECTION_TO_NAV = {
  hero: "hero",
  work: "work",
  apps: "apps",
  about: "about",
  journey: "about",
  contact: "contact",
};

function HomePage() {
  const [activeSection, setActiveSection] = useState("hero");
  const isManualScrollRef = useRef(false);
  const scrollTimeoutRef = useRef(null);

  const navActiveId = SECTION_TO_NAV[activeSection] || "hero";

  const handleNavSelect = useCallback((id) => {
    isManualScrollRef.current = true;
    setActiveSection(id);

    const el = document.getElementById(id);
    if (el) {
      window.history.pushState(null, "", `#${id}`);
      const prefersReduced =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }

    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    scrollTimeoutRef.current = setTimeout(() => {
      isManualScrollRef.current = false;
    }, 800);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const hashId = hash.slice(1);
        if (SECTION_IDS.includes(hashId)) {
          setActiveSection(hashId);
        }
        const el = document.getElementById(hashId);
        if (el) {
          const prefersReduced =
            typeof window.matchMedia === "function" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
        }
      }
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const visible = new Set();

    const pickActiveFromVisible = () => {
      if (visible.size === 0) return;
      if (visible.size === 1) {
        setActiveSection(visible.values().next().value);
        return;
      }

      const targetY = window.innerHeight * 0.35;
      let bestId = null;
      let bestDist = Infinity;

      visible.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const dist =
          targetY >= rect.top && targetY <= rect.bottom
            ? 0
            : Math.min(Math.abs(rect.top - targetY), Math.abs(rect.bottom - targetY));
        if (dist < bestDist) {
          bestDist = dist;
          bestId = id;
        }
      });

      if (bestId) setActiveSection(bestId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visible.add(entry.target.id);
          } else {
            visible.delete(entry.target.id);
          }
        });

        if (isManualScrollRef.current) return;
        pickActiveFromVisible();
      },
      {
        root: null,
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0,
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const handleEdgeScroll = () => {
      if (isManualScrollRef.current) return;
      const scrollTop = window.scrollY;
      if (scrollTop < 40) {
        setActiveSection("hero");
        return;
      }
      const docHeight = document.documentElement.scrollHeight;
      if (window.innerHeight + scrollTop >= docHeight - 24) {
        setActiveSection("contact");
        return;
      }
      pickActiveFromVisible();
    };

    window.addEventListener("scroll", handleEdgeScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleEdgeScroll);
    };
  }, []);

  return (
    <div className="relative bg-black text-white min-h-screen">
      <ScrollProgress />
      <CursorGlow />
      <ScrollJourney activeId={activeSection} onSelect={handleNavSelect} />
      <Navbar activeId={navActiveId} onSelect={handleNavSelect} />

      <main>
        <section id="hero"><LandingPage /></section>
        <section id="work"><Projects /></section>
        <section id="apps"><MobileApps /></section>
        <section id="about"><About /></section>
        <section id="journey"><TimeLine /></section>
        <section id="contact"><Contact /></section>
      </main>
    </div>
  );
}

export default HomePage;
