import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  ExternalLink,
  Github,
  Sparkles,
} from "lucide-react";
import dockerIcon from "@/assets/docker-icon.png";
import wanderlandImg from "@/assets/projects/wanderland-ai.png";
import zenImg from "@/assets/projects/zen-assistant.png";
import techBlogImg from "@/assets/projects/techblog.png";
import newsDigestImg from "@/assets/projects/newsdigest.png";
import aiWritingImg from "@/assets/projects/ai-writing-assistant.png";
import leafWiseImg from "@/assets/leaf-wise.png";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [filter, setFilter] = useState<"all" | "featured" | "ai" | "web">("all");

  const projects = [
    {
      title: "Wanderland AI — Voice Tourist Guide",
      category: "ai",
      description:
        "Real-time bidirectional voice assistant powered by Gemini 2.5 Flash Native Audio via WebSockets for ultra-low latency, emotionally expressive audio guidance and itinerary planning.",
      tech: ["React 18", "Tailwind CSS", "Vite", "Gemini 2.5 API", "WebSocket Audio"],
      image: wanderlandImg,
      Github: "https://github.com/Zayn-Qureshi/Wanderlandt-Voice-Agent",
      Demo: "https://wanderlandt-voice-agent.vercel.app/",
      featured: true,
      tag: "Gemini 2.5 Audio",
    },
    {
      title: "ZEN — AI Knowledge Assistant",
      category: "ai",
      description:
        "AI-powered multi-document intelligence engine. Allows users to upload dense PDF documentation and perform natural-language querying via an optimized local RAG pipeline.",
      tech: ["React", "TypeScript", "RAG Pipeline", "Vite", "Vector Store"],
      image: zenImg,
      Github: "https://github.com/Zayn-Qureshi/Zen-Assistant",
      Demo: "https://zen-assistant.vercel.app/",
      Docker: "https://hub.docker.com/repository/docker/zain1222/zen-assistant/general",
      featured: true,
      tag: "RAG & Vector DB",
    },
    {
      title: "LeafWise — AI Plant Identifier",
      category: "ai",
      description:
        "Computer vision plant disease and species identification mobile-first application powered by Google Genkit and Gemini Multimodal AI with personalized plant diary.",
      tech: ["Next.js 15", "TypeScript", "Google Genkit", "Gemini Multimodal"],
      image: leafWiseImg,
      Github: "https://github.com/Zayn-Qureshi/Leaf_Wise",
      Demo: "https://leaf-wise-seven.vercel.app/",
      featured: true,
      tag: "Vision AI",
    },
    {
      title: "NewsDigest — AI Article Summarizer",
      category: "ai",
      description:
        "Lightweight fine-tuned T5 neural summarization web application powered by HuggingFace Transformers, Flask backend, and instant key insight extraction.",
      tech: ["Python", "Fine-Tuned T5", "HuggingFace", "Flask", "NLP"],
      image: newsDigestImg,
      Github: "https://github.com/Zayn-Qureshi/Newspaper_Summrization-fine-tuned-T5",
      Demo: "https://huggingface.co/spaces/Zain78877/news-summarization-demo",
      Docker: "https://hub.docker.com/repository/docker/zain1222/newspaper-summarizer/general",
      featured: false,
      tag: "Fine-Tuned T5",
    },
    {
      title: "TechBlog",
      category: "web",
      description:
        "Sleek developer publishing platform built with TypeScript and Tailwind CSS. Implements modular component architecture, fast build times via Vite, and optimized SEO performance.",
      tech: ["TypeScript", "Tailwind CSS", "Vite", "Responsive UX"],
      image: techBlogImg,
      Github: "https://github.com/Zayn-Qureshi/TechBlog",
      Demo: "https://techblog-by-zain.netlify.app/",
      featured: false,
      tag: "Full-Stack Web",
    },
    {
      title: "AI Writing Assistant",
      category: "web",
      description:
        "Real-time grammar analysis, linguistic tone enhancement, and syntax corrections powered by LanguageTool API and HuggingFace NLP endpoints.",
      tech: ["TypeScript", "LanguageTool API", "HuggingFace", "Vite"],
      image: aiWritingImg,
      Github: "https://github.com/Zayn-Qureshi/AIToneGrammar",
      Demo: "https://aitonegrammar-production.up.railway.app/",
      featured: false,
      tag: "Real-Time NLP",
    },
    {
      title: "RAG Assistant — Full-Stack",
      category: "ai",
      description:
        "Production-oriented RAG pipeline using Google Gemini embeddings & LLM, Pinecone vector database with hybrid search (BM25 + vector), cross-encoder re-ranking, prompt guardrails, and FastAPI backend.",
      tech: ["Python", "FastAPI", "Gemini LLM", "Pinecone", "Hybrid Search", "Docker"],
      image: zenImg,
      Github: "https://github.com/Zayn-Qureshi/RAG-Assistant-Full-Stack",
      Demo: "https://github.com/Zayn-Qureshi/RAG-Assistant-Full-Stack",
      Docker: "https://github.com/Zayn-Qureshi/RAG-Assistant-Full-Stack",
      featured: true,
      tag: "Sub-50ms Retrieval",
    },
  ];

  const filteredProjects = projects.filter((p) => {
    if (filter === "featured") return p.featured;
    if (filter === "ai") return p.category === "ai";
    if (filter === "web") return p.category === "web";
    return true;
  });

  return (
    <section id="projects" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12 space-y-3">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold font-inter tracking-wider uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Selected Portfolio
          </motion.span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-outfit text-slate-900 tracking-tight">
            Featured <span className="text-gradient">Engineering Projects</span>
          </h2>
          <p className="text-slate-500 font-inter text-base max-w-2xl mx-auto">
            Explore production systems, real-time AI agents, and full-stack applications.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {[
            { id: "all", label: "All Works" },
            { id: "featured", label: "⭐ Featured Highlights" },
            { id: "ai", label: "AI & Machine Learning" },
            { id: "web", label: "Full-Stack Web" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold font-inter transition-all cursor-pointer ${
                filter === tab.id
                  ? "bg-blue-600 text-white shadow-[0_4px_14px_rgba(37,99,235,0.25)] scale-[1.02]"
                  : "bg-white/80 border border-slate-200/80 text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => {
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-3xl bg-white/95 border border-slate-200/90 shadow-[0_4px_24px_-4px_rgba(15,23,42,0.06)] hover:shadow-[0_20px_45px_-12px_rgba(15,23,42,0.12)] transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1.5"
              >
                {/* Project Image Preview Banner */}
                <div className="relative h-48 w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-lg bg-slate-900/80 backdrop-blur-md text-white shadow-xs">
                      {project.tag}
                    </span>

                    {project.featured && (
                      <span className="px-2.5 py-1 rounded-full bg-blue-600/95 text-white text-[11px] font-bold shadow-md flex items-center gap-1">
                        ⭐ Featured
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold font-outfit text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 font-inter leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Tags */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-semibold font-inter px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200/60"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                      <Button
                        asChild
                        size="sm"
                        className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold h-9 px-3.5 shadow-sm flex-1 cursor-pointer"
                      >
                        <a href={project.Demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                          Live Demo
                        </a>
                      </Button>

                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="rounded-xl border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold h-9 px-3 shadow-xs cursor-pointer"
                      >
                        <a href={project.Github} target="_blank" rel="noopener noreferrer" title="View Source Code">
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      </Button>

                      {project.Docker && (
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="rounded-xl border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold h-9 px-3 shadow-xs cursor-pointer"
                        >
                          <a href={project.Docker} target="_blank" rel="noopener noreferrer" title="View Docker Hub">
                            <img src={dockerIcon} alt="Docker" className="w-3.5 h-3.5" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
