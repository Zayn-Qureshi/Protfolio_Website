import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { ChevronDown, Award } from "lucide-react";
import { EXPERIENCE, CERTIFICATIONS, SKILL_GROUPS } from "@/data/portfolio";
import { MaskedLine, ScrollReveal, EASE_EMIL } from "./MotionPrimitives";

const Experience = () => {
  const [expandedId, setExpandedId] = useState<string>("tmc");
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 55%"],
  });
  const spineScale = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="border-b border-hairline bg-alabaster py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left 7 Cols: Career & Education Ledger with Animated Scroll Spine */}
          <div className="lg:col-span-7">
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-[-0.025em] text-espresso">
              <MaskedLine>Experience</MaskedLine>
            </h2>
            <ScrollReveal delay={0.08} y={12}>
              <p className="mt-2 text-sm sm:text-base text-[#5C5953]">
                Roles across SAP S/4HANA engineering, Power BI analytics, and software automation.
              </p>
            </ScrollReveal>

            <div ref={timelineRef} className="relative mt-9 pl-5 sm:pl-7">
              {/* Background Track */}
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-0 top-2 w-px bg-hairline"
              />
              {/* Animated Scroll-Linked Spine */}
              <motion.div
                aria-hidden="true"
                style={{ scaleY: spineScale, transformOrigin: "top center" }}
                className="absolute bottom-2 left-0 top-2 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-inknavy via-inknavy to-goldaccent"
              />

              <div className="divide-y divide-hairline border-t border-b border-hairline">
                {EXPERIENCE.map((item, idx) => {
                  const isOpen = expandedId === item.id;
                  return (
                    <ScrollReveal key={item.id} delay={idx * 0.05} y={16} className="relative py-5">
                      {/* Spine Anchor Dot */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[24px] sm:-left-[32px] top-7 h-2.5 w-2.5 rounded-full border-2 border-alabaster transition-colors duration-200 ${
                          isOpen ? "bg-goldaccent scale-110" : "bg-inknavy"
                        }`}
                      />

                      <button
                        type="button"
                        onClick={() => setExpandedId(isOpen ? "" : item.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-start justify-between gap-4 text-left cursor-pointer group rounded-lg px-2 py-1 -mx-2 transition-colors hover:bg-stonewarm/50"
                      >
                        <div className="space-y-0.5">
                          <div className="text-base sm:text-lg font-semibold text-espresso group-hover:text-inknavy transition-colors duration-150">
                            {item.organization}
                          </div>
                          <div className="text-sm text-[#5C5953]">
                            {item.role} · <span className="text-[#8A867E]">{item.location}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0 pt-0.5">
                          <span className="font-mono text-xs tabular-nums text-[#5C5953]">
                            {item.period}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 text-[#8A867E] transition-transform duration-200 ease-emil-out ${
                              isOpen ? "rotate-180 text-inknavy" : ""
                            }`}
                          />
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.24, ease: EASE_EMIL }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-3.5 space-y-2 pl-0.5">
                              {item.bullets.map((bullet) => (
                                <li
                                  key={bullet}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#5C5953]"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-inknavy" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Sticky Verified Certifications & Technical Disciplines */}
          <div
            id="credentials"
            className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start space-y-10"
          >
            <div>
              <h2 className="font-serif text-4xl sm:text-5xl tracking-[-0.025em] text-espresso">
                <MaskedLine>Verified Certifications</MaskedLine>
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {CERTIFICATIONS.map((cert, idx) => (
                  <ScrollReveal key={cert.id} delay={0.05 + idx * 0.05} y={14}>
                    <div className="editorial-card-hover h-full rounded-xl border border-hairline bg-stonewarm p-4 hover:border-espresso/25">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-xs font-semibold ${
                            cert.featured ? "text-goldaccent" : "text-inknavy"
                          }`}
                        >
                          {cert.issuer}
                        </span>
                        <Award
                          className={`h-3.5 w-3.5 ${
                            cert.featured ? "text-goldaccent" : "text-[#8A867E]"
                          }`}
                        />
                      </div>
                      <h3 className="mt-1.5 text-sm font-semibold leading-snug text-espresso">
                        {cert.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5C5953]">
                        {cert.detail}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold tracking-tight text-espresso">
                Technical Disciplines
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {SKILL_GROUPS.map((group, idx) => (
                  <ScrollReveal key={group.id} delay={0.08 + idx * 0.05} y={12}>
                    <div className="editorial-card-hover h-full rounded-xl border border-hairline bg-white/80 p-4 hover:border-espresso/20">
                      <div className="text-xs font-semibold text-inknavy">{group.domain}</div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5C5953]">
                        {group.items.join(", ")}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
