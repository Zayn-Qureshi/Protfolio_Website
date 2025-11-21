import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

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

          <div className="grid md:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a highly motivated Bachelor of Computer Science student (graduated 2025) 
                specializing in Frontend Development,and AI/ML Development. My passion lies in 
                creating intelligent, real-time systems that solve complex problems.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With proven expertise in designing and deploying cutting-edge solutions like 
                AI-based Luggage Detection systems using YOLO and OpenCV, I bring both theoretical 
                knowledge and practical experience to every project.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm seeking challenging opportunities in Software Engineering, AI Development, 
                and Web Development roles where I can leverage my skills in an innovative environment.
              </p>

              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground hover-glow mt-6"
                onClick={() => {
                  // In a real scenario, link to actual CV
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
              transition={{ duration: 0.8, delay: 0.4 }}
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
                      transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                      className="h-full bg-gradient-to-r from-primary to-primary-glow rounded-full"
                      style={{ boxShadow: "0 0 20px hsl(250 75% 60% / 0.5)" }}
                    />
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
