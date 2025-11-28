import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code2,
  Brain,
  Database,
  Workflow,
  Palette,
  Award,
} from "lucide-react";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      icon: Code2,
      title: "Programming",
      skills: ["Python", "Java", "PHP", "JavaScript", "React", "TypeScript"],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Brain,
      title: "AI/ML & Vision",
      skills: ["Deep Learning", "Data Science", "YOLO", "OpenCV", "T5 Models", "RAG Pipeline"],
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Database,
      title: "Web & Database",
      skills: ["HTML5/CSS3", "Tailwind CSS", "MySQL", "Full-Stack", "REST APIs"],
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Workflow,
      title: "Tools & Platforms",
      skills: ["PyCharm", "HuggingFace", "Git/GitHub", "VS Code", "Vite", "Vercel"],
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Palette,
      title: "Methodologies",
      skills: ["Agile", "Project Management", "QA Principles", "System Design", "UI/UX"],
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: Award,
      title: "Certifications",
      skills: ["IBM Skill Build: AI/ML", "HP Life: Data Science", "Agile Management"],
      color: "from-indigo-500 to-purple-500",
    },
  ];

  return (
    <section id="skills" className="py-32 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-center">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-primary-glow mx-auto mb-16" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass-card-strong p-8 rounded-2xl hover-glow hover-lift group cursor-pointer relative overflow-hidden"
                >
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                  <div className="relative z-10">
                    <div className="mb-6">
                      <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold mb-4">{category.title}</h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
