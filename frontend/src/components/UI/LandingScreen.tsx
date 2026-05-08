import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useCityStore } from '@/stores/cityStore'

interface Props {
  onEnter: () => void
}

export function LandingScreen({ onEnter }: Props) {
  const cities = useCityStore((state) => state.cities)
  const selectCity = useCityStore((state) => state.selectCity)

  useEffect(() => {
    const fremon = cities.find((c) => c.id === 'fremon')
    if (fremon) selectCity(fremon)
  }, [cities, selectCity])

  const handleEnter = () => {
    const fremon = cities.find((c) => c.id === 'fremon')
    if (fremon) selectCity(fremon)
    onEnter()
  }

  return (
    <div style={{ position: 'relative', height: '100vh', overflow: 'hidden', background: '#080C14' }}>
      <AnimatedCityscape />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(8,12,20,0.7) 0%, rgba(8,12,20,0.3) 50%, rgba(8,12,20,0.88) 100%)' }} />

      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 16px', gap: 28 }}>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ textAlign: 'center', maxWidth: 640 }}>
          <Logo large />
          <p style={{ margin: '10px 0 4px', color: '#60A5FA', fontSize: 13, fontWeight: 700, letterSpacing: 2.2, textTransform: 'uppercase' }}>
            AI Infrastructure Planning Simulator
          </p>
          <h1 style={{ margin: '0 0 14px', color: 'white', fontSize: 'clamp(26px, 4.5vw, 46px)', fontWeight: 800, lineHeight: 1.18 }}>
            Test future infrastructure plans<br />
            <span style={{ color: '#34D399' }}>before cities become overcrowded.</span>
          </h1>
          <p style={{ margin: '0 0 28px', color: '#94A3B8', fontSize: 16, lineHeight: 1.65 }}>
            Visualize city growth, detect infrastructure gaps, and compare before & after outcomes — in minutes, not months.
          </p>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleEnter}
            style={{ padding: '14px 40px', background: 'linear-gradient(135deg, #2563EB, #059669)', border: 'none', borderRadius: 12, color: 'white', fontSize: 17, fontWeight: 800, cursor: 'pointer', boxShadow: '0 4px 28px rgba(37,99,235,0.45)', letterSpacing: 0.3 }}
          >
            Launch Demo — Fremon City →
          </motion.button>
          <p style={{ marginTop: 10, color: '#475569', fontSize: 13 }}>
            Demo city: Fremon · 420,000 residents · 35% projected growth
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.22 }} style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          {FEATURES.map((f) => (
            <div key={f.label} style={{ padding: '9px 16px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 17 }}>{f.icon}</span>
              <span style={{ color: '#CBD5E1', fontSize: 13, fontWeight: 600 }}>{f.label}</span>
            </div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.38 }} style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          {STEPS.map((step, i) => (
            <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', background: 'rgba(37,99,235,0.14)', border: '1px solid rgba(37,99,235,0.28)', borderRadius: 999 }}>
                <span style={{ width: 19, height: 19, borderRadius: '50%', background: '#2563EB', color: 'white', fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{i + 1}</span>
                <span style={{ color: '#93C5FD', fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap' }}>{step}</span>
              </div>
              {i < STEPS.length - 1 && <span style={{ color: '#334155', fontSize: 15 }}>→</span>}
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @keyframes skylineDrift { from { transform: translateX(0) } to { transform: translateX(-220px) } }
        @keyframes windowGlow { 0%,100% { opacity: 0.25 } 50% { opacity: 0.9 } }
      `}</style>
    </div>
  )
}

const FEATURES = [
  { icon: '🏙️', label: 'Gap Detection' },
  { icon: '🤖', label: 'AI Planning Copilot' },
  { icon: '📊', label: 'Before & After Metrics' },
  { icon: '📋', label: 'Report Export' },
  { icon: '🗺️', label: 'Live Map' },
]

const STEPS = ['Analyze Gaps', 'Apply AI Plan', 'Compare Results', 'Generate Report']

export function Logo({ large = false }: { large?: boolean }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: large ? 14 : 10, marginBottom: large ? 6 : 0 }}>
      <svg width={large ? 52 : 26} height={large ? 40 : 20} viewBox="0 0 64 48" aria-hidden="true">
        <defs>
          <linearGradient id="logo-grad-v" x1="0" x2="1">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        <path d="M5 43V25h8V11h10v32h6V18h9v25h5V6h12v37h4v4H2v-4h3z" fill="url(#logo-grad-v)" />
      </svg>
      <div style={{ textAlign: 'left' }}>
        <strong style={{ display: 'block', color: 'white', fontSize: large ? 36 : 15, fontWeight: 900, letterSpacing: -0.5, lineHeight: 1 }}>
          UrbanMind <span style={{ color: '#34D399' }}>Vision</span>
        </strong>
        {large && <span style={{ display: 'block', color: '#64748B', fontSize: 13, fontWeight: 500, marginTop: 3 }}>for growing cities</span>}
      </div>
    </div>
  )
}

function AnimatedCityscape() {
  const buildings = Array.from({ length: 52 }, (_, i) => ({ x: i * 32, h: 70 + ((i * 41) % 200), w: 20 + ((i * 11) % 26) }))
  return (
    <svg style={{ position: 'absolute', inset: 'auto 0 0 0', width: '165%', height: '55%', opacity: 0.32, animation: 'skylineDrift 65s linear infinite' }} viewBox="0 0 1664 500" preserveAspectRatio="none">
      {buildings.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={500 - b.h} width={b.w} height={b.h} fill={i % 4 === 0 ? '#0F172A' : '#1E293B'} />
          {Array.from({ length: Math.floor(b.h / 22) }, (_, j) => (
            <rect key={j} x={b.x + 5} y={500 - b.h + 8 + j * 20} width="4" height="7"
              fill={j % 2 === 0 ? '#2563EB' : '#059669'}
              style={{ animation: `windowGlow ${2.5 + (i % 3)}s ease-in-out infinite`, animationDelay: `${(i * 0.4 + j * 0.2) % 4}s` }}
            />
          ))}
        </g>
      ))}
    </svg>
  )
}
