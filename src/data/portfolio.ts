import wanderlandImg from "@/assets/projects/wanderland-ai.png";
import zenImg from "@/assets/projects/zen-assistant.png";
import techBlogImg from "@/assets/projects/techblog.png";
import newsDigestImg from "@/assets/projects/newsdigest.png";
import aiWritingImg from "@/assets/projects/ai-writing-assistant.png";
import leafWiseImg from "@/assets/leaf-wise.png";

export interface FlagshipVideoProject {
  id: string;
  title: string;
  year: string;
  discipline: string;
  description: string;
  highlights: string[];
  stack: string[];
  videoSrc: string;
  posterSrc: string;
  durationHint: string;
  github?: string;
  liveDemo?: string;
}

export interface ArchiveProject {
  id: string;
  title: string;
  category: "ai" | "data" | "web";
  discipline: string;
  description: string;
  stack: string[];
  image?: string;
  github: string;
  liveDemo?: string;
  docker?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  domain: string;
  bullets: string[];
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  detail: string;
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  domain: string;
  items: string[];
}

export const PROFILE = {
  name: "Muhammad Zain",
  role: "AI, Data Analytics (PL-300) & SAP S/4HANA Engineer",
  location: "Rawalpindi, Pakistan",
  email: "zaynqureshi4200@gmail.com",
  phone: "+92-334-5160523",
  phoneHref: "tel:+923345160523",
  github: "https://github.com/Zayn-Qureshi",
  linkedin: "https://www.linkedin.com/in/muhammad-zain-b0952a238",
  cvUrl: "/Muhammad_Zain_CV.pdf",
  summary:
    "AI and data engineer with hands-on experience across Power BI analytics, MCP developer tooling, project management, and SAP S/4HANA ABAP development.",
};

export const PROOF_STRIP = [
  {
    title: "Microsoft PL-300",
    detail: "Certified Power BI Data Analyst Associate & semantic modeling specialist.",
  },
  {
    title: "SAP S/4HANA at TMC",
    detail: "ABAP print programs, Adobe Forms, OData services & SAP Fiori applications.",
  },
  {
    title: "AI & MCP Systems",
    detail: "Model Context Protocol desktop automation and hybrid RAG architectures.",
  },
];

export const FLAGSHIP_PROJECTS: FlagshipVideoProject[] = [
  {
    id: "powerbi-bridge",
    title: "PowerBI-Bridge",
    year: "2026",
    discipline: "MCP Server · Power BI Desktop Automation",
    description:
      "Model Context Protocol server enabling Claude and Antigravity to inspect and author Power BI Desktop semantic models, DAX measures, and .pbip/PBIR report definitions with sub-second live reload.",
    highlights: [
      "Live TOM/ADOMD model editing for measures, relationships & Power Query",
      "Schema-validated .pbip/PBIR visual & theme updates with automatic backups",
      "Shipped as a Windows desktop app with versioned GitHub releases",
    ],
    stack: ["Python", "MCP", "Power BI", "TOM / ADOMD"],
    videoSrc: "/demos/powerbi-bridge-demo.mp4",
    posterSrc: "/demos/powerbi-poster.jpg",
    durationHint: "0:39",
    github: "https://github.com/Zayn-Qureshi",
  },
  {
    id: "rag-assistant",
    title: "RAG Assistant — Full-Stack",
    year: "2026",
    discipline: "Hybrid Semantic Retrieval · Full-Stack AI",
    description:
      "End-to-end document Q&A platform pairing a React and TypeScript interface with FastAPI, Gemini embeddings, and Pinecone hybrid search for cited, high-precision answers.",
    highlights: [
      "85% retrieval accuracy across multi-document queries using vector embeddings",
      "Hybrid BM25 + dense vector scoring with cross-encoder re-ranking",
      "FastAPI backend with prompt guardrails and sub-50ms semantic lookup",
    ],
    stack: ["React", "TypeScript", "FastAPI", "Gemini", "Pinecone"],
    videoSrc: "/demos/rag-demo.mp4",
    posterSrc: "/demos/rag-poster.jpg",
    durationHint: "0:33",
    github: "https://github.com/Zayn-Qureshi/RAG-Assistant-Full-Stack",
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: "wanderland-ai",
    title: "Wanderland AI",
    category: "ai",
    discipline: "Voice & Multimodal AI",
    description:
      "Real-time bidirectional voice tourist guide powered by Gemini 2.5 Native Audio over WebSockets for low-latency spoken itinerary planning.",
    stack: ["React 18", "Tailwind CSS", "Gemini 2.5 Audio", "WebSockets"],
    image: wanderlandImg,
    github: "https://github.com/Zayn-Qureshi/Wanderlandt-Voice-Agent",
    liveDemo: "https://wanderlandt-voice-agent.vercel.app/",
  },
  {
    id: "zen-assistant",
    title: "ZEN — AI Knowledge Assistant",
    category: "ai",
    discipline: "Document Intelligence",
    description:
      "Multi-document intelligence workspace enabling PDF ingestion and natural-language querying through a containerized local RAG pipeline.",
    stack: ["React", "TypeScript", "RAG Pipeline", "Docker"],
    image: zenImg,
    github: "https://github.com/Zayn-Qureshi/Zen-Assistant",
    liveDemo: "https://zen-assistant.vercel.app/",
    docker: "https://hub.docker.com/repository/docker/zain1222/zen-assistant/general",
  },
  {
    id: "leafwise",
    title: "LeafWise",
    category: "ai",
    discipline: "Computer Vision",
    description:
      "Plant species and pathology diagnostic web application built with Next.js 15, Google Genkit, and Gemini Multimodal vision workflows.",
    stack: ["Next.js 15", "TypeScript", "Google Genkit", "Gemini Vision"],
    image: leafWiseImg,
    github: "https://github.com/Zayn-Qureshi/Leaf_Wise",
    liveDemo: "https://leaf-wise-seven.vercel.app/",
  },
  {
    id: "newsdigest",
    title: "NewsDigest",
    category: "ai",
    discipline: "NLP & Summarization",
    description:
      "Fine-tuned T5 neural summarization pipeline deployed with Flask and HuggingFace Transformers for instant structured key-insight extraction.",
    stack: ["Python", "Fine-Tuned T5", "HuggingFace", "Flask"],
    image: newsDigestImg,
    github: "https://github.com/Zayn-Qureshi/Newspaper_Summrization-fine-tuned-T5",
    liveDemo: "https://huggingface.co/spaces/Zain78877/news-summarization-demo",
    docker: "https://hub.docker.com/repository/docker/zain1222/newspaper-summarizer/general",
  },
  {
    id: "ai-writing-assistant",
    title: "AI Writing Assistant",
    category: "web",
    discipline: "Real-Time NLP",
    description:
      "Interactive grammar, syntax, and tone refinement editor backed by LanguageTool API and HuggingFace NLP inference endpoints.",
    stack: ["TypeScript", "LanguageTool API", "HuggingFace", "Vite"],
    image: aiWritingImg,
    github: "https://github.com/Zayn-Qureshi/AIToneGrammar",
    liveDemo: "https://aitonegrammar-production.up.railway.app/",
  },
  {
    id: "techblog",
    title: "TechBlog",
    category: "web",
    discipline: "Editorial Web Platform",
    description:
      "Developer publishing platform built with modular TypeScript components, responsive typography, and fast Vite production bundling.",
    stack: ["TypeScript", "Tailwind CSS", "Vite"],
    image: techBlogImg,
    github: "https://github.com/Zayn-Qureshi/TechBlog",
    liveDemo: "https://techblog-by-zain.netlify.app/",
  },
  {
    id: "retail-recommendation",
    title: "Retail Recommendation System",
    category: "data",
    discipline: "Applied Machine Learning",
    description:
      "Product recommendation engine surfacing personalized item pairings from customer purchase histories using collaborative filtering.",
    stack: ["Python", "Collaborative Filtering", "Pandas", "Scikit-Learn"],
    github: "https://github.com/Zayn-Qureshi",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "tmc",
    role: "ABAP Developer",
    organization: "Tallymarks Consulting (TMC)",
    location: "SAP S/4HANA",
    period: "Jul 2026 – Dec 2026",
    domain: "Enterprise",
    bullets: [
      "Built and extended Adobe Forms and ABAP print programs (payment, receipt & journal vouchers, invoices, WHT certificates, travel claims) from functional specs.",
      "Developed OData services and SAP Fiori applications exposing SAP business data; wrote ABAP Unit tests, resolved runtime dumps, and managed transports to QA.",
    ],
  },
  {
    id: "ioat",
    role: "Data Analyst",
    organization: "IOAT Solutions",
    location: "Analytics & BI",
    period: "Feb 2025 – Jan 2026",
    domain: "Analytics",
    bullets: [
      "Built and maintained Power BI dashboards and reports supporting executive business reporting and decision-making.",
      "Cleaned, structured, and transformed raw operational datasets end-to-end into reliable stakeholder reports.",
    ],
  },
  {
    id: "ispr",
    role: "Software Engineering Intern",
    organization: "Inter-Services Public Relations (ISPR)",
    location: "Rawalpindi, Pakistan",
    period: "Nov 2024 – Jan 2025",
    domain: "Engineering",
    bullets: [
      "Analyzed workflow bottlenecks and built Python automation scripts that reduced manual processing time by 25%.",
      "Assisted with software testing and QA, validating data accuracy and release reliability.",
    ],
  },
  {
    id: "sco",
    role: "Software Engineering Intern",
    organization: "Special Communications Organization (SCO)",
    location: "Rawalpindi, Pakistan",
    period: "Apr 2024 – Jul 2024",
    domain: "Systems",
    bullets: [
      "Supported production system maintenance and operational monitoring, helping sustain 99% uptime.",
    ],
  },
  {
    id: "numl",
    role: "BS Computer Science",
    organization: "National University of Modern Languages (NUML)",
    location: "Rawalpindi, Pakistan",
    period: "2025",
    domain: "Education",
    bullets: [
      "Undergraduate degree focused on Machine Learning, Computer Vision, Data Analytics, and Software Engineering.",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "pl-300",
    issuer: "Microsoft",
    title: "Microsoft Certified: Power BI Data Analyst Associate (PL-300)",
    detail: "Semantic modeling, DAX optimization & enterprise BI reporting.",
    featured: true,
  },
  {
    id: "google-pm",
    issuer: "Google",
    title: "Google Project Management Professional Certificate",
    detail: "Agile delivery, stakeholder alignment & scope execution.",
  },
  {
    id: "ibm-aiml",
    issuer: "IBM SkillBuild",
    title: "AI & Machine Learning Fundamentals",
    detail: "Applied machine learning workflows, evaluation & neural models.",
  },
  {
    id: "hp-life",
    issuer: "HP LIFE",
    title: "Data Science & Analytics; Agile Project Management",
    detail: "Data-driven decision frameworks & iterative project execution.",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "sap",
    domain: "SAP S/4HANA",
    items: ["ABAP", "S/4HANA", "OData Services", "SAP Fiori", "Adobe Forms", "ABAP Unit"],
  },
  {
    id: "data",
    domain: "Data & BI",
    items: ["Power BI (PL-300)", "DAX & Semantic Models", "SQL", "Excel", "Pandas", "NumPy"],
  },
  {
    id: "ai",
    domain: "AI & RAG",
    items: ["RAG Pipelines", "MCP Servers", "PyTorch", "TensorFlow", "HuggingFace", "Computer Vision"],
  },
  {
    id: "eng",
    domain: "Engineering & PM",
    items: ["Python", "TypeScript", "React.js", "FastAPI & Flask", "Docker & CI/CD", "Agile PM"],
  },
];
