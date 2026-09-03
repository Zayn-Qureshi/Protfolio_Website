import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import LiquidMeshBackground from "@/components/LiquidMeshBackground";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

const Index = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen text-slate-900 selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">
      {/* Dynamic Animated Liquid Mesh Background with Vivid Organic Colors */}
      <LiquidMeshBackground />

      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />

      {/* Luxury Footer with Translucent Glass */}
      <footer className="py-12 border-t border-white/60 bg-white/70 backdrop-blur-xl">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-pink-600 flex items-center justify-center text-white font-bold text-xs shadow-md">
                MZ
              </div>
              <div className="text-left">
                <p className="font-outfit font-extrabold text-slate-900 text-sm">
                  Muhammad Zain
                </p>
                <p className="text-xs text-slate-500 font-inter">
                  Expert AI/ML Developer & Full-Stack Engineer
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-500 font-inter text-center sm:text-left">
              © {new Date().getFullYear()} Muhammad Zain. Crafted with precision & iridescent studio design.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Zayn-Qureshi"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/80 border border-slate-200/80 hover:bg-white hover:text-blue-600 shadow-2xs transition-all"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-zain-b0952a238/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/80 border border-slate-200/80 hover:bg-white hover:text-blue-600 shadow-2xs transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:zaynqureshi4200@gmail.com"
                className="p-2.5 rounded-xl bg-white/80 border border-slate-200/80 hover:bg-white hover:text-blue-600 shadow-2xs transition-all"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <button
                onClick={scrollToTop}
                className="p-2.5 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-all cursor-pointer"
                title="Back to top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
