import { ReactNode, useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

export const EASE_EMIL = [0.22, 1, 0.36, 1] as const;

/* ── 1. Masked Display Text Line Reveal ──────────────────────────────────── */
interface MaskedLineProps {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

export const MaskedLine = ({
  children,
  delay = 0,
  immediate = false,
  className = "",
}: MaskedLineProps) => {
  const prefersReduced = useReducedMotion();
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(wrapperRef, { once: true, amount: "some" });
  const shouldReveal = immediate || isInView;
  const hiddenState = prefersReduced ? { opacity: 0 } : { y: "105%", opacity: 0 };

  return (
    <span ref={wrapperRef} className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={hiddenState}
        animate={shouldReveal ? { y: "0%", opacity: 1 } : hiddenState}
        transition={{
          duration: prefersReduced ? 0.2 : 0.68,
          delay,
          ease: EASE_EMIL,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
};

/* ── 2. Smooth Scroll Reveal (transform + opacity only) ──────────────────── */
interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export const ScrollReveal = ({
  children,
  delay = 0,
  y = 24,
  className = "",
}: ScrollRevealProps) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: prefersReduced ? 0.2 : 0.55,
        delay,
        ease: EASE_EMIL,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ── 3. Architectural Drawing Hairline Rule ──────────────────────────────── */
interface HairlineRuleProps {
  delay?: number;
  className?: string;
}

export const HairlineRule = ({ delay = 0, className = "" }: HairlineRuleProps) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReduced ? { opacity: 0 } : { scaleX: 0 }}
      whileInView={prefersReduced ? { opacity: 1 } : { scaleX: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.7, delay, ease: EASE_EMIL }}
      style={{ transformOrigin: "left center" }}
      className={`h-px w-full bg-hairline ${className}`}
    />
  );
};

/* ── 4. Magnetic Spring Wrapper for Primary Desktop CTAs ─────────────────── */
interface MagneticWrapProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export const MagneticWrap = ({
  children,
  strength = 5,
  className = "",
}: MagneticWrapProps) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [canMagnet, setCanMagnet] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    setCanMagnet(finePointer && !prefersReduced);
  }, [prefersReduced]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canMagnet || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rawX.set(Math.max(-1, Math.min(1, relX)) * strength);
    rawY.set(Math.max(-1, Math.min(1, relY)) * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={canMagnet ? { x, y } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

/* ── 5. Architectural Interactive Signal & Systems Canvas (No Photo) ────── */
export const ArchitecturalHeroVisual = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let mouseX = 0.5;
    let mouseY = 0.5;
    let smoothMX = 0.5;
    let smoothMY = 0.5;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const nodes = [
      { label: "AI & MCP", sub: "PowerBI-Bridge · RAG", x: 0.25, y: 0.27, accent: "#1D3557" },
      { label: "Power BI · PL-300", sub: "DAX · Semantic Models", x: 0.74, y: 0.37, accent: "#B47B2B" },
      { label: "SAP S/4HANA", sub: "ABAP · OData · Fiori", x: 0.44, y: 0.75, accent: "#1D3557" },
    ];

    const edges = [
      [0, 1],
      [1, 2],
      [2, 0],
    ];

    const drawFrame = (timeMs: number) => {
      const t = prefersReduced ? 0 : timeMs * 0.001;
      smoothMX += (mouseX - smoothMX) * 0.06;
      smoothMY += (mouseY - smoothMY) * 0.06;
      const px = (smoothMX - 0.5) * 18;
      const py = (smoothMY - 0.5) * 18;

      ctx.clearRect(0, 0, width, height);

      // Subtle architectural grid
      ctx.strokeStyle = "rgba(21, 20, 18, 0.05)";
      ctx.lineWidth = 1;
      const step = 36;
      for (let gx = (px * 0.3) % step; gx < width; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = (py * 0.3) % step; gy < height; gy += step) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Concentric architectural rings centered gently around canvas core
      const cx = width * 0.5 + px * 0.45;
      const cy = height * 0.5 + py * 0.45;
      const maxR = Math.min(width, height) * 0.42;

      [0.45, 0.72, 1.0].forEach((ratio, idx) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * (idx % 2 === 0 ? 0.06 : -0.045));
        ctx.beginPath();
        ctx.setLineDash(idx === 1 ? [5, 7] : []);
        ctx.arc(0, 0, maxR * ratio, 0, Math.PI * 2);
        ctx.strokeStyle =
          idx === 1 ? "rgba(180, 123, 43, 0.24)" : "rgba(29, 53, 87, 0.12)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      });

      // Compute gently orbiting node coordinates
      const pts = nodes.map((n, i) => ({
        ...n,
        nx: n.x * width + Math.cos(t * 0.65 + i * 2.1) * 6 + px * (0.45 + i * 0.15),
        ny: n.y * height + Math.sin(t * 0.55 + i * 1.9) * 6 + py * (0.45 + i * 0.15),
      }));

      // Draw connecting lines + traveling signal pulses
      edges.forEach(([a, b], idx) => {
        const p1 = pts[a];
        const p2 = pts[b];

        ctx.beginPath();
        ctx.moveTo(p1.nx, p1.ny);
        ctx.lineTo(p2.nx, p2.ny);
        ctx.strokeStyle = "rgba(29, 53, 87, 0.2)";
        ctx.lineWidth = 1.25;
        ctx.stroke();

        // Traveling signal dot
        const progress = ((t * 0.28 + idx * 0.33) % 1 + 1) % 1;
        const sx = p1.nx + (p2.nx - p1.nx) * progress;
        const sy = p1.ny + (p2.ny - p1.ny) * progress;

        ctx.beginPath();
        ctx.arc(sx, sy, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = "#B47B2B";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(sx, sy, 7, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(180, 123, 43, 0.2)";
        ctx.fill();
      });

      // Draw nodes and crisp labels
      pts.forEach((p, idx) => {
        // Outer halo pulse
        const pulse = 1 + Math.sin(t * 2 + idx) * 0.12;
        ctx.beginPath();
        ctx.arc(p.nx, p.ny, 13 * pulse, 0, Math.PI * 2);
        ctx.fillStyle =
          p.accent === "#B47B2B"
            ? "rgba(180, 123, 43, 0.14)"
            : "rgba(29, 53, 87, 0.10)";
        ctx.fill();

        // Core pin
        ctx.beginPath();
        ctx.arc(p.nx, p.ny, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = p.accent;
        ctx.fill();

        // Floating pill label
        ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
        const labelW = ctx.measureText(p.label).width;
        ctx.font = '400 10.5px "JetBrains Mono", monospace';
        const subW = ctx.measureText(p.sub).width;
        const boxW = Math.max(labelW, subW) + 22;
        const boxH = 44;
        const bx = Math.max(12, Math.min(width - boxW - 12, p.nx - boxW / 2));
        const by = p.ny > height * 0.6 ? p.ny - boxH - 16 : p.ny + 16;

        ctx.fillStyle = "rgba(250, 249, 245, 0.94)";
        ctx.strokeStyle = "#E5E2DA";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(bx, by, boxW, boxH, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#151412";
        ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(p.label, bx + 11, by + 18);

        ctx.fillStyle = "#5C5953";
        ctx.font = '400 10.5px "JetBrains Mono", monospace';
        ctx.fillText(p.sub, bx + 11, by + 34);
      });
    };

    const tick = (now: number) => {
      if (isVisible && !prefersReduced) {
        drawFrame(now);
        animId = requestAnimationFrame(tick);
      }
    };

    const handleMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      mouseY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    };

    const handleLeave = () => {
      mouseX = 0.5;
      mouseY = 0.5;
    };

    resize();
    drawFrame(0);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !prefersReduced) {
          cancelAnimationFrame(animId);
          animId = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(animId);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const ro = new ResizeObserver(() => {
      resize();
      if (prefersReduced) drawFrame(0);
    });
    ro.observe(container);

    container.addEventListener("mousemove", handleMove);
    container.addEventListener("mouseleave", handleLeave);

    if (!prefersReduced) {
      animId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(animId);
      io.disconnect();
      ro.disconnect();
      container.removeEventListener("mousemove", handleMove);
      container.removeEventListener("mouseleave", handleLeave);
    };
  }, [prefersReduced]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, scale: 0.97, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.14, ease: EASE_EMIL }}
      className="relative h-[300px] sm:h-[340px] lg:h-[380px] w-full overflow-hidden rounded-2xl border border-hairline bg-stonewarm/75 shadow-[0_24px_48px_-28px_rgba(21,20,18,0.18)]"
    >
      <canvas ref={canvasRef} className="h-full w-full block" aria-hidden="true" />
      <div className="pointer-events-none absolute left-4 top-3.5 flex items-center gap-2 rounded-md border border-hairline bg-alabaster/90 px-2.5 py-1 text-[11px] font-mono text-[#5C5953]">
        <span className="h-1.5 w-1.5 rounded-full bg-goldaccent" />
        Interactive Systems Architecture
      </div>
    </motion.div>
  );
};

/* ── 6. Smooth CSS Kinetic Marquee Ribbon ────────────────────────────────── */
const MARQUEE_ITEMS = [
  "Power BI (PL-300)",
  "Model Context Protocol",
  "SAP S/4HANA ABAP",
  "OData & SAP Fiori",
  "Hybrid RAG Pipelines",
  "Python & FastAPI",
  "React & TypeScript",
  "Agile Project Management",
];

export const KineticMarquee = () => {
  return (
    <div
      aria-label="Core engineering disciplines"
      className="overflow-hidden border-b border-hairline bg-stonewarm/60 py-3.5"
    >
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((dup) => (
          <div key={dup} aria-hidden={dup === 1} className="flex items-center">
            {MARQUEE_ITEMS.map((item) => (
              <div key={`${dup}-${item}`} className="flex items-center">
                <span className="whitespace-nowrap px-6 font-mono text-xs font-medium text-[#5C5953]">
                  {item}
                </span>
                <span className="h-1 w-1 rounded-full bg-goldaccent" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
