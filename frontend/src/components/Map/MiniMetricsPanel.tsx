import { useSimulationStore } from '@/stores/simulationStore'

export function MiniMetricsPanel() {
  const metrics = useSimulationStore((state) => state.currentFrame?.metrics_snapshot)
  const cityHealth = Math.round(
    ((metrics?.equity_hosp_coverage ?? 61) +
     (metrics?.equity_school_access ?? 61) +
     (metrics?.mobility_transit_coverage ?? 61)) / 3
  )
  const cards = [
    ['City Health', cityHealth, '/100'],
    ['Residents', compact(metrics?.pop_total ?? 420000), ''],
    ['Transit', Math.round(metrics?.mobility_transit_coverage ?? 44), '%'],
    ['Walkability', Math.round(metrics?.mobility_walkability ?? 58), ''],
  ]
  return (
    <div style={{ position: 'absolute', right: 18, bottom: 18, zIndex: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {cards.map(([label, value, unit]) => (
        <div key={String(label)} style={{ width: 92, height: 66, border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, background: 'rgba(15,23,42,0.88)', backdropFilter: 'blur(6px)', boxShadow: '0 4px 16px rgba(0,0,0,0.4)', padding: '8px 10px', color: 'white', textAlign: 'left' }}>
          <div style={{ color: '#475569', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>{label}</div>
          <div style={{ marginTop: 2 }}>
            <strong style={{ fontSize: 19, color: label === 'City Health' ? '#34D399' : 'white' }}>{value}</strong>
            <span style={{ color: '#475569', fontSize: 11 }}>{unit}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

function compact(value: number) {
  return Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(value)
}
