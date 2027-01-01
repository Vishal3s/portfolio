export const NAV_ITEMS = [
  { id: "work", label: "Work" },
  { id: "apps", label: "Apps" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const WEB_AND_DESIGN_WORK = [
  {
    id: "arthrosense",
    name: "ArthroSense",
    category: "Web",
    featured: true,
    subtitle: "AI Joint Health & Analytics",
    // Customize description or live/repo link anytime
    desc: "AI-assisted web application for joint health monitoring and biomechanics analytics, combining sensor-driven insights with a clean, accessible clinical interface.",
    tags: ["React", "Web App", "AI / HealthTech"],
    gradient: "from-cyan-500/20 via-violet-600/10 to-transparent",
    link: "https://github.com/Vishal3s",
    iconKey: "activity",
  },
  {
    id: "notalone",
    name: "NotAlone",
    category: "Web",
    subtitle: "Cybersecurity Community",
    desc: "A safe, anonymous platform for cybersecurity awareness where users share experiences, blogs, and insights on cyber threats.",
    tags: ["Web", "Cybersecurity", "Community"],
    gradient: "from-violet-600/25 to-transparent",
    link: "https://github.com/Vishal3s",
    iconKey: "shield",
  },
  {
    id: "surviwise",
    name: "Surviwise",
    category: "Web",
    subtitle: "Disaster & Emergency Finder",
    desc: "Web frontend helping users locate recent natural disasters and find cybersecurity emergency contacts quickly under stress.",
    tags: ["React", "Frontend", "Emergency"],
    gradient: "from-rose-600/25 to-transparent",
    link: "https://github.com/Vishal3s",
    iconKey: "alert",
  },
  {
    id: "lohar",
    name: "Lohar",
    category: "UI/UX",
    subtitle: "Surgical Instruments Store",
    desc: "Clean, high-trust e-commerce interface for surgical instruments, designed end-to-end in Figma.",
    tags: ["Figma", "UI/UX", "E-commerce"],
    gradient: "from-sky-500/25 to-transparent",
    link: "https://www.figma.com/",
    iconKey: "stethoscope",
  },
  {
    id: "tourease",
    name: "TourEase",
    category: "UI/UX",
    subtitle: "Tourism Experience",
    desc: "Visually engaging tourism website interface focused on effortless trip discovery and editorial clarity.",
    tags: ["Figma", "UI/UX", "Tourism"],
    gradient: "from-emerald-500/25 to-transparent",
    link: "https://www.figma.com/",
    iconKey: "plane",
  },
];

export const MOBILE_APPS = [
  {
    id: "spendemic",
    name: "Spendemic",
    packageId: "aurelia_finance",
    platform: "Flutter · Android",
    tagline: "Offline-first AI personal finance, trip & investment manager",
    desc: "Offline-first, AI-powered personal finance, trip, and investment manager with SMS/notification auto-capture, receipt OCR, and biometric lock.",
    highlights: [
      "Offline-first private storage with biometric lock",
      "Automatic SMS & notification transaction capture",
      "Receipt OCR scanning & AI spending insights",
      "Unified trip budgets and investment tracking",
    ],
    tags: ["Flutter", "Dart", "Android", "On-Device AI", "Receipt OCR"],
    accent: "cyan",
    link: "https://github.com/Vishal3s",
  },
  {
    id: "spotifytap",
    name: "Spotify Tap",
    packageId: "com.vishal.spotifytap",
    platform: "Kotlin · Jetpack Compose",
    tagline: "Invisible screen-edge double-tap gesture overlay",
    desc: "Custom invisible screen-edge double-tap gesture overlay service built natively on Android to start Spotify playback instantly from any screen.",
    highlights: [
      "Zero-clutter invisible screen-edge overlay service",
      "Custom double-tap gesture detector along the bezel",
      "Instant Spotify playback trigger from any app",
      "Native Android UI built with Kotlin & Jetpack Compose",
    ],
    tags: ["Kotlin", "Jetpack Compose", "Android Overlay", "Gestures"],
    accent: "violet",
    link: "https://github.com/Vishal3s",
  },
];

export const STATS = [
  { label: "CGPA @ VIT", to: 8.64, decimals: 2 },
  { label: "HSC %", to: 91.8, decimals: 1 },
  { label: "Shipped Works", to: 7 },
  { label: "Grad Year", to: 2027, plain: true },
];

export const SKILL_GROUPS = [
  {
    title: "Mobile",
    items: ["Flutter", "Dart", "Kotlin", "Jetpack Compose", "Android"],
    glow: "from-cyan-400/20",
  },
  {
    title: "Web",
    items: ["React", "Tailwind CSS", "Three.js", "HTML", "CSS"],
    glow: "from-violet-500/20",
  },
  {
    title: "Languages",
    items: ["Python", "Java", "C", "C++"],
    glow: "from-fuchsia-500/20",
  },
  {
    title: "Design & Core",
    items: ["Figma", "UI/UX", "Git", "GitHub", "Vercel", "Clerk", "DSA", "OOP"],
    glow: "from-emerald-400/20",
  },
];

export const TIMELINE = [
  {
    year: "2023",
    title: "St. Britto's Academy",
    desc: "HSC 91.8% — foundational CS & math",
    tag: "School",
  },
  {
    year: "2023",
    title: "VIT Chennai",
    desc: "B.Tech CSE (AI & Robotics) — 8.64 CGPA",
    tag: "College",
  },
  {
    year: "2024",
    title: "UI/UX Systems",
    desc: "Designed Lohar & TourEase in Figma",
    tag: "Design",
  },
  {
    year: "2025",
    title: "Web & AI Platforms",
    desc: "Built ArthroSense, NotAlone & Surviwise",
    tag: "Web",
  },
  {
    year: "2026",
    title: "Mobile Engineering",
    desc: "Shipped Spendemic (Flutter) & Spotify Tap (Kotlin)",
    tag: "Mobile",
  },
];

export const CONTACT_INFO = {
  email: "vishal.e.s123@gmail.com",
  phoneDisplay: "+91 82700 40511",
  phoneHref: "tel:+918270040511",
  location: "VIT Chennai, Tamil Nadu, India",
  github: "https://github.com/Vishal3s",
  linkedin: "https://www.linkedin.com/in/vishal-es-129934287/",
};
