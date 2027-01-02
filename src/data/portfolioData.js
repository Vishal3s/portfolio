export const NAV_ITEMS = [
  { id: "work", label: "Work" },
  { id: "apps", label: "Apps" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const WEB_AND_DESIGN_WORK = [
  {
    id: "arthrosense",
    name: "ArthroSense AI",
    category: "AI & Web",
    featured: true,
    live: true,
    subtitle: "Multimodal Knee Osteoarthritis Screening & Care",
    desc: "Full-stack healthcare platform unifying MediaPipe Pose biomechanical analysis (gait, knee flexion, Sit-to-Stand tracking) with a Dockerized PyTorch + FastAPI inference service using EfficientNet-B0/B3 probability averaging for Kellgren–Lawrence Grades 0–4 knee X-ray grading.",
    tags: ["PyTorch", "FastAPI", "React", "MediaPipe Pose", "EfficientNet", "Docker", "JWT"],
    gradient: "from-cyan-500/20 via-violet-600/10 to-transparent",
    link: "https://arthrosense.netlify.app/",
    iconKey: "activity",
  },
  {
    id: "velai",
    name: "Velai",
    category: "AI & Web",
    subtitle: "AI Multi-Portal Job Scraper & Resume Matcher",
    desc: "Full-stack AI platform automating multi-portal job scraping, aggregation, and structured resume parsing with FAISS + Sentence Transformers semantic matching and LLM-driven tailored application packages.",
    tags: ["Python", "FastAPI", "React", "FAISS", "Sentence Transformers", "LLMs"],
    gradient: "from-violet-600/25 to-transparent",
    link: "https://github.com/Vishal3s",
    iconKey: "sparkles",
  },
  {
    id: "trustgrid",
    name: "TrustGrid",
    category: "Systems",
    subtitle: "Zero-Trust IoT Access Control · 8th / 90+ Teams (V-Vortex '26)",
    desc: "Blockchain-backed IoT security system combining RFID authentication and OpenCV facial recognition for multi-factor zero-trust access control, with Polygon smart contracts recording immutable on-chain forensic audit logs.",
    tags: ["Polygon", "Smart Contracts", "Blockchain", "IoT", "RFID", "OpenCV"],
    gradient: "from-rose-600/20 to-transparent",
    link: "https://github.com/Vishal3s",
    iconKey: "shield",
  },
  {
    id: "wellify",
    name: "Wellify",
    category: "AI & Web",
    subtitle: "AI Corporate Wellness · Runner-up, DataSprint 24h",
    desc: "AI-powered corporate wellness platform integrating intelligent health coaching, real-time posture analysis, habit tracking, and gamified team engagement.",
    tags: ["AI / ML", "Posture Analysis", "Computer Vision", "Web App"],
    gradient: "from-emerald-500/20 to-transparent",
    link: "https://github.com/Vishal3s",
    iconKey: "heart",
  },
  {
    id: "lohar",
    name: "Lohar",
    category: "UI/UX",
    subtitle: "Surgical Instruments E-Commerce UI",
    desc: "Clean, high-trust e-commerce interface for surgical instruments designed end-to-end in Figma.",
    tags: ["Figma", "Prototype", "UI/UX", "E-commerce"],
    gradient: "from-sky-500/20 to-transparent",
    previewImage: "designs/lohar.webp",
    displayUrl: "lohar.design",
    figmaUrl:
      "https://www.figma.com/proto/T06Mdur23q7lNG4rnFsZHm/LOHAR?page-id=0%3A1&node-id=5-58&starting-point-node-id=5%3A58",
    link: "https://www.figma.com/proto/T06Mdur23q7lNG4rnFsZHm/LOHAR?page-id=0%3A1&node-id=5-58&starting-point-node-id=5%3A58",
    isDesignShowcase: true,
    isPrototype: true,
    iconKey: "stethoscope",
  },
  {
    id: "surviwise",
    name: "SurviWise",
    category: "UI/UX",
    subtitle: "Disaster Response & Emergency Contacts UI",
    desc: "Emergency-first web interface designed in Figma to help users locate recent natural disasters and reach critical cybersecurity and rescue contacts quickly under stress.",
    tags: ["Figma", "Prototype", "UI/UX", "Emergency"],
    gradient: "from-amber-500/20 to-transparent",
    previewImage: "designs/surviwise.webp",
    displayUrl: "surviwise.ui",
    figmaUrl:
      "https://www.figma.com/proto/P6DkO2NrHXvokD205OYhxH/SurviWise?page-id=2005%3A67&node-id=2006-67&starting-point-node-id=2006%3A67",
    link: "https://www.figma.com/proto/P6DkO2NrHXvokD205OYhxH/SurviWise?page-id=2005%3A67&node-id=2006-67&starting-point-node-id=2006%3A67",
    isDesignShowcase: true,
    isPrototype: true,
    iconKey: "alert",
  },
  {
    id: "tourease",
    name: "TourEase",
    category: "UI/UX",
    subtitle: "Editorial India Tourism Prototype",
    desc: "Interactive tourism website prototype crafted in Figma featuring editorial destination discovery across India, curated itineraries, and clean booking flows.",
    tags: ["Figma", "Prototype", "UI/UX", "Tourism"],
    gradient: "from-teal-500/20 to-transparent",
    previewImage: "designs/tourease.webp",
    displayUrl: "tourease.travel",
    figmaUrl:
      "https://www.figma.com/proto/NPw9mqlYdUmuHoD6xbphDs/TourEase?node-id=2-2&starting-point-node-id=2-2&scaling=scale-down-width&content-scaling=fixed",
    link: "https://www.figma.com/proto/NPw9mqlYdUmuHoD6xbphDs/TourEase?node-id=2-2&starting-point-node-id=2-2&scaling=scale-down-width&content-scaling=fixed",
    isDesignShowcase: true,
    isPrototype: true,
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

export const EXPERIENCE = [
  {
    company: "Kavi India",
    role: "Agentic AI Intern",
    period: "Mar 2025 – Jun 2025",
    stack: ["Python", "FastAPI", "LLMs", "OCR", "PyMuPDF", "Google Sheets API"],
    bullets: [
      "Architected automated PDF-to-structured-data workflows using FastAPI, LLMs, OCR, and PyMuPDF.",
      "Implemented PDF quality preprocessing and coordinate-based spatial text mapping across heterogeneous templates.",
      "Built automated Google Sheets integration pipelines syncing extracted records into operational workflows.",
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    badge: "Patent",
    title: "Approved Patent",
    detail: "Home Assistance System for Hearing and Speech Impaired Users and Method Thereof.",
  },
  {
    badge: "Runner-up",
    title: "DataSprint 24-Hour Hackathon (VIT Chennai)",
    detail: "Built Wellify, an AI-powered corporate wellness platform.",
  },
  {
    badge: "Runner-up",
    title: "WebSphere Hackathon (VIT Chennai)",
    detail: "Awarded second place for full-stack web engineering.",
  },
  {
    badge: "8th / 90+",
    title: "V-Vortex '26 Hackathon",
    detail: "Built TrustGrid, a zero-trust blockchain IoT access control system.",
  },
  {
    badge: "Academic",
    title: "Subject Topper — Grade 12 Computer Science",
    detail: "St. Britto's Academy (CBSE, 91.8%).",
  },
];

export const STATS = [
  { label: "CGPA @ VIT", to: 8.58, decimals: 2 },
  { label: "Approved Patent", to: 1 },
  { label: "Shipped Works", to: 9 },
  { label: "Grad Year", to: 2027, plain: true },
];

export const SKILL_GROUPS = [
  {
    title: "AI & ML",
    items: [
      "PyTorch",
      "Deep Learning",
      "LLMs",
      "Agentic AI",
      "RAG",
      "LangChain",
      "Computer Vision",
      "MediaPipe Pose",
      "EfficientNet",
      "FAISS",
      "OCR",
    ],
    glow: "from-cyan-400/20",
  },
  {
    title: "Backend & Web",
    items: ["FastAPI", "React", "Node.js", "REST APIs", "Tailwind CSS", "OpenCV", "PyMuPDF", "Docker"],
    glow: "from-violet-500/20",
  },
  {
    title: "Mobile",
    items: ["Flutter", "Dart", "Kotlin", "Jetpack Compose", "Android"],
    glow: "from-fuchsia-500/20",
  },
  {
    title: "Languages & Data",
    items: [
      "Python",
      "Java",
      "C++",
      "C",
      "SQL",
      "JavaScript",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "ChromaDB",
      "Ollama",
      "Gemini API",
      "Polygon",
    ],
    glow: "from-emerald-400/20",
  },
];

export const TIMELINE = [
  {
    year: "2023",
    title: "St. Britto's Academy",
    location: "Chennai · Grade 12 CBSE",
    desc: "91.8% CBSE · Subject Topper in Computer Science",
    details:
      "Graduated Grade 12 CBSE with 91.8% overall and earned Subject Topper in Computer Science, building the algorithmic foundation for engineering.",
    highlights: ["91.8% CBSE", "CS Subject Topper"],
    tag: "School",
  },
  {
    year: "2023",
    title: "VIT Chennai",
    location: "B.Tech CSE · AI & Robotics",
    desc: "B.Tech CSE (AI & Robotics) · 8.58 CGPA",
    details:
      "Pursuing B.Tech in Computer Science & Engineering specializing in AI and Robotics, maintaining an 8.58 / 10 CGPA with deep focus on ML, DSA, and systems.",
    highlights: ["8.58 / 10 CGPA", "Expected May 2027"],
    tag: "College",
  },
  {
    year: "2025",
    title: "Kavi India",
    location: "Agentic AI Intern · Mar–Jun 2025",
    desc: "Agentic AI Intern — FastAPI, LLMs, OCR & PyMuPDF",
    details:
      "Architected automated document-processing pipelines converting unstructured PDFs into structured operational records using FastAPI, LLMs, OCR, PyMuPDF, and Google Sheets API.",
    highlights: ["FastAPI & LLMs", "Spatial OCR", "Google Sheets Sync"],
    tag: "Intern",
  },
  {
    year: "2025–26",
    title: "AI, Web & Hackathons",
    location: "Production Platforms & Podiums",
    desc: "ArthroSense AI (Live), Velai, TrustGrid & DataSprint Runner-up",
    details:
      "Shipped ArthroSense AI live on Netlify, built Velai and TrustGrid (8th / 90+ at V-Vortex '26), and finished Runner-up at both DataSprint 24h (Wellify) and WebSphere.",
    highlights: ["ArthroSense AI Live", "2× Hackathon Runner-up", "V-Vortex '26 Top 10"],
    tag: "AI & Web",
  },
  {
    year: "2026",
    title: "Patent & Mobile",
    location: "Approved IP & Android Engineering",
    desc: "Approved Patent · Spendemic (Flutter) & Spotify Tap (Kotlin)",
    details:
      "Granted an Approved Patent for an assistive home system for hearing and speech impaired users, while shipping Spendemic (Flutter AI finance) and Spotify Tap (native Kotlin gesture overlay).",
    highlights: ["Approved Patent", "Spendemic (Flutter)", "Spotify Tap (Kotlin)"],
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
  letterboxd: "https://letterboxd.com/vishal_e_s/",
  strava: "https://www.strava.com/athletes/117506454",
};
