import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// ── Particle dots that float around the leaf ─────────────────────────
const PARTICLES = [
    { size: 5, top: "-10px", right: "38px", dur: "5s", delay: "0s" },
    { size: 4, top: "50px", right: "-18px", dur: "7s", delay: "0.5s" },
    { size: 6, bottom: "70px", right: "-22px", dur: "4.5s", delay: "1s" },
    { size: 4, bottom: "-10px", left: "48px", dur: "6s", delay: "1.5s" },
    { size: 5, top: "90px", left: "-20px", dur: "5.5s", delay: "0.8s" },
    { size: 3, top: "180px", right: "-24px", dur: "8s", delay: "2s" },
    { size: 4, bottom: "140px", left: "-16px", dur: "6.5s", delay: "1.2s" },
    { size: 5, top: "240px", right: "40px", dur: "4.8s", delay: "0.3s" },
];

// ── Main LeafHero component ───────────────────────────────────────────
export default function LeafHero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();
    const imageY = useTransform(scrollY, [0, 500], [0, -60]);

    return (
        <>
            {/* Inject keyframe animations into the document once */}
            <style>{`
        @keyframes leafFloat {
          0%,100% { transform: translateY(0px) rotate(-1.2deg); }
          50%      { transform: translateY(-20px) rotate(1.2deg); }
        }
        @keyframes scanLine {
          0%   { top: 0%;   opacity: 1; }
          85%  { opacity: 0.8; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes floatBadge {
          0%,100% { transform: translateY(0px); }
          50%     { transform: translateY(-5px); }
        }
        @keyframes floatParticle {
          0%,100% { transform: translateY(0px) scale(1);   opacity: 0.42; }
          50%     { transform: translateY(-13px) scale(1.2); opacity: 0.75; }
        }
        @keyframes glowPulse {
          0%,100% { opacity: 0.8; transform: scale(1); }
          50%     { opacity: 1;   transform: scale(1.05); }
        }
      `}</style>

            <motion.div
                ref={containerRef}
                initial={{ opacity: 0, x: 40, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.9, ease: "easeOut", delay: 0.25 }}
                className="relative flex items-center justify-center w-full h-full"
                style={{ y: imageY }}
            >
                {/* ── Atmospheric glow ── */}
                <div
                    style={{
                        position: "absolute",
                        inset: "-50px",
                        background:
                            "radial-gradient(ellipse 62% 62% at 50% 50%, rgba(34,197,94,0.18) 0%, transparent 70%)",
                        pointerEvents: "none",
                        zIndex: 0,
                        animation: "glowPulse 4s ease-in-out infinite",
                    }}
                />

                {/* ── Floating particles ── */}
                {PARTICLES.map((p, i) => (
                    <div
                        key={i}
                        style={{
                            position: "absolute",
                            width: p.size,
                            height: p.size,
                            borderRadius: "50%",
                            background: "rgba(34,197,94,0.45)",
                            pointerEvents: "none",
                            zIndex: 1,
                            top: "top" in p ? p.top as string : undefined,
                            bottom: "bottom" in p ? p.bottom as string : undefined,
                            left: "left" in p ? p.left as string : undefined,
                            right: "right" in p ? p.right as string : undefined,
                            animation: `floatParticle ${p.dur} ease-in-out infinite ${p.delay}`,
                        }}
                    />
                ))}

                {/* ── Main image card ── */}
                <div
                    style={{
                        position: "relative",
                        width: "100%",
                        maxWidth: "360px",
                        height: "100%",
                        maxHeight: "540px",
                        borderRadius: "24px",
                        overflow: "hidden",
                        animation: "leafFloat 6s ease-in-out infinite",
                        zIndex: 2,
                        boxShadow: "0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)",
                    }}
                >
                    {/* Scan line */}
                    <div
                        style={{
                            position: "absolute",
                            left: 0, right: 0,
                            height: "2px",
                            background: "linear-gradient(90deg, transparent, rgba(34,197,94,0.9), transparent)",
                            animation: "scanLine 3.5s ease-in-out infinite",
                            zIndex: 10,
                            pointerEvents: "none",
                        }}
                    />

                    {/* Corner brackets */}
                    {[
                        { top: "12px", left: "12px", borderTop: "2px solid rgba(34,197,94,0.68)", borderLeft: "2px solid rgba(34,197,94,0.68)" },
                        { top: "12px", right: "12px", borderTop: "2px solid rgba(34,197,94,0.68)", borderRight: "2px solid rgba(34,197,94,0.68)" },
                        { bottom: "12px", left: "12px", borderBottom: "2px solid rgba(34,197,94,0.68)", borderLeft: "2px solid rgba(34,197,94,0.68)" },
                        { bottom: "12px", right: "12px", borderBottom: "2px solid rgba(34,197,94,0.68)", borderRight: "2px solid rgba(34,197,94,0.68)" },
                    ].map((s, i) => (
                        <div key={i} style={{ position: "absolute", width: "20px", height: "20px", zIndex: 8, pointerEvents: "none", ...s }} />
                    ))}

                    {/* Glass badge — bottom left */}
                    <div
                        style={{
                            position: "absolute",
                            bottom: "20px",
                            left: "16px",
                            background: "rgba(0,0,0,0.70)",
                            backdropFilter: "blur(14px)",
                            WebkitBackdropFilter: "blur(14px)",
                            border: "1px solid rgba(34,197,94,0.38)",
                            borderRadius: "999px",
                            padding: "5px 14px",
                            fontSize: "12px",
                            color: "#4ade80",
                            fontWeight: 500,
                            zIndex: 9,
                            animation: "floatBadge 3s ease-in-out infinite",
                            whiteSpace: "nowrap",
                        }}
                    >
                        ✓ AI Analyzing...
                    </div>

                    {/* Confidence badge — top right */}
                    <div
                        style={{
                            position: "absolute",
                            top: "14px",
                            right: "14px",
                            background: "rgba(0,0,0,0.68)",
                            backdropFilter: "blur(14px)",
                            WebkitBackdropFilter: "blur(14px)",
                            border: "1px solid rgba(34,197,94,0.28)",
                            borderRadius: "11px",
                            padding: "7px 12px",
                            textAlign: "center",
                            zIndex: 9,
                            animation: "floatBadge 4s ease-in-out infinite 0.6s",
                        }}
                    >
                        <span style={{ fontSize: "15px", fontWeight: 700, color: "#22c55e", display: "flex" }}>99.8%</span>
                        <span style={{ fontSize: "9px", color: "#6b6b6b", textTransform: "uppercase", letterSpacing: "0.08em" }}>Accuracy</span>
                    </div>

                    {/* Your actual leaf image */}
                    <img
                        src="/leaf.png"
                        alt="Plant leaf for AI disease detection"
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            objectPosition: "center",
                            transform: "scale(1.15)",
                            borderRadius: "24px",
                            display: "block",
                        }}
                    />
                </div>
            </motion.div>
        </>
    );
}
