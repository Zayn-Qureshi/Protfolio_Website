import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, GraduationCap, Calendar, MapPin, Sparkles } from "lucide-react";

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const timeline = [
    {
      type: "work",
      icon: Building2,
      role: "Engineering Intern",
      organization: "ISPR (Inter Services Public Relations)",
      location: "Rawalpindi, Pakistan",
      period: "2024",
      tag: "Defense & Strategic Communications",
      description:
        "Contributed to cross-functional technical objectives, reinforced rigorous operational discipline, and collaborated on organizational software workflows.",
      color: "from-blue-600 to-indigo-600",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    },
    {
      type: "work",
      icon: Building2,
      role: "Technology & Operations Intern",
      organization: "SCO (Special Communications Organization)",
      location: "Rawalpindi, Pakistan",
      period: "2023",
      tag: "Telecommunications & Systems",
      description:
        "Applied core computer science and systems engineering principles to support functional software operations and telecommunication IT infrastructure.",
      color: "from-indigo-600 to-purple-600",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
    },
    {
      type: "education",
      icon: GraduationCap,
      role: "Bachelor of Computer Science (BSCS)",
      organization: "National University of Modern Languages (NUML)",
      location: "Islamabad / Rawalpindi",
      period: "2021 — 2025",
      tag: "Degree Honors",
      description:
        "Focused study in Machine Learning, Deep Neural Networks, Python, Data Science, System Architecture, and Advanced Web Engineering.",
      color: "from-purple-600 to-pink-600",
      badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
    },
    {
      type: "education",
      icon: GraduationCap,
      role: "Faculty of Science (ICS)",
      organization: "FG Sir Syed College",
      location: "Rawalpindi",
      period: "2018 — 2020",
      tag: "Pre-Engineering & CS",
      description:
        "Solid foundation in Computer Science, Discrete Mathematics, and Analytical Physics.",
      color: "from-slate-600 to-slate-800",
      badgeColor: "bg-slate-100 text-slate-700 border-slate-200",
    },
  ];

  return (
    <section id="experience" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold font-inter tracking-wider uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Career Journey
          </motion.span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-outfit text-slate-900 tracking-tight">
            Experience & <span className="text-gradient">Education</span>
          </h2>
          <p className="text-slate-500 font-inter text-base max-w-2xl mx-auto">
            My academic foundation and professional engineering background.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="space-y-6">
          {timeline.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.role + item.period}
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="rounded-3xl bg-white/95 border border-slate-200/90 p-7 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] hover:shadow-[0_20px_40px_-15px_rgba(15,23,42,0.1)] transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-md shrink-0`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold font-outfit text-slate-900">
                        {item.role}
                      </h3>
                      <p className="text-sm font-semibold font-inter text-blue-600">
                        {item.organization}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${item.badgeColor}`}>
                      {item.period}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-500 font-medium px-2.5 py-1 rounded-full bg-slate-100">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <div className="pt-4 space-y-2">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    {item.tag}
                  </span>
                  <p className="text-sm text-slate-600 font-inter leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
