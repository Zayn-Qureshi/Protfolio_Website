import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Download, Award, Code, Briefcase } from "lucide-react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    { name: "AI/ML Development", level: 95 },
    { name: "Frontend Development (React, TypeScript, Tailwind, JS)", level: 90 },
    { name: "Web Development (HTML, CSS, JavaScript, Responsive Design, APIs)", level: 85 },
    { name: "Python Programming", level: 80 },
    { name: "Full-Stack Development (Frontend + Backend Integration)", level: 80 },
    { name: "Computer Vision (OpenCV, YOLO)", level: 85 },
  ];

  const stats = [
    { icon: Code, label: "Projects Completed", value: "15+" },
    { icon: Award, label: "Certifications", value: "3+" },
    { icon: Briefcase, label: "Technologies", value: "20+" },
  ];

  return (
    <section id="about" className="py-32 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-center">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-primary-glow mx-auto mb-16" />

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-3 gap-6 mb-16"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="glass-card-strong p-6 rounded-2xl text-center hover-glow hover-lift"
                >
                  <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gradient mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              );
            })}
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-6"
            >
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a highly motivated <span className="text-primary font-semibold">Bachelor of Computer Science</span> graduate (2025)
                specializing in <span className="text-primary font-semibold">Frontend Development</span> and <span className="text-primary font-semibold">AI/ML Development</span>. My passion lies in
                creating intelligent, real-time systems that solve complex problems.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With proven expertise in designing and deploying cutting-edge solutions like
                AI-based Luggage Detection systems using <span className="text-primary font-semibold">YOLO</span> and <span className="text-primary font-semibold">OpenCV</span>, I bring both theoretical
                knowledge and practical experience to every project.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm seeking challenging opportunities in <span className="text-primary font-semibold">Software Engineering</span>, <span className="text-primary font-semibold">AI Development</span>,
                and <span className="text-primary font-semibold">Web Development</span> roles where I can leverage my skills in an innovative environment.
              </p>

              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] text-white hover-glow mt-6 transition-all duration-300"
                onClick={() => {
                  window.open("/cv (3).pdf", "_blank");
                }}
              >
                <Download className="mr-2 w-5 h-5" />
                Download CV
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="space-y-6"
            >
              {skills.map((skill, index) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-medium">{skill.name}</span>
                    <span className="text-primary font-semibold">{skill.level}%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : {}}
                      transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                      className="h-full bg-gradient-to-r from-primary to-primary-glow rounded-full relative"
                      style={{ boxShadow: "0 0 20px hsl(250 75% 60% / 0.5)" }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse-slow" />
                    </motion.div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
