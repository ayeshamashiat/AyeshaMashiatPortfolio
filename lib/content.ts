/** Everything here comes from the GitHub profile README / repos of @ayeshamashiat. */

export const LINKS = {
  github: "https://github.com/ayeshamashiat",
  linkedin: "https://www.linkedin.com/in/ayesha-mashiat-89915429a/",
  devto: "https://dev.to/ayeshamashiat",
  facebook: "https://www.facebook.com/ayesha.mashiat",
  instagram: "https://instagram.com/_.ayshiat._",
};

export interface Project {
  id: string;
  title: string;
  tagline: string;
  itch: string;
  trick: string;
  receipt: { value: string; label: string };
  stack: string[];
  repo: string;
  live?: string;
}

/** Each project is told as a mini case file: the itch, the trick, the receipt. */
export const PROJECTS: Project[] = [
  {
    id: "01",
    title: "Bouncer",
    tagline: "A doorman for AI agents",
    itch: "Agents install third-party skills on trust. Blocklists only know yesterday's villains.",
    trick: "Treat accounts, domains, IPs and payloads as a graph. The closer a skill sits to known malware, the harder the door.",
    receipt: { value: "92%", label: "of hidden malware caught, where a plain blocklist caught none" },
    stack: ["FastAPI", "FalkorDB", "React", "MCP"],
    repo: "https://github.com/ayeshamashiat/Bouncer",
  },
  {
    id: "02",
    title: "Touch Grass, Babu",
    tagline: "Guilt-tripping as a service",
    itch: "Doomscrolling doesn't stop when an app politely asks.",
    trick: "A small fine-tuned model lives on the phone and plays a disappointed mother. The app locks until a photo proves you saw sky and grass.",
    receipt: { value: "0", label: "internet permissions: the whole thing runs offline" },
    stack: ["Python", "Qwen3.5-4B", "LoRA", "GGUF", "llama.cpp", "Android NDK/JNI", "ML Kit"],
    repo: "https://github.com/ayeshamashiat/Touch-Grass-Babu",
    live: "https://touch-grass-babu.onrender.com",
  },
  {
    id: "03",
    title: "PetniHunter",
    tagline: "A lie detector for a Bangla LLM",
    itch: "Ask a small model about a book that never existed and it will happily invent a plot.",
    trick: "Break the question into an entity and a property, verify against Wikidata and Bangla Wikipedia, and refuse or redirect when the facts don't line up.",
    receipt: { value: "91.9", label: "F-score, with almost no false accepts" },
    stack: ["Python", "Qwen3.5-4B", "Wikidata"],
    repo: "https://github.com/ayeshamashiat/PetniHunter",
  },
  {
    id: "04",
    title: "AgriSense",
    tagline: "An agronomist in a farmer's pocket",
    itch: "Smallholder farmers in Bangladesh make big calls on weather, water and pests with little data.",
    trick: "An agent that leans on tools for every number and uses the LLM only to explain. It speaks Bengali, listens by voice, and admits its uncertainty.",
    receipt: { value: "6", label: "tools wired in: weather, finance, irrigation, pests, market, disease" },
    stack: ["FastAPI", "ChromaDB", "RAG", "React", "Web Speech API"],
    repo: "https://github.com/ayeshamashiat/CommittedToConflict_AgriSense",
  },
];

export interface Interest {
  id: string;
  title: { en: string; bn: string };
  question: { en: string; bn: string };
  body: { en: string; bn: string };
  /** Optional breakdown of the field, shown under the intro. */
  areas?: { name: { en: string; bn: string }; text: { en: string; bn: string } }[];
  /** Optional short summary of her own work, shown above the project links. */
  work?: { en: string; bn: string };
  /** Projects from PROJECTS where this question first showed up. */
  evidence: { project: string; note: { en: string; bn: string } }[];
}

/** Research interests: the questions her projects keep circling back to. */
export const INTERESTS: Interest[] = [
  {
    id: "agent-security",
    title: { en: "AI security", bn: "এআই নিরাপত্তা" },
    question: { en: "How do we keep AI systems, and the people using them, safe?", bn: "এআই সিস্টেম আর এর ব্যবহারকারীদের নিরাপদ রাখব কীভাবে?" },
    body: {
      en: "AI is now wired into email, codebases, payments and phones, so it is both a new tool for defenders and a new thing to defend. The field touches three areas I care about:",
      bn: "এআই এখন ইমেইল, কোডবেস, পেমেন্ট আর ফোনের সাথে জুড়ে গেছে, তাই এটা একদিকে রক্ষকদের নতুন হাতিয়ার, অন্যদিকে রক্ষা করার নতুন জিনিস। এই ক্ষেত্রের তিনটা দিক আমাকে টানে:",
    },
    areas: [
      {
        name: { en: "Cybersecurity", bn: "সাইবার নিরাপত্তা" },
        text: {
          en: "Models and agents open new attack surfaces: prompt injection, poisoned plugins and tools, and agents tricked into acting against their own users.",
          bn: "মডেল আর এজেন্ট নতুন আক্রমণের পথ খুলে দেয়: প্রম্পট ইনজেকশন, বিষাক্ত প্লাগইন ও টুল, আর এমন এজেন্ট যাকে ধোঁকা দিয়ে নিজের ব্যবহারকারীর বিরুদ্ধেই কাজ করানো যায়।",
        },
      },
      {
        name: { en: "Data safety", bn: "ডেটার সুরক্ষা" },
        text: {
          en: "What a model was trained on, what it can leak back out, and what it is allowed to read or change once it is connected to real systems.",
          bn: "মডেল কী দিয়ে প্রশিক্ষিত, কী তথ্য সে ফাঁস করে দিতে পারে, আর আসল সিস্টেমে যুক্ত হওয়ার পর সে কী পড়তে বা বদলাতে পারবে।",
        },
      },
      {
        name: { en: "User privacy", bn: "ব্যবহারকারীর গোপনীয়তা" },
        text: {
          en: "People tell AI tools far more than they would type into a search box. Who sees that, where it is stored, and whether it needs to leave the device at all.",
          bn: "মানুষ এআই টুলকে সার্চ বক্সের চেয়ে অনেক বেশি কথা বলে। সেটা কে দেখে, কোথায় জমা থাকে, আর আদৌ ডিভাইসের বাইরে যাওয়ার দরকার আছে কি না।",
        },
      },
    ],
    work: {
      en: "So far I've worked on the defensive side of agents. Bouncer screens third-party skills before an agent installs them: it maps accounts, domains, IPs and payloads as a graph, so a skill sitting close to known malware gets flagged even when no blocklist has seen it yet. Touch Grass Babu is the privacy side in miniature: its model runs entirely on the phone, with no internet permission at all.",
      bn: "এখন পর্যন্ত আমি কাজ করেছি এজেন্টের রক্ষণের দিকে। বাউন্সার কোনো এজেন্ট থার্ড-পার্টি স্কিল ইনস্টল করার আগেই সেটা যাচাই করে: অ্যাকাউন্ট, ডোমেইন, আইপি আর পেলোডকে একটা গ্রাফে সাজায়, ফলে জানা ম্যালওয়্যারের কাছাকাছি থাকা স্কিল ধরা পড়ে, কোনো ব্লকলিস্টে না থাকলেও। টাচ গ্রাস, বাবু ছোট পরিসরে গোপনীয়তার দিকটা দেখায়: এর মডেল পুরোটাই ফোনে চলে, ইন্টারনেটের কোনো অনুমতিই লাগে না।",
    },
    evidence: [
      { project: "Bouncer", note: { en: "caught 92% of hidden malware a blocklist missed", bn: "ব্লকলিস্ট যা ধরতে পারেনি এমন ৯২% লুকানো ম্যালওয়্যার ধরেছে" } },
      { project: "Touch Grass, Babu", note: { en: "an on-device model, nothing leaves the phone", bn: "ডিভাইসেই চলা মডেল, ফোনের বাইরে কিছু যায় না" } },
    ],
  },
  {
    id: "bangla-nlp",
    title: { en: "Bangla NLP", bn: "বাংলা এনএলপি" },
    question: { en: "What happens to Bangla in an AI built for English?", bn: "ইংরেজির জন্য বানানো এআই-তে বাংলার জায়গা কোথায়?" },
    body: {
      en: "AI research is overwhelmingly done in English: trained on English text, tested on English benchmarks, written up in English papers. Bangla is one of the most spoken languages in the world, yet it gets a sliver of that attention, along with thin data, few benchmarks and models that fill the gaps by making things up. Low-resource languages like Bangla deserve their own space in AI, lest they get lost in a sea of hallucinations and misconstrued information.",
      bn: "এআই গবেষণার সিংহভাগই হয় ইংরেজিতে: ইংরেজি লেখায় প্রশিক্ষণ, ইংরেজি বেঞ্চমার্কে পরীক্ষা, ইংরেজি পেপারে প্রকাশ। বাংলা পৃথিবীর সবচেয়ে বেশি বলা ভাষাগুলোর একটি, অথচ এর ভাগে জোটে সামান্য মনোযোগ, অল্প ডেটা, হাতেগোনা বেঞ্চমার্ক, আর এমন মডেল যা ফাঁকগুলো ভরে বানিয়ে বানিয়ে। বাংলার মতো কম-রিসোর্সের ভাষাগুলো এআই-তে নিজেদের জায়গা পাওয়ার দাবি রাখে, নইলে হ্যালুসিনেশন আর ভুল তথ্যের সাগরে এরা হারিয়ে যাবে।",
    },
    work: {
      en: "I started by testing how badly it goes. For PetniHunter I invented 929 fake Bangla books, films and writers, and a 4B model believed 96% of them. PetniHunter catches this by checking each claim against Wikidata and Bangla Wikipedia, and refuses when the facts don't line up. AgriSense takes the same caution to farmers: it speaks Bengali by voice and leans on tools for every number, so the model only explains.",
      bn: "শুরু করেছিলাম অবস্থাটা কতটা খারাপ তা মেপে। পেত্নীহান্টারের জন্য আমি ৯২৯টা কাল্পনিক বাংলা বই, সিনেমা আর লেখক বানিয়েছিলাম, আর একটা ৪বি মডেল তার ৯৬%-ই বিশ্বাস করে বসেছিল। পেত্নীহান্টার প্রতিটা দাবি উইকিডেটা আর বাংলা উইকিপিডিয়ার সাথে মিলিয়ে দেখে, তথ্য না মিললে উত্তর দিতে অস্বীকার করে। এগ্রিসেন্স একই সতর্কতা নিয়ে যায় কৃষকের কাছে: কণ্ঠে বাংলায় কথা বলে, আর প্রতিটা সংখ্যার জন্য টুলের ওপর ভরসা করে, মডেল শুধু বুঝিয়ে বলে।",
    },
    evidence: [
      { project: "PetniHunter", note: { en: "91.9 F-score at catching made-up Bangla facts", bn: "বানানো বাংলা তথ্য ধরায় ৯১.৯ এফ-স্কোর" } },
      { project: "AgriSense", note: { en: "a Bengali voice agent for smallholder farmers", bn: "ক্ষুদ্র কৃষকদের জন্য বাংলায় কথা বলা এজেন্ট" } },
    ],
  },
];

export const OLDER_WORK = [
  { name: "CareerPilot", note: "RAG career coach", href: "https://github.com/ayeshamashiat/CareerPilor_CodeSprint" },
  { name: "Jobscape", note: "recruitment backend", href: "https://github.com/ayeshamashiat/Jobscape_Backend" },
  { name: "PAMS", note: "thesis workflow, RBAC", href: "https://github.com/ayeshamashiat/PAMS_Backend" },
  { name: "Portfolio Auditor", note: "audits GitHub profiles", href: "https://ai-powered-portfolio-auditor.vercel.app" },
  { name: "CalorieAdventure", note: "a JavaFX cat game", href: "https://github.com/ayeshamashiat/CalorieAdventureGame" },
];

export interface Role {
  org: string;
  role: string;
  kind: "internship" | "education";
  when: string;
  where: string;
  bullets: string[];
}

// Sourced from the CV in /public.
export const EXPERIENCE: Role[] = [
  {
    org: "RedDot Digital Limited",
    role: "Software Engineering Intern",
    kind: "internship",
    when: "Sep 2026 – Present",
    where: "Dhaka",
    bullets: [
      "Contributing to the Smart eCRM project for Smart Cambodia in the AI and Automation Team, developing and shipping features for a Change Request (CR).",
      "Performed QA for Lenden, a leading mobile financial service (MFS) in Bangladesh, writing test cases to validate its functionality and catch defects.",
    ],
  },
  {
    org: "Islamic University of Technology",
    role: "B.Sc. in Software Engineering",
    kind: "education",
    when: "Expected 2027",
    where: "Gazipur",
    bullets: [],
  },
];

export const TOOLBOX = [
  { name: "Languages", items: ["Python", "JavaScript", "TypeScript", "SQL", "Java", "C++"] },
  { name: "Backend", items: ["FastAPI", "Node.js", "Express", "SQLAlchemy"] },
  { name: "Data", items: ["PostgreSQL", "MongoDB", "MySQL", "ChromaDB", "FalkorDB"] },
  { name: "ML & AI", items: ["NumPy", "scikit-learn", "spaCy", "Sentence Transformers", "llama.cpp", "LoRA", "Gemma", "Qwen"] },
  { name: "Ship it", items: ["Docker", "AWS", "Nginx", "Git"] },
  { name: "Frontend", items: ["React", "Next.js", "Tailwind"] },
];

export const PODIUM = [
  { place: "Top 100", event: "Solvio AI Hackathon", year: "2025", note: "Team #336", cert: "/resources/Achievement/SOLVIO_Top100_Certificate_Team_336.png" },
  { place: "Finalist", event: "CodeSprint Inter-University Hackathon", year: "2026", note: "top 14 of 50 finalists" },
  { place: "Finalist", event: "SUST CSE Carnival Codex Community Hackathon", year: "2026", note: "top 50 of 450+ submissions" },
  { place: "Finalist", event: "IUT 12th ICT Fest", year: "2026", note: "top 20 of 700+ submissions" },
];

// Set to a public address to enable the "send by email" option on the contact card.
export const CONTACT_EMAIL = "ayesha.mashiat019@gmail.com";
// Research enquiries (assistantships, collaborations, grad school) go here instead.
export const RESEARCH_EMAIL = "ayeshamashiat@iut-dhaka.edu";

export const STARTERS = [
  "How would you stop a malicious AI skill from ever being installed?",
  "What would you fine-tune a 4B model to do?",
  "Convince me tea beats coffee.",
  "What are you building that's slightly out of your depth?",
  "Which niche fact are you annoyingly proud of knowing?",
  "Teach me one thing about databases I'll still remember next week.",
];

export type JourneyKind = "study" | "hackathon" | "work";

export interface JourneyStop {
  id: string;
  kind: JourneyKind;
  when: string;
  title: string;
  detail: string;
  cert?: string;
  current?: boolean;
}

/** Education, hackathons and work on one line, oldest first. From the CV in /public. */
export const JOURNEY: JourneyStop[] = [
  { id: "ssc", kind: "study", when: "2020", title: "South Point School", detail: "Secondary School Certificate (SSC), Dhaka." },
  { id: "hsc", kind: "study", when: "2022", title: "South Point College", detail: "Higher Secondary Certificate (HSC), Dhaka." },
  { id: "iut", kind: "study", when: "2023 – 2027 (expected)", title: "Islamic University of Technology", detail: "B.Sc. in Software Engineering." },
  { id: "solvio", kind: "hackathon", when: "2025", title: "Solvio AI Hackathon", detail: "Top 100 teams, Phase 2 qualifier.", cert: "/resources/Achievement/SOLVIO_Top100_Certificate_Team_336.png" },
  { id: "ictfest", kind: "hackathon", when: "2026", title: "IUT 12th ICT Fest", detail: "Finalist: top 20 of 700+ teams." },
  { id: "codesprint", kind: "hackathon", when: "2026", title: "CodeSprint Inter-University Hackathon", detail: "Finalist: top 14 of 50 teams." },
  { id: "sust", kind: "hackathon", when: "2026", title: "SUST CSE Carnival Codex Community Hackathon", detail: "Finalist: top 50 of 450+ teams." },
  {
    id: "reddot",
    kind: "work",
    when: "Sep 2026 – Present",
    title: "RedDot Digital Limited",
    detail: "Software Engineering Intern in the AI and Automation Team: shipping features for a Change Request on Smart eCRM for Smart Cambodia, and working in QA for Lenden, a leading mobile financial service (MFS) in Bangladesh.",
    current: true,
  },
];
