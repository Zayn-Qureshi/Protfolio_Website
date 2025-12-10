import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, ShoppingCart, PenTool } from "lucide-react";
import wanderlandImg from "@/assets/projects/wanderland-ai.png";
import zenImg from "@/assets/projects/zen-assistant.png";
import techblogImg from "@/assets/projects/techblog.png";
import newsdigestImg from "@/assets/projects/newsdigest.png";
import leafWiseImg from "@/assets/leaf-wise.png";
import aiWritingImg from "@/assets/projects/ai-writing-assistant.png";
import dockerIcon from "@/assets/docker-icon.png";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: "Wanderland AI - Voice Tourist Guide",
      description:
        "Wanderland AI is a modern voice interface that allows tourists to plan trips, ask regarding local customs, and get travel advice using natural human conversation. Unlike traditional chatbots, this uses Gemini 2.5 Flash Native Audio (via WebSocket) for ultra-low latency, interruptible, and emotionally expressive voice interactions.",
      tech: ["React", "Tailwind CSS", "Vite", "Gemini 2.5 API", "WebSocket"],
      gradient: "from-fuchsia-500 to-pink-700",
      image: wanderlandImg,
      icon: null,
      Github: "https://github.com/Zayn-Qureshi/Wanderlandt-Voice-Agent",
      Demo: "https://wanderlandt-voice-agent.vercel.app/",
      featured: true,
    },
    {
      title: "ZEN Personal AI Knowledge Assistant",
      description:
        "ZEN Assistant is an AI-powered understanding tool that allows users to upload documents and ask natural-language questions about them. Built with Vite + React + TypeScript, optimized for speed, and designed for simplicity using RAG Pipeline for intelligent document analysis.",
      tech: ["React", "TypeScript", "RAG Pipeline", "Vite", "AI/ML"],
      gradient: "from-lime-400 to-green-600",
      image: zenImg,
      icon: null,
      Github: "https://github.com/Zayn-Qureshi/Zen-Assistant",
      Demo: "https://zen-assistant.vercel.app/",
      Docker: "https://hub.docker.com/repository/docker/zain1222/zen-assistant/general",
      featured: true,
    },
    {
      title: "TechBlog",
      description:
        "A sleek, responsive web application built with TypeScript and Tailwind CSS, designed to showcase modern UI/UX principles and modular architecture. Developed using Vite for fast bundling and optimized performance with clean, maintainable code.",
      tech: ["TypeScript", "Tailwind CSS", "Vite", "Responsive Design"],
      gradient: "from-blue-500 to-cyan-500",
      image: techblogImg,
      icon: null,
      Github: "https://github.com/Zayn-Qureshi/TechBlog",
      Demo: "https://techblog-by-zain.netlify.app/",
      featured: false,
    },
    {
      title: "NewsDigest — AI Article Summarizer",
      description:
        "A lightweight T5-based News summarization web app powered by HuggingFace Transformers, Flask, and a fine-tuned T5 model. Provides instant, accurate summaries of news articles with key insights extraction and intelligent text processing.",
      tech: ["Python", "T5 Model", "Flask", "Hugging Face", "NLP"],
      gradient: "from-green-500 to-emerald-500",
      image: newsdigestImg,
      icon: null,
      Github: "https://github.com/Zayn-Qureshi/Newspaper_Summrization-fine-tuned-T5",
      Demo: "https://huggingface.co/spaces/Zain78877/news-summarization-demo",
      Docker: "https://hub.docker.com/repository/docker/zain1222/newspaper-summarizer/general",
      featured: false,
    },
    {
      title: "🌿 LeafWise - AI Plant Identifier",
      description:
        "A modern, AI-powered plant identification app that helps users identify plants and learn how to care for them. Powered by Google's Gemini AI, it offers instant identification, detailed care guides, and a personal plant diary.",
      tech: ["Next.js 15", "TypeScript", "TailwindCSS", "Google Genkit", "Gemini AI"],
      gradient: "from-emerald-400 to-green-600",
      image: leafWiseImg,
      icon: null,
      Github: "https://github.com/Zayn-Qureshi/Leaf_Wise",
      Demo: "https://leaf-wise-seven.vercel.app/",
      featured: false,
    },
    {
      title: "AI Writing Assistant",
      description:
        "An AI-powered writing assistant that provides real-time grammar checking and tone analysis. Features a clean, distraction-free interface for instant feedback using LanguageTool API and HuggingFace models for comprehensive writing improvement.",
      tech: ["TypeScript", "LanguageTool API", "Vite", "HuggingFace API"],
      gradient: "from-indigo-500 to-purple-500",
      image: aiWritingImg,
      icon: null,
      Github: "https://github.com/Zayn-Qureshi/AIToneGrammar",
      Demo: "https://aitonegrammar-production.up.railway.app/",
      featured: false,
    },
  ];

  return (
    <section id="projects" className="py-32 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-center">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-primary-glow mx-auto mb-16" />

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card-strong rounded-2xl overflow-hidden group hover-glow hover-lift cursor-pointer relative"
              >
                {project.featured && (
                  <div className="absolute top-4 right-4 z-10 bg-gradient-to-r from-primary to-primary-glow px-3 py-1 rounded-full text-xs font-bold text-white shadow-lg">
                    ⭐ Featured
                  </div>
                )}

                {project.image ? (
                  <div className="h-64 relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                ) : (
                  <div
                    className={`h-64 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}
                  >
                    {/* Geometric pattern overlay */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-0 left-0 w-32 h-32 border-4 border-white rounded-full -translate-x-16 -translate-y-16" />
                      <div className="absolute bottom-0 right-0 w-40 h-40 border-4 border-white rotate-45 translate-x-20 translate-y-20" />
                      <div className="absolute top-1/2 left-1/2 w-24 h-24 border-4 border-white -translate-x-12 -translate-y-12" />
                    </div>

                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />

                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      {project.icon && (
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.3 }}
                          className="mb-6"
                        >
                          <project.icon className="w-24 h-24 text-white/90 drop-shadow-2xl" strokeWidth={1.5} />
                        </motion.div>
                      )}
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="text-white font-bold text-2xl text-center px-6 drop-shadow-lg"
                      >
                        {project.title}
                      </motion.div>
                    </div>
                  </div>
                )}

                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm hover:bg-primary/20 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    {/* Code Button */}
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="glass-card hover-glow"
                    >
                      <a
                        href={project.Github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center"
                      >
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>

                    {/* Demo Button */}
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="glass-card hover-glow"
                    >
                      <a
                        href={project.Demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Demo
                      </a>
                    </Button>

                    {/* Docker Button */}
                    {/* @ts-ignore */}
                    {project.Docker && (
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="glass-card hover-glow"
                      >
                        <a
                          // @ts-ignore
                          href={project.Docker}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center"
                        >
                          <img src={dockerIcon} alt="Docker" className="w-4 h-4 mr-2" />
                          Docker Image
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
