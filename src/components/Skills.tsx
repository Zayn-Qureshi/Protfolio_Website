import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code2,
  Brain,
  Database,
  Workflow,
  Palette,
  Cloud,
} from "lucide-react";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      icon: Code2,
      title: "Programming",
      skills: ["Python", "Java", "PHP", "JavaScript", "React", "Model Deployment"],
    },
    {
      icon: Brain,
      title: "AI/ML & Vision",
      skills: ["Deep Learning", "Data Science", "YOLO", "OpenCV", "Model Training", "T5 Models"],
    },
    {
      icon: Database,
      title: "Web & Database",
      skills: ["HTML5/CSS3", "MySQL", "Full-Stack", ],
    },
    {
      icon: Workflow,
      title: "Tools & Platforms",
      skills: ["PyCharm", " huggingface", "Git/GitHub", "VS Code"],
    },
    {
      icon: Palette,
      title: "Methodologies",
      skills: ["Agile", "Project Management", "QA Principles", "System Design"],
    },
    {
      icon: Cloud,
      title: "Certifications",
      skills: ["IBM Skill Build: AI/ML", "HP Life: Data Science", "Agile Management"],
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
                  className="glass-card p-8 rounded-2xl hover-glow group cursor-pointer"
                >
                  <div className="mb-6">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{category.title}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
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
