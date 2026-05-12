import { useMemo } from 'react'

export default function BackgroundEffect() {
  // Generate static particles for the background
  const particles = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      dur: `${Math.random() * 5 + 4}s`,
      delay: `${Math.random() * 3}s`,
    }))
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Background Noise Texture */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
        }}
      ></div>

      {/* Floating Green Particles for the entire page */}
      <style>{`
        @keyframes pageFloatParticle {
          0%,100% { transform: translateY(0px) scale(1); opacity: 0.15; }
          50%     { transform: translateY(-20px) scale(1.2); opacity: 0.4; }
        }
      `}</style>
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: 'rgba(34,197,94,0.8)',
            top: p.top,
            left: p.left,
            animation: `pageFloatParticle ${p.dur} ease-in-out infinite ${p.delay}`,
            boxShadow: '0 0 8px rgba(34,197,94,0.4)',
          }}
        />
      ))}
    </div>
  )
}
