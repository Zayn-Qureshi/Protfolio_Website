import { motion } from "framer-motion";
import { ArrowDownRight, FileText, Mail } from "lucide-react";
import { PROFILE, PROOF_STRIP } from "@/data/portfolio";
import {
  MaskedLine,
  MagneticWrap,
  HairlineRule,
  ArchitecturalHeroVisual,
  KineticMarquee,
  EASE_EMIL,
} from "./MotionPrimitives";

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section
        id="top"
        className="border-b border-hairline bg-alabaster lg:min-h-[calc(100svh-4.5rem)] flex flex-col justify-between"
      >
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12 pt-12 pb-12 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-14 flex-1 flex flex-col justify-between gap-12">
          {/* Top 12-Col Desktop Split */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12 my-auto">
            {/* Left 7 Cols: Masked Display Headline + Lead + Actions */}
            <div className="lg:col-span-7 space-y-7">
              <h1 className="font-serif text-[clamp(2.85rem,5.4vw,5.6rem)] leading-[1.01] tracking-[-0.028em] text-espresso">
                <MaskedLine immediate delay={0}>Engineering intelligence,</MaskedLine>
                <MaskedLine immediate delay={0.08}>
                  <em className="italic font-normal text-inknavy">analytics</em>, and enterprise
                </MaskedLine>
                <MaskedLine immediate delay={0.16}>scale.</MaskedLine>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: EASE_EMIL }}
                className="max-w-[60ch] text-base sm:text-lg leading-relaxed text-[#5C5953]"
              >
                {PROFILE.role}. Designing deterministic bridges between enterprise data ecosystems, Microsoft Power BI reporting, and modern AI architectures.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.3, ease: EASE_EMIL }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <MagneticWrap strength={5}>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => scrollToSection("work")}
                    className="inline-flex items-center gap-2 rounded-lg bg-inknavy px-5 py-3 text-sm font-semibold text-alabaster shadow-[0_12px_24px_-12px_rgba(29,53,87,0.45)] transition-colors duration-150 hover:bg-inknavy/90 cursor-pointer"
                  >
                    Explore Work
                    <ArrowDownRight className="h-4 w-4" />
                  </motion.button>
                </MagneticWrap>

                <motion.a
                  whileTap={{ scale: 0.97 }}
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-white px-5 py-3 text-sm font-medium text-espresso transition-colors duration-150 hover:border-espresso/30 hover:bg-stonewarm/60"
                >
                  <FileText className="h-4 w-4 text-inknavy" />
                  Resume
                </motion.a>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => scrollToSection("contact")}
                  className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-transparent px-4 py-3 text-sm font-medium text-[#5C5953] transition-colors duration-150 hover:border-espresso/25 hover:text-espresso cursor-pointer"
                >
                  <Mail className="h-4 w-4" />
                  Contact
                </motion.button>

                <span className="hidden xl:inline-block pl-3 text-xs text-[#8A867E]">
                  {PROFILE.location}
                </span>
              </motion.div>
            </div>

            {/* Right 5 Cols: Interactive Architectural Canvas */}
            <div className="lg:col-span-5">
              <ArchitecturalHeroVisual />
            </div>
          </div>

          {/* Bottom Architectural Hairline Proof Strip */}
          <div>
            <HairlineRule delay={0.32} />
            <div className="grid grid-cols-1 divide-y divide-hairline border-b border-hairline md:grid-cols-3 md:divide-x md:divide-y-0">
              {PROOF_STRIP.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.36 + idx * 0.07, ease: EASE_EMIL }}
                  className="py-5 md:px-6 first:md:pl-0 last:md:pr-0 transition-transform duration-200 ease-emil-out hover:-translate-y-0.5"
                >
                  <div className="text-sm font-semibold text-espresso">{item.title}</div>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#5C5953]">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <KineticMarquee />
    </>
  );
};

export default Hero;
