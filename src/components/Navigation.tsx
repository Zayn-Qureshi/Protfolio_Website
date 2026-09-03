import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#");

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Journey", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = ["contact", "experience", "projects", "skills", "about"];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(`#${section}`);
            return;
          }
        }
      }
      setActiveSection("#");
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 py-4 px-4 sm:px-6 transition-all duration-300"
      >
        <div className="max-w-6xl mx-auto">
          <div
            className={`flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-300 ${isScrolled
                ? "bg-white/80 backdrop-blur-xl border border-slate-200/80 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.08)]"
                : "bg-white/50 backdrop-blur-md border border-slate-200/50"
              }`}
          >
            {/* Brand Logo */}
            <motion.a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#");
              }}
              className="flex items-center gap-2 group cursor-pointer"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-[0_4px_12px_rgba(37,99,235,0.3)]">
                MZ
              </div>
              <div className="flex flex-col">
                <span className="font-outfit font-bold text-slate-900 text-base leading-none tracking-tight">
                  Muhammad Zain
                </span>
                <span className="text-[11px] font-inter text-slate-500 font-medium">
                  AI/ML & Full-Stack
                </span>
              </div>
            </motion.a>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-1 bg-slate-100/70 p-1 rounded-xl border border-slate-200/60">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <button
                    key={link.name}
                    onClick={() => scrollToSection(link.href)}
                    className={`relative px-4 py-1.5 rounded-lg text-xs font-semibold font-inter transition-all duration-200 cursor-pointer ${isActive
                        ? "text-blue-600 font-bold"
                        : "text-slate-600 hover:text-slate-900"
                      }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="active-pill"
                        className="absolute inset-0 bg-white rounded-lg shadow-sm border border-slate-200/60"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Action: Get in Touch & CV */}
            <div className="hidden lg:flex items-center gap-3">
              <Button
                size="sm"
                variant="outline"
                className="rounded-xl border-slate-200 bg-white/80 hover:bg-slate-50 text-slate-700 text-xs font-semibold h-9 px-3.5 shadow-sm"
                onClick={() => window.open("/M.Zain Full Stack CV.pdf", "_blank")}
              >
                <FileDown className="w-3.5 h-3.5 mr-1.5 text-blue-600" />
                Resume
              </Button>
              <Button
                size="sm"
                className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-semibold h-9 px-4 shadow-[0_4px_14px_rgba(37,99,235,0.25)]"
                onClick={() => scrollToSection("#contact")}
              >
                <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                Hire Me
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-slate-700 hover:bg-slate-100 rounded-xl"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div
              className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="absolute right-0 top-0 bottom-0 w-72 bg-white/95 backdrop-blur-2xl p-6 flex flex-col justify-between shadow-2xl border-l border-slate-200"
            >
              <div className="space-y-6 pt-12">
                <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xs">
                    MZ
                  </div>
                  <span className="font-outfit font-bold text-slate-900">
                    Muhammad Zain
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <button
                      key={link.name}
                      onClick={() => scrollToSection(link.href)}
                      className={`text-left px-4 py-2.5 rounded-xl font-outfit text-base font-semibold transition-all ${activeSection === link.href
                          ? "bg-blue-50 text-blue-600"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                    >
                      {link.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t border-slate-100">
                <Button
                  className="w-full bg-blue-600 text-white rounded-xl text-sm font-semibold h-11"
                  onClick={() => scrollToSection("#contact")}
                >
                  Contact Me
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-slate-200 text-slate-700 rounded-xl text-sm font-semibold h-11"
                  onClick={() => window.open("/M.Zain Full Stack CV.pdf", "_blank")}
                >
                  <FileDown className="w-4 h-4 mr-2 text-blue-600" />
                  Download CV
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
