import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg-new.png";
import profileImg1 from "@/assets/profile-1.jpg";
import profileImg2 from "@/assets/profile-2.png";
import profileImg3 from "@/assets/profile-3.png";
import profileImg4 from "@/assets/profile-4.png";
import profileImg5 from "@/assets/profile-5.jpg";

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [profileImg1, profileImg2, profileImg3, profileImg4, profileImg5];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/85 to-background" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 z-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary/30 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, Math.random() * window.innerHeight],
              x: [null, Math.random() * window.innerWidth],
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      {/* Content - Two Column Layout */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start">
            {/* Left Column - Content */}
            <div className="space-y-8 text-center md:text-left order-2 md:order-1 md:pl-8 lg:pl-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="inline-block mb-4"
                >
                  <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary text-sm font-medium">
                    👋 Welcome to my portfolio
                  </span>
                </motion.div>

                <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
                  Hi, I'm <br />
                  <span className="text-gradient">Muhammad Zain</span>
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-2xl md:text-3xl text-muted-foreground font-medium"
              >
                AI/ML Developer & Software Engineer
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-lg text-muted-foreground leading-relaxed max-w-xl"
              >
                Specializing in <span className="text-primary font-semibold">Front-End Development</span>,
                <span className="text-primary font-semibold"> AI/ML</span> &
                <span className="text-primary font-semibold"> Web Development</span>.
                Creating innovative solutions that merge cutting-edge technology with elegant design.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="flex flex-wrap gap-4 justify-center md:justify-start"
              >
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary-glow hover-glow text-lg px-8 transition-all duration-300"
                  onClick={() => scrollToSection("projects")}
                >
                  View Projects
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 glass-card hover-glow transition-all duration-300"
                  onClick={() => scrollToSection("contact")}
                >
                  Contact Me
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="flex gap-6 justify-center md:justify-start pt-4"
              >
                <a
                  href="https://github.com/Zayn-Qureshi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                >
                  <Github className="w-8 h-8" />
                </a>
                <a
                  href="https://www.linkedin.com/in/muhammad-zain-b0952a238/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                >
                  <Linkedin className="w-8 h-8" />
                </a>
                <a
                  href="mailto:zaynqureshi4200@gmail.com"
                  className="text-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                >
                  <Mail className="w-8 h-8" />
                </a>
              </motion.div>
            </div>

            {/* Right Column - Profile Image Slideshow */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center md:justify-end order-1 md:order-2"
            >
              <div className="relative w-80 h-80 md:w-96 md:h-96">
                {/* Glowing background effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-primary-glow/30 rounded-3xl blur-3xl" />

                {/* Profile image slideshow */}
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    src={images[currentImageIndex]}
                    alt="Muhammad Zain"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 w-full h-full object-cover rounded-3xl border-4 border-primary/50 shadow-2xl hover-glow"
                  />
                </AnimatePresence>

                {/* Decorative corner accents */}
                <div className="absolute -top-4 -left-4 w-20 h-20 border-t-4 border-l-4 border-primary rounded-tl-3xl z-10" />
                <div className="absolute -bottom-4 -right-4 w-20 h-20 border-b-4 border-r-4 border-primary rounded-br-3xl z-10" />

                {/* Navigation Dots */}
                <div className="absolute -bottom-12 left-0 right-0 flex justify-center gap-2">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentImageIndex ? "bg-primary w-6" : "bg-primary/30 hover:bg-primary/50"
                        }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        onClick={() => scrollToSection("about")}
      >
        <ChevronDown className="w-8 h-8 text-primary animate-bounce" />
      </motion.div>
    </section>
  );
};

export default Hero;
