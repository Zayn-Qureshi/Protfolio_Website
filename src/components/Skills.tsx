import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Brain,
  Cpu,
  Globe,
  Server,
  Layers,
  Award,
  Sparkles,
  Terminal,
  Database,
} from "lucide-react";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const categories = [
    {
      id: "aiml",
      title: "AI, ML & Deep Learning",
      icon: Brain,
      color: "from-blue-600 to-indigo-600",
      skills: [
        { name: "Deep Learning (PyTorch)", level: "Advanced" },
        { name: "Computer Vision (YOLOv8, OpenCV)", level: "Advanced" },
        { name: "T5 & Transformer Models", level: "Proficient" },
        { name: "Scikit-Learn & NumPy", level: "Expert" },
        { name: "Model Fine-Tuning", level: "Proficient" },
        { name: "Data Science & Pandas", level: "Expert" },
      ],
    },
    {
      id: "genai",
      title: "Generative AI & RAG",
      icon: Sparkles,
      color: "from-indigo-600 to-purple-600",
      skills: [
        { name: "RAG Pipeline Architecture", level: "Advanced" },
        { name: "Pinecone Vector Database", level: "Advanced" },
        { name: "Google Gemini 2.5 API", level: "Expert" },
        { name: "Hybrid Search (BM25 + Vector)", level: "Advanced" },
        { name: "HuggingFace Transformers", level: "Proficient" },
        { name: "Cross-Encoder Re-ranking", level: "Proficient" },
      ],
    },
    {
      id: "frontend",
      title: "Frontend Engineering",
      icon: Globe,
      color: "from-cyan-600 to-blue-600",
      skills: [
        { name: "React 18 & Vite", level: "Expert" },
        { name: "TypeScript", level: "Advanced" },
        { name: "Tailwind CSS & Radix UI", level: "Expert" },
        { name: "Next.js 15", level: "Proficient" },
        { name: "Framer Motion", level: "Advanced" },
        { name: "Responsive UI/UX", level: "Expert" },
      ],
    },
    {
      id: "backend",
      title: "Backend & Systems",
      icon: Server,
      color: "from-emerald-600 to-teal-600",
      skills: [
        { name: "FastAPI & Python", level: "Advanced" },
        { name: "Flask Microservices", level: "Advanced" },
        { name: "WebSocket Audio Streaming", level: "Proficient" },
        { name: "RESTful API Design", level: "Expert" },
        { name: "SQLite & MySQL", level: "Proficient" },
        { name: "JWT Auth & Guardrails", level: "Proficient" },
      ],
    },
    {
      id: "devops",
      title: "DevOps & Cloud",
      icon: Layers,
      color: "from-purple-600 to-pink-600",
      skills: [
        { name: "Docker Containerization", level: "Advanced" },
        { name: "Git & GitHub Workflows", level: "Expert" },
        { name: "Vercel & Railway Deployment", level: "Advanced" },
        { name: "HuggingFace Spaces", level: "Advanced" },
        { name: "Linux / Bash Scripting", level: "Proficient" },
        { name: "CI/CD Deployment", level: "Proficient" },
      ],
    },
    {
      id: "certifications",
      title: "Certifications & Systems",
      icon: Award,
      color: "from-amber-600 to-orange-600",
      skills: [
        { name: "IBM Skill Build: AI/ML", level: "Certified" },
        { name: "HP Life: Data Science", level: "Certified" },
        { name: "Agile & Scrum Methodologies", level: "Practitioner" },
        { name: "System Architecture", level: "Proficient" },
        { name: "Quality Assurance Principles", level: "Proficient" },
        { name: "Git Version Control", level: "Certified" },
      ],
    },
  ];

  const filteredCategories =
    activeFilter === "all"
      ? categories
      : categories.filter((c) => c.id === activeFilter);

  return (
    <section id="skills" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12 space-y-3">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold font-inter tracking-wider uppercase"
          >
            <Cpu className="w-3.5 h-3.5" />
            Technical Arsenal
          </motion.span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-outfit text-slate-900 tracking-tight">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
          <p className="text-slate-500 font-inter text-base max-w-2xl mx-auto">
            A comprehensive suite of modern frameworks, machine learning toolkits, and development platforms.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {[
            { id: "all", label: "All Skills" },
            { id: "aiml", label: "AI/ML & Vision" },
            { id: "genai", label: "Generative AI & RAG" },
            { id: "frontend", label: "Frontend" },
            { id: "backend", label: "Backend & APIs" },
            { id: "devops", label: "DevOps & Cloud" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold font-inter transition-all cursor-pointer ${
                activeFilter === tab.id
                  ? "bg-blue-600 text-white shadow-[0_4px_14px_rgba(37,99,235,0.25)] scale-[1.02]"
                  : "bg-white/80 border border-slate-200/80 text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Skills Category Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-3xl bg-white/90 border border-slate-200/90 p-7 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] hover:shadow-[0_20px_40px_-15px_rgba(15,23,42,0.1)] hover:-translate-y-1 transition-all duration-300 group"
              >
                {/* Header */}
                <div className="flex items-center gap-3.5 mb-6">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform duration-300`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold font-outfit text-slate-900 leading-tight">
                    {category.title}
                  </h3>
                </div>

                {/* Skill Chips */}
                <div className="space-y-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50/80 border border-slate-100/90 hover:border-blue-200 hover:bg-blue-50/40 transition-colors"
                    >
                      <span className="text-xs font-semibold font-inter text-slate-800">
                        {skill.name}
                      </span>
                      <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-md bg-white text-blue-600 border border-slate-200 shadow-2xs">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
