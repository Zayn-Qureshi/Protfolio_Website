import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, GraduationCap, Award } from "lucide-react";

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const timeline = [
    {
      type: "work",
      icon: Building2,
      title: "Intern",
      organization: "ISPR (Inter Services Public Relations)",
      location: "Rawalpindi, Pakistan",
      date: "2024",
      description:
        "Contributed to internal team objectives, enhanced professional discipline, and leveraged effective communication and teamwork skills within a formal, goal-oriented environment.",
    },
    {
      type: "work",
      icon: Building2,
      title: "Intern",
      organization: "SCO",
      location: "Rawalpindi, Pakistan",
      date: "2023",
      description:
        "Applied core Computer Science principles to support functional systems within a professional technology and operations setting. Developed foundational industry skills.",
    },
    {
      type: "education",
      icon: GraduationCap,
      title: "Bachelor of Computer Science",
      organization: "National University of Modern Languages (NUML)",
      location: "Rawalpindi",
      date: "2021 — 2025 (Expected)",
      description:
        "Specializing in AI/ML Development, Python Programming, and Data Science with focus on real-world applications.",
    },
    {
      type: "education",
      icon: GraduationCap,
      title: "ICS (Intermediate)",
      organization: "FG Sir Syed College",
      location: "Rawalpindi",
      date: "2018 — 2020",
      description: "Foundation in Computer Science and Mathematics.",
    },
  ];

  return (
    <section id="experience" className="py-32 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-center">
            Experience & <span className="text-gradient">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-primary-glow mx-auto mb-16" />

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary-glow to-accent" />

            <div className="space-y-12">
              {timeline.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="relative pl-24"
                  >
                    {/* Icon */}
                    <div className="absolute left-0 top-0 w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center hover-glow">
                      <Icon className="w-8 h-8 text-primary-foreground" />
                    </div>

                    {/* Content */}
                    <div className="glass-card p-8 rounded-2xl hover-glow group cursor-pointer">
                      <div className="flex flex-wrap items-start justify-between mb-4 gap-4">
                        <div>
                          <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                          <p className="text-xl text-primary font-semibold">
                            {item.organization}
                          </p>
                          <p className="text-muted-foreground">{item.location}</p>
                        </div>
                        <span className="px-4 py-2 bg-accent/20 text-accent rounded-full font-medium">
                          {item.date}
                        </span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
