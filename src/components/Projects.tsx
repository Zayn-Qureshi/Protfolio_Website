import { useState, useCallback, useRef, ReactNode } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, Github, Layers } from "lucide-react";
import {
  FLAGSHIP_PROJECTS,
  ARCHIVE_PROJECTS,
  FlagshipVideoProject,
} from "@/data/portfolio";
import { InteractiveVideoPlayer } from "./InteractiveVideoPlayer";
import { CinemaModal } from "./CinemaModal";
import { MaskedLine, ScrollReveal, HairlineRule, EASE_EMIL } from "./MotionPrimitives";

const FILTER_TABS = [
  { id: "all", label: "All Works" },
  { id: "ai", label: "AI & MCP" },
  { id: "data", label: "Data & BI" },
  { id: "web", label: "Web & NLP" },
] as const;

type FilterId = (typeof FILTER_TABS)[number]["id"];

const ParallaxVideoStage = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const rawScale = useTransform(scrollYProgress, [0, 1], [0.955, 1]);
  const rawY = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const scale = useSpring(rawScale, { stiffness: 180, damping: 28 });
  const y = useSpring(rawY, { stiffness: 180, damping: 28 });

  return (
    <motion.div
      ref={ref}
      style={prefersReduced ? undefined : { scale, y }}
      className="will-change-transform"
    >
      {children}
    </motion.div>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState<FilterId>("all");
  const [cinemaState, setCinemaState] = useState<{
    project: FlagshipVideoProject;
    initialTime: number;
    initialRate: number;
  } | null>(null);

  const [cinemaSyncBack, setCinemaSyncBack] = useState<{
    id: string;
    currentTime: number;
    playbackRate: number;
    muted: boolean;
    wasPlaying: boolean;
    nonce: number;
  } | null>(null);

  const handleOpenCinema = useCallback(
    (payload: { id: string; currentTime: number; playbackRate: number }) => {
      const found = FLAGSHIP_PROJECTS.find((p) => p.id === payload.id);
      if (!found) return;
      setCinemaState({
        project: found,
        initialTime: payload.currentTime,
        initialRate: payload.playbackRate,
      });
    },
    []
  );

  const handleCloseCinema = useCallback(
    (syncBack: {
      id: string;
      currentTime: number;
      playbackRate: number;
      muted: boolean;
      wasPlaying: boolean;
    }) => {
      setCinemaState(null);
      setCinemaSyncBack({ ...syncBack, nonce: Date.now() });
    },
    []
  );

  const visibleArchive =
    filter === "all"
      ? ARCHIVE_PROJECTS
      : ARCHIVE_PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="work" className="border-b border-hairline bg-alabaster py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-[-0.025em] text-espresso">
              <MaskedLine>Flagship Systems &amp; Architecture</MaskedLine>
            </h2>
          </div>
          <ScrollReveal delay={0.1} y={14}>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#5C5953]">
              Interactive walkthroughs of production AI tooling, hybrid semantic retrieval, and Power BI automation.
            </p>
          </ScrollReveal>
        </div>

        <HairlineRule />

        {/* 7 / 5 Asymmetric Flagship Video Spreads */}
        <div className="mt-14 space-y-20 lg:space-y-24">
          {FLAGSHIP_PROJECTS.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={project.id}
                className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
              >
                {/* 7-col Scroll-Linked Real Playable Video Stage */}
                <div className={`lg:col-span-7 ${isReversed ? "lg:order-2" : ""}`}>
                  <ParallaxVideoStage>
                    <InteractiveVideoPlayer
                      id={project.id}
                      src={project.videoSrc}
                      poster={project.posterSrc}
                      title={project.title}
                      durationHint={project.durationHint}
                      onOpenCinema={handleOpenCinema}
                      cinemaSyncState={cinemaSyncBack}
                    />
                  </ParallaxVideoStage>
                </div>

                {/* 5-col Editorial Breakdown */}
                <ScrollReveal
                  delay={0.08}
                  className={`lg:col-span-5 space-y-5 ${isReversed ? "lg:order-1" : ""}`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#8A867E]">
                    <span>{project.discipline}</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl tracking-[-0.02em] text-espresso">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-base leading-relaxed text-[#5C5953]">
                    {project.description}
                  </p>

                  <HairlineRule />

                  <ul className="space-y-2.5">
                    {project.highlights.map((item, bIdx) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.4, delay: 0.1 + bIdx * 0.06, ease: EASE_EMIL }}
                        className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#5C5953]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-goldaccent" />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-hairline bg-stonewarm px-2.5 py-1 font-mono text-[11px] text-espresso/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-5 pt-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-inknavy editorial-link"
                      >
                        <Github className="h-4 w-4" />
                        View Repository
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() =>
                        handleOpenCinema({
                          id: project.id,
                          currentTime: 0,
                          playbackRate: 1,
                        })
                      }
                      className="rounded-lg border border-hairline bg-white px-3 py-1.5 text-xs font-semibold text-espresso hover:border-espresso/30 hover:bg-stonewarm transition-colors cursor-pointer"
                    >
                      Watch in Cinema
                    </motion.button>
                  </div>
                </ScrollReveal>
              </article>
            );
          })}
        </div>

        {/* Curated Archive */}
        <div className="mt-24 pt-14 border-t border-hairline">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-serif text-3xl sm:text-4xl tracking-[-0.02em] text-espresso">
              <MaskedLine>Curated Archive</MaskedLine>
            </h3>

            {/* Filter Pills with Emil layoutId */}
            <div
              role="tablist"
              aria-label="Filter archive projects"
              className="inline-flex flex-wrap gap-1 rounded-xl border border-hairline bg-stonewarm/70 p-1"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(tab.id)}
                    className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                      isActive ? "text-alabaster" : "text-[#5C5953] hover:text-espresso"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="archive-filter"
                        transition={{ type: "spring", stiffness: 450, damping: 36 }}
                        className="absolute inset-0 rounded-lg bg-inknavy"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className="mt-9 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visibleArchive.map((project, idx) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: EASE_EMIL,
                  }}
                  className="group editorial-card-hover flex flex-col justify-between rounded-xl border border-hairline bg-stonewarm/50 p-5 hover:border-espresso/25 hover:bg-stonewarm/85"
                >
                  <div>
                    {project.image ? (
                      <div className="mb-5 aspect-[16/10] w-full overflow-hidden rounded-lg border border-hairline bg-stonewarm">
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-300 ease-emil-out group-hover:scale-[1.04]"
                        />
                      </div>
                    ) : (
                      <div className="mb-5 flex aspect-[16/10] w-full flex-col justify-between rounded-lg border border-hairline bg-alabaster p-5">
                        <div className="flex items-center justify-between text-xs text-[#8A867E]">
                          <span className="font-mono">Collaborative Filtering</span>
                          <Layers className="h-4 w-4 text-inknavy" />
                        </div>
                        <svg
                          viewBox="0 0 360 96"
                          className="w-full text-inknavy/80 transition-transform duration-300 ease-emil-out group-hover:scale-[1.02]"
                          aria-hidden="true"
                        >
                          <rect x="8" y="28" width="84" height="40" rx="6" fill="#F2F0EB" stroke="#1D3557" strokeWidth="1.2" />
                          <text x="50" y="52" textAnchor="middle" fontSize="10" fill="#151412">User Matrix</text>
                          <line x1="92" y1="48" x2="136" y2="48" stroke="#B47B2B" strokeWidth="1.4" />
                          <rect x="136" y="20" width="92" height="56" rx="6" fill="#1D3557" />
                          <text x="182" y="45" textAnchor="middle" fontSize="10" fill="#FAF9F5">Cosine</text>
                          <text x="182" y="59" textAnchor="middle" fontSize="10" fill="#FAF9F5">Similarity</text>
                          <line x1="228" y1="48" x2="268" y2="48" stroke="#B47B2B" strokeWidth="1.4" />
                          <rect x="268" y="28" width="84" height="40" rx="6" fill="#F2F0EB" stroke="#1D3557" strokeWidth="1.2" />
                          <text x="310" y="52" textAnchor="middle" fontSize="10" fill="#151412">Top-N SKUs</text>
                        </svg>
                        <div className="text-[11px] font-mono text-[#5C5953]">
                          Purchase-history affinity scoring
                        </div>
                      </div>
                    )}

                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xs text-[#8A867E]">{project.discipline}</div>
                        <h4 className="mt-1 text-lg font-semibold tracking-tight text-espresso">
                          {project.title}
                        </h4>
                      </div>
                      <a
                        href={project.liveDemo || project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-hairline bg-alabaster text-espresso/75 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-inknavy"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#5C5953]">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] text-[#5C5953]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 text-xs font-medium">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-espresso/75 hover:text-inknavy transition-colors"
                      >
                        GitHub
                      </a>
                      {project.liveDemo && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-inknavy font-semibold editorial-link"
                        >
                          Live
                        </a>
                      )}
                      {project.docker && (
                        <a
                          href={project.docker}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-espresso/75 hover:text-inknavy transition-colors"
                        >
                          Docker
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Synced Cinema Lightbox */}
      <CinemaModal
        project={cinemaState?.project || null}
        initialTime={cinemaState?.initialTime || 0}
        initialRate={cinemaState?.initialRate || 1}
        onClose={handleCloseCinema}
      />
    </section>
  );
};

export default Projects;
