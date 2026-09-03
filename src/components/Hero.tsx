import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  Sparkles,
  Download,
  Code2,
  Brain,
  Layers,
  Terminal,
} from "lucide-react";
import profileImg from "@/assets/profile-1.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const keyExpertise = [
    {
      icon: Brain,
      title: "AI & Deep Learning",
      desc: "PyTorch, YOLOv8, OpenCV, HuggingFace & Fine-Tuning",
      gradient: "from-blue-600 to-indigo-600",
      bg: "bg-blue-50/70 border-blue-100",
      textColor: "text-blue-600",
    },
    {
      icon: Sparkles,
      title: "Generative AI & RAG",
      desc: "Gemini 2.5 Audio, Pinecone Vector DB, Hybrid Search",
      gradient: "from-indigo-600 to-purple-600",
      bg: "bg-indigo-50/70 border-indigo-100",
      textColor: "text-indigo-600",
    },
    {
      icon: Code2,
      title: "Frontend Engineering",
      desc: "React 18, TypeScript, Tailwind CSS, Next.js & Vite",
      gradient: "from-purple-600 to-pink-600",
      bg: "bg-purple-50/70 border-purple-100",
      textColor: "text-purple-600",
    },
    {
      icon: Layers,
      title: "Backend & Systems",
      desc: "FastAPI, Flask, Docker Microservices, REST APIs",
      gradient: "from-cyan-600 to-blue-600",
      bg: "bg-cyan-50/70 border-cyan-100",
      textColor: "text-cyan-600",
    },
  ];

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-32 pb-16 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto w-full space-y-14">
        
        {/* Main Hero Bento Grid */}
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-xl border border-blue-200/80 shadow-[0_2px_12px_rgba(37,99,235,0.08)]"
            >
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-xs font-bold text-slate-700 font-inter tracking-wide">
                Available for Full-Stack & AI Roles
              </span>
            </motion.div>

            {/* Main Name & Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-2"
            >
              <h1 className="font-outfit text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.08] text-slate-900">
                Hi, I'm{" "}
                <span className="text-gradient drop-shadow-xs">
                  Muhammad Zain
                </span>
              </h1>
              <p className="font-outfit text-2xl sm:text-3xl font-extrabold text-slate-700">
                AI / ML Engineer & Full-Stack Developer
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 font-inter max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              CS Graduate from NUML (2025). Building production RAG pipelines, real-time multimodal AI systems, and responsive web applications with clean architecture.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2"
            >
              <Button
                size="lg"
                className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 text-white font-bold text-sm sm:text-base px-7 h-12 shadow-[0_8px_20px_-4px_rgba(37,99,235,0.35)] transition-all duration-300 hover:scale-[1.02] cursor-pointer"
                onClick={() => scrollToSection("projects")}
              >
                View Selected Projects
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                className="rounded-2xl border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm sm:text-base px-6 h-12 shadow-xs transition-all cursor-pointer"
                onClick={() => window.open("/M.Zain Full Stack CV.pdf", "_blank")}
              >
                <Download className="w-4 h-4 mr-2" />
                Resume
              </Button>

              {/* Social Links */}
              <div className="flex items-center gap-2 pl-2">
                <a
                  href="https://github.com/Zayn-Qureshi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:text-blue-600 hover:border-blue-300 hover:shadow-xs transition-all"
                  title="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/muhammad-zain-b0952a238"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:text-blue-600 hover:border-blue-300 hover:shadow-xs transition-all"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="mailto:zaynqureshi4200@gmail.com"
                  className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:text-blue-600 hover:border-blue-300 hover:shadow-xs transition-all"
                  title="Send Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Hero Image Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group max-w-sm w-full">
              {/* Subtle back ambient glow */}
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl opacity-20 blur-xl group-hover:opacity-30 transition duration-500" />

              <div className="relative rounded-3xl bg-white/95 border border-slate-200/90 p-4 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.12)]">
                {/* Profile Image with subtle border */}
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 border border-slate-100">
                  <img
                    src={profileImg}
                    alt="Muhammad Zain"
                    className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
                  />
                  
                  {/* Floating Status Pill */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-slate-900/80 backdrop-blur-md border border-white/10 text-white flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold font-outfit">Muhammad Zain</div>
                      <div className="text-[11px] text-slate-300 font-inter">NUML BCS • 2025</div>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-blue-500 text-white font-semibold">
                      Islamabad / RWP
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* ── Key Expertise Pillars Row ──────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="pt-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {keyExpertise.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white/90 border border-slate-200/80 p-5 text-left shadow-[0_4px_20px_-4px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_30px_-8px_rgba(37,99,235,0.1)] hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className={`w-10 h-10 rounded-xl ${item.bg} border flex items-center justify-center mb-3 group-hover:scale-105 transition-transform`}>
                    <Icon className={`w-5 h-5 ${item.textColor}`} />
                  </div>
                  <h3 className="text-base font-bold font-outfit text-slate-900 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-inter leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
