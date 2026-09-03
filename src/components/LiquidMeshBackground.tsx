import { motion } from "framer-motion";

const LiquidMeshBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
      {/* Base warm porcelain foundation */}
      <div className="absolute inset-0 bg-[#FDFEFE]" />

      {/* ── Top-Left Radiant Liquid Wave (Electric Blue & Neon Cyan) ── */}
      <motion.div
        className="absolute -top-[15%] -left-[10%] w-[750px] h-[750px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(0, 102, 255, 0.75) 0%, rgba(6, 182, 212, 0.65) 45%, rgba(0, 240, 255, 0) 70%)",
          filter: "blur(70px)",
        }}
        animate={{
          x: [0, 90, -50, 0],
          y: [0, -60, 70, 0],
          scale: [1, 1.25, 0.9, 1],
          rotate: [0, 45, -20, 0],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* ── Top-Right Radiant Liquid Wave (Vibrant Fuchsia & Hot Pink) ── */}
      <motion.div
        className="absolute -top-[10%] -right-[15%] w-[800px] h-[800px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(236, 72, 153, 0.8) 0%, rgba(168, 85, 247, 0.7) 40%, rgba(244, 63, 94, 0) 70%)",
          filter: "blur(75px)",
        }}
        animate={{
          x: [0, -80, 50, 0],
          y: [0, 80, -50, 0],
          scale: [1, 0.9, 1.2, 1],
          rotate: [0, -40, 30, 0],
        }}
        transition={{
          duration: 19,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* ── Center Liquid Aura (Electric Indigo & Violet) ── */}
      <motion.div
        className="absolute top-[35%] left-[20%] w-[650px] h-[650px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.6) 0%, rgba(192, 132, 252, 0.5) 45%, rgba(139, 92, 246, 0) 70%)",
          filter: "blur(80px)",
        }}
        animate={{
          x: [0, 70, -60, 0],
          y: [0, -40, 60, 0],
          scale: [1, 1.15, 0.85, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* ── Bottom-Right Fluid Wave (Cyan & Deep Blue Glow) ── */}
      <motion.div
        className="absolute bottom-[5%] -right-[10%] w-[700px] h-[700px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(6, 182, 212, 0.7) 0%, rgba(37, 99, 235, 0.65) 45%, rgba(59, 130, 246, 0) 70%)",
          filter: "blur(75px)",
        }}
        animate={{
          x: [0, -60, 70, 0],
          y: [0, -70, 40, 0],
          scale: [1, 1.2, 0.95, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* ── Bottom-Left Liquid Magenta Wave ── */}
      <motion.div
        className="absolute -bottom-[10%] -left-[10%] w-[700px] h-[700px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(244, 63, 94, 0.65) 0%, rgba(168, 85, 247, 0.6) 45%, rgba(236, 72, 153, 0) 70%)",
          filter: "blur(75px)",
        }}
        animate={{
          x: [0, 50, -50, 0],
          y: [0, 50, -60, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 21,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Subtle organic noise/light dispersion layer */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(#0F172A 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />
    </div>
  );
};

export default LiquidMeshBackground;
