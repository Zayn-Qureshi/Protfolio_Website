import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { MagneticWrap, EASE_EMIL } from "./MotionPrimitives";

const NAV_LINKS = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

const Navigation = () => {
  const [activeSection, setActiveSection] = useState<string>("work");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const scrollBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 80;
      if (scrollBottom) {
        setActiveSection("contact");
        return;
      }

      for (const link of [...NAV_LINKS].reverse()) {
        const el = document.getElementById(link.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            setActiveSection(link.id);
            return;
          }
        }
      }
      setActiveSection("work");
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigateTo = (id: string) => {
    setIsMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE_EMIL }}
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        isScrolled
          ? "bg-alabaster/90 backdrop-blur-md border-b border-hairline"
          : "bg-alabaster border-b border-hairline"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="font-serif text-xl sm:text-2xl tracking-[-0.02em] text-espresso hover:text-inknavy transition-colors duration-150"
        >
          {PROFILE.name}
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => navigateTo(link.id)}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-150 cursor-pointer ${
                  isActive ? "text-espresso" : "text-espresso/60 hover:text-espresso"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    className="absolute inset-x-3.5 bottom-1 h-[1.5px] bg-inknavy"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <MagneticWrap strength={4} className="hidden sm:inline-block">
            <motion.a
              whileTap={{ scale: 0.97 }}
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-inknavy px-4 py-2 text-xs font-semibold text-alabaster transition-colors duration-150 hover:bg-inknavy/90"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" />
            </motion.a>
          </MagneticWrap>

          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-stonewarm/60 text-espresso md:hidden active:scale-[0.97] transition-transform cursor-pointer"
          >
            {isMobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
        className="h-[1.5px] w-full bg-goldaccent/85"
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
            className="overflow-hidden border-t border-hairline bg-alabaster md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navigateTo(link.id)}
                  className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                    activeSection === link.id
                      ? "bg-stonewarm text-inknavy font-semibold"
                      : "text-espresso/75 hover:bg-stonewarm/60"
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-inknavy px-4 py-2.5 text-sm font-semibold text-alabaster"
              >
                Download Resume (PDF)
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navigation;
