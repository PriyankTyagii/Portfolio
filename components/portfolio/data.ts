export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/PriyankTyagii", short: "gh" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/priyank-tyagi-3a3a10259/", short: "in" },
  { label: "Twitter / X", href: "https://x.com/PriyankTya22652", short: "𝕏" },
  { label: "Email", href: "mailto:priyanktyagi404@gmail.com", short: "@" },
]

export const PROFILE = {
  name: "Priyank Tyagi",
  role: "Full-Stack Engineer • Builder",
  greeting: "Hey, I'm",
  headline: "I turn ideas into production-grade AI products — end to end.",
  location: "Roorkee, India",
  pronouns: "he/him",
  avatar: "https://github.com/PriyankTyagii.png",
  bio: "From typed Next.js frontends to FastAPI services, LLM agents, RAG pipelines, and cloud deploys — I own the whole stack and ship things people actually use. If it involves an idea becoming a working product, I'm probably having fun.",
}

export const PROFILE_STATS = [
  { label: "15+ hackathon placements (6 wins)", color: "#c084fc" },
  { label: "2 patents", color: "#22d3ee" },
  { label: "5+ products live", color: "#34d399" },
]

/* Tinted chips — grouped by domain, color per tech */
export const TECH_GROUPS = [
  {
    label: "AI & Machine Learning",
    items: [
      { name: "LLM APIs (OpenAI, Groq)", color: "#38bdf8" },
      { name: "Prompting & LLM Evals", color: "#c084fc" },
      { name: "RAG", color: "#f472b6" },
      { name: "Embeddings & Vector Search (FAISS)", color: "#f472b6" },
      { name: "HuggingFace", color: "#facc15" },
      { name: "TensorFlow", color: "#fb923c" },
    ],
  },
  {
    label: "Languages",
    items: [
      { name: "Python", color: "#facc15" },
      { name: "TypeScript", color: "#60a5fa" },
      { name: "JavaScript", color: "#facc15" },
      { name: "Dart", color: "#38bdf8" },
      { name: "SQL", color: "#a1a1aa" },
      { name: "C++", color: "#60a5fa" },
    ],
  },
  {
    label: "Mobile & Frontend",
    items: [
      { name: "Flutter", color: "#38bdf8" },
      { name: "HealthKit", color: "#f87171" },
      { name: "React", color: "#22d3ee" },
      { name: "Next.js", color: "#f4f4f5" },
      { name: "Tailwind CSS", color: "#22d3ee" },
      { name: "React Query", color: "#f87171" },
    ],
  },
  {
    label: "Backend & Data",
    items: [
      { name: "Spring Boot", color: "#4ade80" },
      { name: "FastAPI", color: "#34d399" },
      { name: "Node.js", color: "#4ade80" },
      { name: "Hono", color: "#fb923c" },
      { name: "REST & WebSockets", color: "#a1a1aa" },
      { name: "PostgreSQL", color: "#60a5fa" },
      { name: "MongoDB", color: "#4ade80" },
      { name: "Redis", color: "#f87171" },
    ],
  },
  {
    label: "Growth & Cloud",
    items: [
      { name: "Firebase Analytics", color: "#facc15" },
      { name: "BigQuery", color: "#60a5fa" },
      { name: "ASO", color: "#c084fc" },
      { name: "Subscriptions", color: "#34d399" },
      { name: "Docker", color: "#38bdf8" },
      { name: "GitHub Actions", color: "#a1a1aa" },
      { name: "AWS", color: "#fb923c" },
      { name: "GCP", color: "#34d399" },
      { name: "Vercel", color: "#f4f4f5" },
    ],
  },
]

export const PROJECTS = [
  {
    index: "01",
    name: "Janam",
    slug: "janam",
    desc: "Hands-free, voice-first partograph for nurses in Indian labour rooms. The nurse speaks in any of 22 Indian languages; Janam extracts the readings, plots the WHO partograph, says it back, and raises spoken alerts plus a doctor push when a reading crosses a clinical threshold.",
    tags: ["React", "TypeScript", "Voice AI", "LLMs"],
    link: "https://priyanktyagii.github.io/janam/",
    github: "https://github.com/PriyankTyagii/janam",
    status: "Live",
    accent: "#c2185b",
    thumb: "/janam.webp" as string | null,
  },
  {
    index: "02",
    name: "AI Customer Support System",
    slug: "ai-customer-support-system",
    desc: "Turborepo monorepo (Hono API + React/Vite) with streamed LLM responses and full conversation history, routing inbound messages to specialised support, orders, and billing modules.",
    tags: ["Hono", "React", "PostgreSQL", "Prisma", "Turborepo"],
    link: "https://ai-powered-customer-support-system-sigma.vercel.app/",
    github: "https://github.com/PriyankTyagii/AI-powered-customer-support-system",
    status: "Live",
    accent: "#34d399",
    thumb: "/ai-customer-support-system.webp" as string | null,
  },
  {
    index: "03",
    name: "AI Assessment Creator",
    slug: "ai-assessment-creator",
    desc: "AI-powered exam paper generator for teachers — a form kicks off a background job that calls Groq, validates the structured output, and streams progress over WebSocket to a downloadable PDF.",
    tags: ["Next.js", "Express", "BullMQ", "Groq"],
    link: "https://ai-assessment-creator-tau.vercel.app/",
    github: "https://github.com/PriyankTyagii/AI-Assessment-Creator",
    status: "Live",
    accent: "#2dd4bf",
    thumb: "/ai-assessment-creator.webp" as string | null,
  },
  {
    index: "04",
    name: "Fashion Visual Search AI",
    slug: "fashion-visual-search",
    desc: "Visual similarity engine indexing 17K+ fashion items with ResNet50 embeddings in ChromaDB. 0.85 precision@10; doubled user engagement in testing.",
    tags: ["TensorFlow", "ResNet50", "ChromaDB", "Streamlit"],
    link: "https://fashion-visual-search-intelligent-styling-assistant-priyank.streamlit.app/",
    github: "https://github.com/PriyankTyagii/Fashion-Visual-Search-Intelligent-Styling-Assistant",
    status: "Live",
    accent: "#c084fc",
    thumb: "/fashion-search-visual-engine.webp" as string | null,
  },
  {
    index: "05",
    name: "Events Platform",
    slug: "events-platform",
    desc: "Full-stack event discovery: multi-source scraping on Vercel Cron every 6 hours, a Phi-3 powered assistant, Firestore persistence, and a Google OAuth admin panel.",
    tags: ["Next.js", "Firebase", "HuggingFace", "TypeScript"],
    link: "https://events-platform-ruddy.vercel.app/",
    github: "https://github.com/PriyankTyagii/Events-Platform",
    status: "Live",
    accent: "#facc15",
    thumb: "/events-platform.webp" as string | null,
  },
  {
    index: "06",
    name: "ComponentForge",
    slug: "componentforge",
    desc: "Plain English → production Angular components in under 5 seconds. Enforces design-system tokens through a 7-rule static linter and sanitises inputs to block injection attacks.",
    tags: ["Python", "Next.js", "Groq", "Vercel"],
    link: "https://component-forge-beige.vercel.app",
    github: "https://github.com/PriyankTyagii/ComponentForge",
    status: "Live",
    accent: "#22d3ee",
    thumb: "/componentforge.webp" as string | null,
  },
  {
    index: "07",
    name: "Spacioo",
    slug: "spacioo",
    desc: "Cross-platform disk cleaner that finds junk files, duplicates, and stale documents entirely on-device — OCR-powered categorization with zero cloud uploads.",
    tags: ["Electron", "Python", "OCR", "Privacy-first"],
    link: "https://spacioo.netlify.app/",
    github: "https://github.com/PriyankTyagii/Spacioo",
    status: "Live",
    accent: "#818cf8",
    thumb: "/spacioo.webp" as string | null,
  },
  {
    index: "08",
    name: "ZedBlock",
    slug: "zedblock",
    desc: "Blockchain node with hardware-accelerated AES-CBC + SHA-256 on a Zynq-7000 SoC — 2× the throughput of the software path. Proof I can go as low-level as the problem demands.",
    tags: ["C", "FPGA", "Cryptography"],
    github: "https://github.com/PriyankTyagii/ZedBlock",
    status: "Research",
    accent: "#f87171",
    thumb: "/blockchain-network.webp" as string | null,
  },
]

export const GITHUB_USERNAME = "PriyankTyagii"

export const EXPERIENCE = [
  {
    role: "Founding Engineer",
    company: "PeakRoutine",
    logo: "/logos/peak-routine.webp",
    location: "Remote",
    accent: "#38bdf8",
    period: "Mar 2026 — Present",
    points: [
      "Built a gamification layer end to end (Spring Boot + Flutter) to drive daily return visits: daily score engine, streaks, XP and levels, badges, and a 30-day consistency calendar. Kept streaks accurate by fixing a date-range bug that silently dropped days and adding tests on a real MongoDB.",
      "Delivered AI coaching with no model-generated numbers: an LLM coach that answers with charts of users' own data (the model picks the query, code fills every value). Also shipped chat-based meal logging.",
      "Turned raw sleep, activity, nutrition, and glucose data into daily plain-language insights with a cross-domain pattern engine on HealthKit background sync.",
      "Set up data-driven experimentation with an analytics layer (event catalog, user segments, feature flags, Firebase → BigQuery export), and shipped Apple subscriptions with a 14-day trial and free-tier quota.",
      "Generated ~21K views in 48h and ~48 requests to try the app through Reddit community launches; reduced onboarding friction by cutting questions the backend never used.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "AgroLogi Technologies",
    logo: "/logos/agrologi.png",
    location: "Remote",
    accent: "#34d399",
    period: "Sept 2025 — Feb 2026",
    points: [
      "Built a document-QA feature (FAISS retrieval + GPT-4) reaching 89% accuracy on a 200-question evaluation set.",
      "Shipped FastAPI services including a real-time ML inference endpoint, and cut API latency 40% in a multi-tenant Next.js app through profiling and Redis caching.",
      "Set up Docker + GitHub Actions CI/CD.",
    ],
  },
  {
    role: "Research Intern",
    company: "IIT Roorkee",
    logo: "/logos/iit-roorkee.svg",
    location: "On-site · Roorkee",
    accent: "#60a5fa",
    period: "Apr 2025 — Aug 2025",
    points: [
      "Replaced static validator selection in a blockchain consensus protocol with a gradient-boosted ML model, improving throughput by 30% on a 20-node testnet.",
    ],
  },
  {
    role: "AI & Cloud Intern",
    company: "Edunet Foundation · IBM SkillsBuild",
    logo: "/logos/edunet-foundation.png",
    location: "Remote",
    accent: "#c084fc",
    period: "July — Aug 2024",
    points: [
      "Built ML pipelines on IBM Cloud — 10K+ samples at 92% accuracy, −35% training time.",
      "Shipped a production LLM chatbot with prompt optimization & caching — −25% cloud costs.",
    ],
  },
]

export const EDUCATION = [
  {
    role: "B.Tech Information Technology",
    company: "College of Engineering Roorkee",
    logo: "/logos/coer.jpg",
    location: "Roorkee",
    accent: "#facc15",
    period: "May 2026",
    points: [
      "CGPA 7.8 / 10 — coursework in DSA, OS, DBMS, Computer Networks, Machine Learning.",
    ],
  },
]

export const WINS = [
  { icon: "target", accent: "#f87171", title: "15+ Hackathon Placements (6 Wins)", desc: "Winner – Hack The Future 2.0 (Tula's Institute, Sep 2025); 2nd – AlgoVerse (Microsoft · HackWithIndia–IGDTUW, Jul 2025); 2nd – INNOWAVE (IIT Roorkee, Mar 2025)." },
  { icon: "scroll", accent: "#c084fc", title: "2 Patents", desc: "Green Nest (AI-driven smart agriculture) and an AI-powered IoT smart dustbin." },
  { icon: "lightbulb", image: "/google-gemini.svg", accent: "#4285F4", title: "Google Gemini Campus Ambassador", desc: "Selected from 30,000+ applicants." },
  { icon: "trophy", accent: "#facc15", title: "400+ LeetCode Problems", desc: "Solved on LeetCode as ongoing data structures and algorithms practice." },
  { icon: "lightbulb", image: "/google-cloud.svg", accent: "#4285F4", title: "GCP Arcade Champion", desc: "Top performer in Google Cloud competitive skill challenges." },
  {
    icon: "lightbulb",
    image: "/matkacool.webp",
    accent: "#fb923c",
    title: "MatkaCool",
    desc: "Instructables contest winner — the 5,000-year-old evaporative cooler, rebooted.",
    href: "https://www.instructables.com/MatkaCool-the-5000-Year-Old-Air-Conditioner-Reboot",
  },
  {
    icon: "lightbulb",
    image: "/pocketpill.webp",
    accent: "#fb923c",
    title: "PocketPill",
    desc: "Instructables contest winner — a pocket-size smart pillbox that blinks to remind you.",
    href: "https://www.instructables.com/PocketPill-a-Pocket-Size-Smart-Pillbox-That-Blinks",
  },
]

export const CERTIFICATIONS = [
  { name: "Artificial Intelligence Fundamentals", issuer: "IBM", year: "2024" },
  { name: "Enterprise-grade AI", issuer: "IBM", year: "2024" },
  { name: "CCNAv7: Introduction to Networks", issuer: "Cisco", year: "2023" },
  { name: "Linux Essentials", issuer: "Cisco", year: "2023" },
  { name: "Python Essentials 1", issuer: "Cisco", year: "2024" },
  { name: "Geoprocessing using Python", issuer: "ISRO", year: "2023" },
  { name: "Postman API Student Expert", issuer: "Postman", year: "2024" },
  { name: "Intro to NLP", issuer: "Infosys Springboard", year: "2024" },
  { name: "Computer Vision 101", issuer: "Infosys Springboard", year: "2024" },
  { name: "Data Science with Python", issuer: "LetsUpgrade", year: "2024" },
  { name: "Data Viz & Warehousing Master Course", issuer: "Udemy", year: "2024" },
]

export const LINKEDIN_CERTS_URL =
  "https://www.linkedin.com/in/priyank-tyagi-3a3a10259/details/certifications/"

export const EMAIL = "priyanktyagi404@gmail.com"
export const SITE = "priyanktyagi.vercel.app"
export const FORMSPREE = "https://formspree.io/f/mjkpjnqp"
