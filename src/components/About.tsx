import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Download, Code2, Award, Cpu, Sparkles, CheckCircle2 } from "lucide-react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const stats = [
    {
      icon: Code2,
      value: "15+",
      label: "Projects Shipped",
      detail: "Full-Stack, RAG & Vision",
      color: "from-blue-600 to-indigo-600",
      bgColor: "bg-blue-50/80 border-blue-100",
      textColor: "text-blue-600",
    },
    {
      icon: Cpu,
      value: "98.5%",
      label: "Model Precision",
      detail: "Custom Detection & T5",
      color: "from-indigo-600 to-purple-600",
      bgColor: "bg-indigo-50/80 border-indigo-100",
      textColor: "text-indigo-600",
    },
    {
      icon: Award,
      value: "3+",
      label: "Certifications",
      detail: "IBM AI/ML & HP Data Science",
      color: "from-purple-600 to-pink-600",
      bgColor: "bg-purple-50/80 border-purple-100",
      textColor: "text-purple-600",
    },
  ];

  const coreStrengths = [
    "Production-oriented Deep Learning with PyTorch & HuggingFace",
    "End-to-end RAG architecture with Pinecone, Gemini, & Hybrid Search",
    "Real-time Computer Vision pipelines using YOLOv8 & OpenCV",
    "High-performance frontend engineering with React, TypeScript & Tailwind",
    "Containerized API microservices with FastAPI & Docker",
  ];

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold font-inter tracking-wider uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" />
            About My Mission
          </motion.span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-outfit text-slate-900 tracking-tight">
            Bridging AI Research & <span className="text-gradient">Production Engineering</span>
          </h2>
          <p className="text-slate-500 font-inter text-base max-w-2xl mx-auto">
            Translating complex machine learning algorithms into scalable, human-centered digital products.
          </p>
        </div>

        {/* Stats Bento Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16"
        >
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                className="rounded-3xl bg-white/90 border border-slate-200/90 p-7 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.06)] hover:shadow-[0_20px_40px_-15px_rgba(15,23,42,0.1)] transition-all duration-300 group hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-2xl ${stat.bgColor} border flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-6 h-6 ${stat.textColor}`} />
                </div>
                <div className="text-4xl font-extrabold font-outfit text-slate-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-base font-bold font-outfit text-slate-800">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-500 font-inter mt-1">
                  {stat.detail}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Two Column Narrative & Core Strengths */}
        <div className="grid md:grid-cols-12 gap-10 items-center">
          {/* Left: Biography Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:col-span-7 space-y-5"
          >
            <div className="rounded-3xl bg-white/90 border border-slate-200/90 p-8 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.06)] space-y-4">
              <h3 className="font-outfit text-2xl font-bold text-slate-900">
                Hi, I'm Muhammad Zain
              </h3>
              <p className="text-slate-600 font-inter leading-relaxed text-base">
                I am a <strong className="text-slate-900 font-semibold">Bachelor of Computer Science</strong> graduate from NUML (2025). My engineering focus sits directly at the intersection of modern deep learning and intuitive frontend system design.
              </p>
              <p className="text-slate-600 font-inter leading-relaxed text-base">
                From developing computer vision anomaly detection with <strong className="text-blue-600 font-semibold">YOLOv8 & OpenCV</strong> to orchestrating enterprise-grade <strong className="text-indigo-600 font-semibold">RAG architectures</strong> with Gemini and Pinecone, I build software that performs reliably in real-world production environments.
              </p>

              <div className="pt-2">
                <Button
                  size="lg"
                  className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm px-6 h-12 shadow-[0_4px_16px_rgba(37,99,235,0.25)] transition-all cursor-pointer"
                  onClick={() => window.open("/M.Zain Full Stack CV.pdf", "_blank")}
                >
                  <Download className="mr-2 w-4 h-4" />
                  Download Complete CV
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Right: Technical Capabilities Checklist */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="md:col-span-5 space-y-3"
          >
            <div className="rounded-3xl bg-gradient-to-br from-blue-50/70 via-indigo-50/40 to-white border border-blue-100/90 p-7 shadow-sm">
              <h4 className="font-outfit text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-600" />
                Core Technical Focus
              </h4>
              <div className="space-y-3.5">
                {coreStrengths.map((strength) => (
                  <div key={strength} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-sm font-inter text-slate-700 font-medium leading-snug">
                      {strength}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
