import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [

     {
      title: "Wanderland AI - Voice Tourist Guide",
      description:
        "Wanderland AI is a modern voice interface that allows tourists to plan trips, ask regarding local customs, and get travel advice using natural human conversation.Unlike traditional chatbots, this uses Gemini 2.5 Flash Native Audio (via WebSocket) for ultra-low latency, interruptible, and emotionally expressive voice interactions.",
      tech: ["React", "Tailwind CSS", "Vite", "Gemnini 2.5 API"],
      gradient:  "from-fuchsia-500 to-pink-700",
      Github: "https://github.com/Zayn-Qureshi/Wanderlandt-Voice-Agent",
      Demo: "https://wanderlandt-voice-agent.vercel.app/",
    },

     {
      title: "🧘‍♂️ ZEN Personal AI Knowledge Assistant",
      description:
        "ZEN Assistant is an AI-powered understanding tool that allows users to upload documents and ask natural-language questions about them.Built with Vite + React + TypeScript, optimized for speed, and designed for simplicity.",
      tech: ["React + TypeScript", " RAG Pipeline", "Vite", "VS Code"],
      gradient: "from-lime-400 to-green-600",
      Github: "https://github.com/Zayn-Qureshi/Zen-Assistant",
      Demo: "https://zen-assistant.vercel.app/",
    },
    {
      title: "TechBlog",
      description:
        "A sleek, responsive web application built with TypeScript and Tailwind CSS, designed to showcase modern UI/UX principles and modular architecture. Developed using Vite for fast bundling and optimized performance.",
      tech: ["TypeScript", "Tailwind CSS", "Vite", "VS Code"],
      gradient: "from-blue-500 to-cyan-500",
      Github: "https://github.com/Zayn-Qureshi/TechBlog",
      Demo: "https://techblog-by-zain.netlify.app/",
    },
    
    // {
    //   title: "School Management System",
    //   description:
    //     "A modular, static web app built with HTML, CSS, and JavaScript. Features role-based dashboards and simple client-side authentication using hardcoded demo credentials.",
    //   tech: ["HTML5", "CSS3", "JavaScript", "Github Pages"],
    //   gradient: "from-purple-500 to-pink-500",
    //   Github: "https://github.com/Zayn-Qureshi/School_management",
    //   Demo: "https://zayn-qureshi.github.io/School_management/",
    // },
    {
      title: "NewsDigest — AI Article Summarizer",
      description:
        "A lightweight T5-based News summarization web app powered by HuggingFace Transformers, Flask, and a fine-tuned T5 model. Includes both the model and the web interface.",
      tech: ["Python", "T5 Model", "Flask", "Hugging Face Spaces"],
      gradient: "from-green-500 to-emerald-500",
      Github: "https://github.com/Zayn-Qureshi/Newspaper_Summrization-fine-tuned-T5",
      Demo: "https://huggingface.co/spaces/Zain78877/news-summarization-demo",
    },
    {
      title: "Retail Recommendation System",
      description:
        "A Flask web application providing personalized product recommendations using machine learning and rule-based approaches. Uses a k-nearest neighbors model from scikit-learn.",
      tech: ["Python", "Flask", "scikit-learn", "k-nearest neighbors model"],
      gradient: "from-orange-500 to-red-500",
      Github: "https://github.com/Zayn-Qureshi/retail-recommendation",
      Demo: "https://huggingface.co/spaces/Zain78877/retail-recommendation-demo",
    },
    {
      title: "AI Writing Assistant",
      description:
        "An AI-powered writing assistant that provides real-time grammar checking and tone analysis. Features a clean, distraction-free interface for instant feedback.",
      tech: ["TypeScript", "LanguageTool API", "Vite", "HuggingFace API"],
      gradient: "from-indigo-500 to-purple-500",
      Github: "https://github.com/Zayn-Qureshi/AIToneGrammar",
      Demo: "https://aitonegrammar-production.up.railway.app/",
    },
    {
      title: "Echoes of Lost Words",
      description:
        "A digital archive preserving the memory of lost literary works and forgotten authors. Documents books that have been lost or censored throughout history.",
      tech: ["TypeScript", "React", "Vite", "Tailwind CSS"],
      gradient: "from-pink-500 to-rose-500",
      Github: "https://github.com/Zayn-Qureshi/echoes-of-lost-words",
      Demo: "https://echoes-of-lost-words.vercel.app/",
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
                className="glass-card rounded-2xl overflow-hidden group hover-glow cursor-pointer"
              >
                <div
                  className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="text-white font-bold text-3xl text-center px-4"
                    >
                      {project.title}
                    </motion.div>
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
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
