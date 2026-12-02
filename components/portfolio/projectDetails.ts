/* Long-form write-ups for each project page (/projects/[slug]).
   Every fact here comes from the project's own README on GitHub. */

export type ProjectDetail = {
  slug: string
  /** Name of the matching entry in PROJECTS (data.ts). */
  name: string
  /** One line used as the page subtitle and meta description lead. */
  tagline: string
  /** Search-friendly page title (without the "| Priyank Tyagi" suffix). */
  seoTitle: string
  problem: string
  how: string[]
  highlights: { title: string; body: string }[]
  stack: { layer: string; tech: string }[]
}

export const PROJECT_DETAILS: ProjectDetail[] = [
  {
    slug: "janam",
    name: "Janam",
    seoTitle: "Janam: Voice-First Partograph for Indian Labour Rooms",
    tagline: "The labour chart that listens. A hands-free, voice-first partograph for nurses in Indian labour rooms.",
    problem:
      "In primary health centres, community health centres and district hospitals, one staff nurse often watches two or three women in labour at once. The WHO partograph catches a slow, dangerous labour hours early, but on paper it is filled in late or not at all: the nurse is wearing gloves, moving between beds, and writing comes last. A Madhya Pradesh study found a partograph in only 6% of 1,466 labour records.",
    how: [
      "The nurse says “Janam” (or presses the big mic) and gives a reading in any of 22 Indian languages, mixed with English.",
      "Speech is transcribed by Sarvam saaras:v3 in code-mix mode, with the browser’s speech recognition as a fallback.",
      "Number words become digits before extraction: “chhe”, “aaru”, “six” and “छह” all become 6; “ek sau chalis” becomes 140.",
      "An LLM (Groq or xAI) returns strict JSON for bed, dilation, foetal heart rate, contractions, pulse, BP, temperature and liquor. With no key, an on-device rule parser does the same job.",
      "Implausible values are asked back (“Bed 3, did you say 14 or 140?”), then the WHO partograph is plotted and confirmed aloud.",
      "Clinical rules, written as plain code rather than AI, turn the bed red, speak the alert, push it to the on-call doctor’s phone and prepare a WhatsApp referral.",
    ],
    highlights: [
      {
        title: "Alarms are plain code, not AI",
        body: "Alert and action lines, FHR outside 110–160, more than 5 contractions in 10 minutes, BP of 140/90 or more and fever are all deterministic rules. Nothing is saved silently, and low-confidence fields are shown in amber.",
      },
      {
        title: "22 Indian languages",
        body: "Janam understands and replies in English and all 22 scheduled languages of India, using native voices where available and native script on screen.",
      },
      {
        title: "Alerts nobody can miss",
        body: "Every alert stays open until someone says “dekh liya”. Unanswered red alerts repeat every 5 minutes and re-notify the doctor after 10, through free, self-hostable ntfy push.",
      },
      {
        title: "Built for a real ward",
        body: "Asks for overdue checks on the WHO schedule, feeds every phone on a ward into one live station board, renders 200 beds in under 200 ms, and produces an auditable shift report.",
      },
      {
        title: "Works without API keys",
        body: "Every external service has a fallback: browser speech recognition, the phone’s own text-to-speech and an on-device parser, so the demo runs with no account or key.",
      },
    ],
    stack: [
      { layer: "App", tech: "Vite, React 19, TypeScript, Tailwind CSS v4, Recharts" },
      { layer: "Voice", tech: "Sarvam saaras:v3 (speech-to-text), Bulbul v3 (text-to-speech), Web Speech API" },
      { layer: "AI", tech: "Groq openai/gpt-oss-120b or xAI Grok with strict JSON schema output" },
      { layer: "Accounts & alerts", tech: "Firebase Authentication, ntfy push notifications" },
      { layer: "Tests", tech: "Vitest, Playwright" },
    ],
  },
  {
    slug: "ai-customer-support-system",
    name: "AI Customer Support System",
    seoTitle: "AI Customer Support System: Multi-Agent LLM Support Platform",
    tagline: "A full-stack, multi-agent customer support platform where AI agents answer and act on real orders, invoices and refunds.",
    problem:
      "Most AI support demos answer questions about fake data. This one is built around real engineering concerns: authentication and per-user data isolation, multi-agent routing, database-backed tools that can take actions, and a guard that stops the model from inventing order or invoice numbers.",
    how: [
      "Users sign in with Google; the backend verifies the Firebase ID token and derives the user server-side, so a client can never read another user’s data.",
      "An in-app store creates real orders and paid invoices, with fulfilment and a full refund lifecycle.",
      "Each message is routed in three layers: reference-number patterns, word-boundary keywords, then an LLM fallback for ambiguous cases.",
      "The matched support, order or billing agent queries or changes the database through its tool layer.",
      "The LLM rewrites the database-backed draft into a friendly reply, which is checked for reference accuracy and streamed to the UI.",
    ],
    highlights: [
      {
        title: "Reference-accuracy guard",
        body: "Any order, invoice or tracking number the LLM produces that is not in the draft or the user’s message is rejected, and the factual draft is used instead. Hallucinated references structurally cannot reach the user.",
      },
      {
        title: "Action-capable agents",
        body: "The billing agent can file refunds against an order’s paid invoice, with guard rails for unknown orders, missing invoices and double-filing.",
      },
      {
        title: "Streaming chat with memory",
        body: "Replies stream in real time, threads persist in PostgreSQL with LLM-generated titles, and the last 8 turns are passed to the model so follow-ups keep context.",
      },
    ],
    stack: [
      { layer: "Frontend", tech: "React, Vite, TypeScript" },
      { layer: "Backend", tech: "Hono, TypeScript, Zod" },
      { layer: "Data", tech: "PostgreSQL, Prisma 6" },
      { layer: "AI", tech: "Vercel AI SDK with Groq or xAI Grok" },
      { layer: "Auth & tooling", tech: "Firebase Authentication (Google), Turborepo" },
    ],
  },
  {
    slug: "ai-assessment-creator",
    name: "AI Assessment Creator",
    seoTitle: "AI Assessment Creator: AI Exam Paper Generator for Teachers",
    tagline: "An AI exam paper generator for teachers, with background generation, live progress and PDF export.",
    problem:
      "Writing a balanced exam paper by hand takes teachers hours. A teacher fills in a form (subject, class, question types, marks, difficulty) and gets a structured, exam-ready paper back.",
    how: [
      "The form creates an assignment and queues a background job, so the HTTP request returns immediately.",
      "A BullMQ worker calls the Groq API with JSON output enforced; generation can take 5–15 seconds.",
      "Every AI response is validated against a strict Zod schema before it is stored, so malformed output fails loudly instead of silently.",
      "Progress is pushed over WebSocket rooms scoped to each assignment, so many teachers can use the app at once.",
      "The finished paper is cached in Redis for an hour and can be downloaded as a formatted PDF.",
    ],
    highlights: [
      {
        title: "Queue, not inline calls",
        body: "Slow AI generation runs in a worker process instead of the request cycle, avoiding timeouts on slow connections.",
      },
      {
        title: "Validated AI output",
        body: "LLM output is never trusted to match a schema; Zod checks every response before it reaches the database.",
      },
      {
        title: "Context from files",
        body: "Teachers can upload PDF or text files as context; the text is extracted server-side.",
      },
    ],
    stack: [
      { layer: "Frontend", tech: "Next.js 14, TypeScript, Tailwind CSS, Zustand" },
      { layer: "Backend", tech: "Node.js, Express, TypeScript, WebSocket" },
      { layer: "Data & queue", tech: "MongoDB, BullMQ, Redis" },
      { layer: "AI", tech: "Groq API with Zod validation" },
      { layer: "Export", tech: "@react-pdf/renderer" },
    ],
  },
  {
    slug: "fashion-visual-search",
    name: "Fashion Visual Search AI",
    seoTitle: "Fashion Visual Search AI: Image-Based Fashion Search and Styling",
    tagline: "Upload a clothing photo and find visually similar products, outfit suggestions and trending picks.",
    problem:
      "Fashion is visual. Shoppers care about colour, cut, texture and fit, which text search describes badly, so irrelevant results push many of them to abandon the search.",
    how: [
      "The user uploads any clothing photo, from their wardrobe, the web or a screenshot.",
      "A pretrained ResNet50 model turns the image into a deep feature vector.",
      "Cosine similarity over the catalogue finds exact and visually similar products, combined with metadata such as brand, category, price and style.",
      "Outfit suggestions use style attributes, trend picks use launch date and discount, and a per-session style profile personalises results.",
    ],
    highlights: [
      {
        title: "Visual similarity engine",
        body: "Deep image embeddings from ResNet50 (ImageNet weights) match products by look rather than keywords.",
      },
      {
        title: "Multi-modal matching",
        body: "Image features are combined with product metadata, so results respect brand, category and price as well as appearance.",
      },
      {
        title: "Personalised suggestions",
        body: "An average of the session’s feature embeddings builds a style profile that shapes later recommendations.",
      },
    ],
    stack: [
      { layer: "Interface", tech: "Streamlit" },
      { layer: "Model", tech: "TensorFlow, ResNet50" },
      { layer: "Data & similarity", tech: "Pandas, NumPy, scikit-learn" },
      { layer: "Hosting", tech: "Streamlit Cloud, Git LFS" },
    ],
  },
  {
    slug: "events-platform",
    name: "Events Platform",
    seoTitle: "Events Platform: AI Event Discovery with Automated Scraping",
    tagline: "A full-stack event discovery platform that aggregates events, keeps them fresh automatically and recommends them through an AI chat.",
    problem:
      "Event listings are scattered across many sites and go stale quickly. The platform centralises discovery and keeps the data current without manual work.",
    how: [
      "A scraping pipeline aggregates and normalises events from several sources.",
      "Vercel Cron re-runs it every 6 hours and tracks new, updated and inactive events.",
      "Visitors browse and filter by city, keywords, date range and status.",
      "An AI assistant built on Phi-3 through the Hugging Face Inference API recommends events in conversation, based on stated interests.",
      "Admins manage events from a dashboard protected by Google OAuth.",
    ],
    highlights: [
      {
        title: "Self-updating data",
        body: "Scheduled scraping with lifecycle tracking keeps listings fresh with no manual updates.",
      },
      {
        title: "Conversational discovery",
        body: "An open-source LLM turns event search into a chat with preference-aware recommendations.",
      },
      {
        title: "Secure admin",
        body: "Google OAuth guards full event management in the admin dashboard.",
      },
    ],
    stack: [
      { layer: "Frontend", tech: "Next.js 16, TypeScript, Tailwind CSS" },
      { layer: "Backend", tech: "Next.js API routes, Firebase Firestore" },
      { layer: "AI", tech: "Phi-3 via Hugging Face Inference API" },
      { layer: "Automation", tech: "Vercel Cron" },
    ],
  },
  {
    slug: "componentforge",
    name: "ComponentForge",
    seoTitle: "ComponentForge: AI Angular Component Generator",
    tagline: "Describe a component in plain English and get production-ready Angular code in under 5 seconds.",
    problem:
      "AI-generated UI code tends to ignore the design system and break in small ways. ComponentForge generates Angular components and then checks and fixes them automatically.",
    how: [
      "Groq with Llama 3.3 70B generates TypeScript, HTML and SCSS from a plain-English description.",
      "A linter agent checks colour compliance against the design-system tokens, bracket balance, HTML tags and the @Component decorator.",
      "If validation fails, the error log is sent back to the model for up to 3 self-correction rounds.",
      "Follow-up prompts refine the same component in place, and any component can be exported as a React TSX file.",
    ],
    highlights: [
      {
        title: "Design system enforcement",
        body: "Only approved colours, fonts and border-radius values from design_system.json are allowed, for both generation and validation.",
      },
      {
        title: "Self-correcting agent loop",
        body: "Static analysis feeds failures back to the model until the component passes or the retry limit is reached.",
      },
      {
        title: "Prompt-injection prevention",
        body: "Input sanitisation strips jailbreak patterns before anything reaches the model.",
      },
    ],
    stack: [
      { layer: "Generator", tech: "Python, Groq, Llama 3.3 70B" },
      { layer: "Preview app", tech: "Next.js, TypeScript on Vercel" },
      { layer: "Output", tech: "Angular (TypeScript, HTML, SCSS), React TSX export" },
    ],
  },
  {
    slug: "spacioo",
    name: "Spacioo",
    seoTitle: "Spacioo: Private AI File Declutter and Cache Cleaner for Mac and Windows",
    tagline: "A desktop app that finds low-value files, duplicates and old documents on your machine, and never uploads them.",
    problem:
      "Downloads, Desktop and Pictures fill up with screenshots, installers, duplicates and old documents, and cleaning them by hand is slow. Cloud tools that help mean uploading private files.",
    how: [
      "Spacioo scans folders like Downloads, Desktop and Pictures, plus system caches.",
      "A local Python engine classifies each file (receipts, memes, legal documents, installers and more) using heuristics, Tesseract OCR and PDF text extraction.",
      "Each flagged file comes with a plain reason, such as “duplicate” or “6+ months old”.",
      "You review with the keyboard and confirm in a grid; files go to the Trash or Recycle Bin, never straight to deletion.",
    ],
    highlights: [
      {
        title: "100% on-device",
        body: "All analysis runs locally, so files never leave the computer.",
      },
      {
        title: "Duplicate detection",
        body: "Perceptual image hashing and file metadata find exact and near-identical duplicates.",
      },
      {
        title: "Deep cache cleaning",
        body: "Clears Xcode DerivedData, iOS simulators and browser caches on macOS, and Temp, Update Cache and Prefetch on Windows.",
      },
    ],
    stack: [
      { layer: "Desktop app", tech: "Electron, HTML, CSS, JavaScript" },
      { layer: "Engine", tech: "Python 3, Tesseract OCR, Pillow, pdfplumber, imagehash" },
      { layer: "Integration", tech: "Node.js IPC, sudo-prompt" },
    ],
  },
  {
    slug: "zedblock",
    name: "ZedBlock",
    seoTitle: "ZedBlock: Blockchain on a Zynq-7000 SoC with AES-CBC and SHA-256",
    tagline: "A hardware-software co-design that runs a tamper-evident blockchain on a Xilinx ZedBoard.",
    problem:
      "Sensor data stored on embedded devices can be altered without anyone noticing. ZedBlock shows how a small blockchain on the device itself makes tampering detectable.",
    how: [
      "A temperature reading is entered through a UART command-line interface.",
      "The value is encrypted with AES in CBC mode.",
      "A SHA-256 hash of the previous block’s hash plus the encrypted data seals the new block.",
      "Blocks are written to the SD card as .dat files on FAT32.",
      "Validation recomputes every hash; a mismatch shows exactly where the chain was broken.",
    ],
    highlights: [
      {
        title: "Runs on real hardware",
        body: "Implemented on the Xilinx ZedBoard (Zynq-7000 SoC) with real-time execution.",
      },
      {
        title: "Tamper detection",
        body: "Chained SHA-256 hashes make any edit to a stored block visible during validation.",
      },
      {
        title: "Encrypted storage",
        body: "AES-CBC keeps the stored readings confidential on the SD card.",
      },
    ],
    stack: [
      { layer: "Hardware", tech: "Xilinx ZedBoard, Zynq-7000 SoC" },
      { layer: "Firmware", tech: "C" },
      { layer: "Cryptography", tech: "AES-CBC, SHA-256" },
      { layer: "Storage & I/O", tech: "SD card (FAT32), UART" },
    ],
  },
]

export function getProjectDetail(slug: string) {
  return PROJECT_DETAILS.find((d) => d.slug === slug)
}
