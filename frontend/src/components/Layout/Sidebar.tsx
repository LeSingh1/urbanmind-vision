import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, ChevronDown, ChevronRight, Cpu, FileText, BarChart3, Zap } from 'lucide-react'
import { useCityStore } from '@/stores/cityStore'
import { useSimulation } from '@/hooks/useSimulation'

// ── Fremon demo constants ──────────────────────────────────────────────────
const FREMON = {
  population: 420_000,
  growthPct: 35,
  cityHealthBefore: 61,
  cityHealthAfter: 82,
  residentsServed: 74_000,
  gapsFixed: 5,
  planCostM: 137,
  fifteenMinScoreBefore: 48,
  fifteenMinScoreAfter: 71,
  gaps: [
    { id: 'south-clinic', label: 'South Emergency Gap Clinic', type: 'Healthcare', priority: 'Critical', cost: '$28M', impact: '+12 City Health', icon: '🏥' },
    { id: 'east-transit', label: 'East Transit Bus Extension', type: 'Transit', priority: 'High', cost: '$19M', impact: '+8 City Health', icon: '🚌' },
    { id: 'west-park', label: 'West Community Park', type: 'Green Space', priority: 'High', cost: '$11M', impact: '+6 City Health', icon: '🌳' },
    { id: 'north-school', label: 'North District School', type: 'Education', priority: 'Medium', cost: '$34M', impact: '+5 City Health', icon: '🏫' },
    { id: 'mid-housing', label: 'Mid-City Affordable Housing', type: 'Housing', priority: 'Medium', cost: '$45M', impact: '+3 City Health', icon: '🏘️' },
  ],
}

type DemoStep = 'idle' | 'analyzed' | 'planned' | 'compared' | 'reported'

export function Sidebar({ wsSend }: { wsSend: (payload: unknown) => void }) {
  const city = useCityStore((state) => state.selectedCity)
  const [demoStep, setDemoStep] = useState<DemoStep>('idle')
  const [reportOpen, setReportOpen] = useState(false)
  const { start } = useSimulation()

  const cityHealth = demoStep === 'planned' || demoStep === 'compared' || demoStep === 'reported'
    ? FREMON.cityHealthAfter
    : FREMON.cityHealthBefore

  const fifteenMin = demoStep === 'planned' || demoStep === 'compared' || demoStep === 'reported'
    ? FREMON.fifteenMinScoreAfter
    : FREMON.fifteenMinScoreBefore

  const handleAnalyze = () => {
    wsSend({ type: 'ANALYZE_GAPS' })
    setDemoStep('analyzed')
  }

  const handleApplyPlan = () => {
    try { start(city?.id ?? 'fremon', 'balanced') } catch (_) { /* offline fallback */ }
    setDemoStep('planned')
  }

  const handleCompare = () => setDemoStep('compared')
  const handleReport = () => { setDemoStep('reported'); setReportOpen(true) }

  return (
    <aside style={{ position: 'fixed', left: 0, top: 56, width: 320, height: 'calc(100vh - 120px)', zIndex: 40, background: 'var(--color-bg-sidebar)', overflowY: 'auto', borderRight: '1px solid var(--color-border-subtle)', padding: 16 }}>

      {/* City header */}
      <section style={{ paddingBottom: 16, borderBottom: '1px solid var(--color-border-subtle)', marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <div style={{ width: 48, height: 48, borderRadius: 10, background: 'linear-gradient(135deg, #1E3A5F, #0D4429)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>🏙️</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={{ margin: 0, color: 'white', fontSize: 17, fontWeight: 800 }}>{city?.name ?? 'Fremon'}</h2>
            <p style={{ margin: '2px 0', color: '#64748B', fontSize: 12 }}>United States · Demo City</p>
            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <Tag color="#3B82F6">420K residents</Tag>
              <Tag color="#EF4444">+35% growth</Tag>
            </div>
          </div>
        </div>
        <p style={{ margin: '10px 0 0', color: '#64748B', fontSize: 12, lineHeight: 1.5 }}>
          Rapid growth strains clinics, schools, transit, green space, and housing. AI detected 5 critical gaps.
        </p>
      </section>

      {/* Dashboard cards */}
      <section style={{ marginBottom: 16 }}>
        <SectionLabel>City Dashboard</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 8 }}>
          <DashCard
            label="City Health"
            value={cityHealth}
            unit="/100"
            color={cityHealth > 70 ? '#10B981' : '#F59E0B'}
            delta={demoStep !== 'idle' ? `+${FREMON.cityHealthAfter - FREMON.cityHealthBefore}` : undefined}
            icon="❤️"
          />
          <DashCard
            label="Residents Served"
            value={demoStep === 'planned' || demoStep === 'compared' || demoStep === 'reported' ? '74K' : '—'}
            unit=" new"
            color="#60A5FA"
            icon="👥"
          />
          <DashCard
            label="Service Gaps Fixed"
            value={demoStep === 'planned' || demoStep === 'compared' || demoStep === 'reported' ? FREMON.gapsFixed : 0}
            unit=" of 5"
            color="#34D399"
            icon="✅"
          />
          <DashCard
            label="Plan Cost Est."
            value={demoStep === 'planned' || demoStep === 'compared' || demoStep === 'reported' ? '$137M' : '—'}
            unit=""
            color="#A78BFA"
            icon="💰"
          />
          <DashCard
            label="15-Min Score"
            value={fifteenMin}
            unit="/100"
            color={fifteenMin > 60 ? '#34D399' : '#F59E0B'}
            delta={demoStep !== 'idle' ? `+${FREMON.fifteenMinScoreAfter - FREMON.fifteenMinScoreBefore}` : undefined}
            icon="🕐"
            fullWidth
          />
        </div>
      </section>

      {/* Demo flow */}
      <section style={{ marginBottom: 16 }}>
        <SectionLabel>Demo Flow</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
          <FlowStep
            num={1}
            label="Analyze Infrastructure Gaps"
            done={demoStep !== 'idle'}
            active={demoStep === 'idle'}
            onClick={handleAnalyze}
            icon={<BarChart3 size={14} />}
          />
          <FlowStep
            num={2}
            label="Apply AI Plan"
            done={demoStep === 'planned' || demoStep === 'compared' || demoStep === 'reported'}
            active={demoStep === 'analyzed'}
            disabled={demoStep === 'idle'}
            onClick={handleApplyPlan}
            icon={<Cpu size={14} />}
          />
          <FlowStep
            num={3}
            label="Compare Results"
            done={demoStep === 'compared' || demoStep === 'reported'}
            active={demoStep === 'planned'}
            disabled={demoStep === 'idle' || demoStep === 'analyzed'}
            onClick={handleCompare}
            icon={<Zap size={14} />}
          />
          <FlowStep
            num={4}
            label="Generate Planning Report"
            done={demoStep === 'reported'}
            active={demoStep === 'compared'}
            disabled={demoStep !== 'compared'}
            onClick={handleReport}
            icon={<FileText size={14} />}
          />
        </div>
      </section>

      {/* Gap analysis results */}
      <AnimatePresence>
        {demoStep !== 'idle' && (
          <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 16 }}>
            <SectionLabel>Detected Infrastructure Gaps</SectionLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
              {FREMON.gaps.map((gap, i) => (
                <GapCard
                  key={gap.id}
                  gap={gap}
                  applied={demoStep === 'planned' || demoStep === 'compared' || demoStep === 'reported'}
                  highlight={i === 0}
                />
              ))}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Vision Summary panel */}
      <AnimatePresence>
        {(demoStep === 'planned' || demoStep === 'compared' || demoStep === 'reported') && (
          <motion.section initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} style={{ marginBottom: 16, padding: 14, background: 'linear-gradient(135deg, rgba(37,99,235,0.18), rgba(5,150,105,0.14))', border: '1px solid rgba(52,211,153,0.3)', borderRadius: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <CheckCircle2 size={16} color="#34D399" />
              <strong style={{ color: '#34D399', fontSize: 12, fontWeight: 800, letterSpacing: 0.5, textTransform: 'uppercase' }}>Vision Summary</strong>
            </div>
            <p style={{ margin: 0, color: '#CBD5E1', fontSize: 13, lineHeight: 1.6 }}>
              UrbanMind Vision created a future infrastructure plan for <strong style={{ color: 'white' }}>Fremon</strong> that improves City Health from <strong style={{ color: '#F59E0B' }}>61</strong> to <strong style={{ color: '#10B981' }}>82</strong>, serves <strong style={{ color: 'white' }}>74,000 residents</strong>, fixes <strong style={{ color: 'white' }}>5 service gaps</strong>, and costs an estimated <strong style={{ color: '#A78BFA' }}>$137M</strong>.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginTop: 10 }}>
              <MiniStat label="Health" before={61} after={82} />
              <MiniStat label="15-Min Score" before={48} after={71} />
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Before / After metrics */}
      <AnimatePresence>
        {demoStep === 'compared' || demoStep === 'reported' ? (
          <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 16 }}>
            <SectionLabel>Before & After Metrics</SectionLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
              {BEFORE_AFTER.map((row) => <BeforeAfterRow key={row.label} {...row} />)}
            </div>
          </motion.section>
        ) : null}
      </AnimatePresence>

      {/* Who uses this */}
      <CollapsibleSection title="Who Uses UrbanMind Vision?">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {WHO_USES.map((u) => (
            <div key={u.label} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', background: 'var(--color-bg-panel)', borderRadius: 8, border: '1px solid var(--color-border-subtle)' }}>
              <span style={{ fontSize: 16 }}>{u.icon}</span>
              <span style={{ color: '#CBD5E1', fontSize: 13 }}>{u.label}</span>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* Why it matters */}
      <CollapsibleSection title="Why It Matters">
        <p style={{ margin: 0, color: '#94A3B8', fontSize: 13, lineHeight: 1.6 }}>
          UrbanMind Vision helps teams compare infrastructure decisions early, before expensive planning studies, zoning meetings, or construction commitments.
        </p>
      </CollapsibleSection>

      {/* Report modal */}
      <AnimatePresence>
        {reportOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(8,12,20,0.88)', backdropFilter: 'blur(6px)', overflow: 'auto', padding: 24, display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}
            onClick={() => setReportOpen(false)}
          >
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              style={{ width: 'min(680px, 100%)', background: '#0F172A', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: '28px 32px', color: 'white' }}
            >
              <PlanningReport onClose={() => setReportOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  )
}

// ── Sub-components ──────────────────────────────────────────────────────────

function Tag({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <span style={{ padding: '2px 8px', borderRadius: 999, fontSize: 11, fontWeight: 700, background: color + '22', color, border: `1px solid ${color}44` }}>
      {children}
    </span>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p style={{ margin: 0, color: '#475569', fontSize: 10, fontWeight: 800, letterSpacing: 1.4, textTransform: 'uppercase' }}>{children}</p>
}

function DashCard({ label, value, unit, color, delta, icon, fullWidth }: {
  label: string; value: number | string; unit: string; color: string; delta?: string; icon: string; fullWidth?: boolean
}) {
  return (
    <div style={{ padding: '10px 12px', background: 'var(--color-bg-panel)', border: `1px solid ${color}28`, borderRadius: 10, gridColumn: fullWidth ? '1 / -1' : undefined, display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ fontSize: 20 }}>{icon}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ color: '#475569', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>{label}</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
          <strong style={{ color, fontSize: 20, fontWeight: 800 }}>{value}</strong>
          {unit && <span style={{ color: '#475569', fontSize: 12 }}>{unit}</span>}
          {delta && <span style={{ color: '#10B981', fontSize: 12, fontWeight: 700 }}>{delta}</span>}
        </div>
      </div>
    </div>
  )
}

function FlowStep({ num, label, done, active, disabled, onClick, icon }: {
  num: number; label: string; done: boolean; active: boolean; disabled?: boolean; onClick: () => void; icon: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || done}
      style={{
        display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px',
        background: done ? 'rgba(16,185,129,0.1)' : active ? 'rgba(37,99,235,0.18)' : 'var(--color-bg-panel)',
        border: `1px solid ${done ? '#10B98144' : active ? '#3B82F6' : 'var(--color-border-subtle)'}`,
        borderRadius: 10, cursor: disabled || done ? 'default' : 'pointer', width: '100%', textAlign: 'left',
        opacity: disabled ? 0.45 : 1, transition: 'all 0.2s',
      }}
    >
      <div style={{ width: 24, height: 24, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, background: done ? '#10B981' : active ? '#2563EB' : 'var(--color-bg-card)', color: done || active ? 'white' : '#475569', fontWeight: 800, fontSize: 12 }}>
        {done ? '✓' : num}
      </div>
      <span style={{ color: done ? '#34D399' : active ? 'white' : '#94A3B8', fontSize: 13, fontWeight: active ? 700 : 500, flex: 1 }}>{label}</span>
      <span style={{ color: done ? '#34D399' : active ? '#60A5FA' : '#334155' }}>{icon}</span>
    </button>
  )
}

function GapCard({ gap, applied, highlight }: { gap: typeof FREMON.gaps[0]; applied: boolean; highlight: boolean }) {
  return (
    <div style={{ padding: '9px 12px', background: applied ? 'rgba(16,185,129,0.07)' : 'var(--color-bg-panel)', border: `1px solid ${highlight && !applied ? '#EF444444' : applied ? '#10B98130' : 'var(--color-border-subtle)'}`, borderRadius: 9 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ fontSize: 16 }}>{gap.icon}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ color: applied ? '#34D399' : 'white', fontSize: 12, fontWeight: 700, lineHeight: 1.2 }}>{gap.label}</div>
          <div style={{ color: '#475569', fontSize: 11, marginTop: 2 }}>{gap.type} · {gap.cost} · <span style={{ color: applied ? '#34D399' : '#F59E0B' }}>{gap.impact}</span></div>
        </div>
        {applied && <CheckCircle2 size={14} color="#10B981" style={{ flexShrink: 0 }} />}
        {!applied && highlight && <span style={{ fontSize: 10, fontWeight: 800, color: '#EF4444', background: '#EF444420', padding: '2px 6px', borderRadius: 999, flexShrink: 0 }}>CRITICAL</span>}
      </div>
    </div>
  )
}

function MiniStat({ label, before, after }: { label: string; before: number; after: number }) {
  return (
    <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: 8, padding: '6px 10px' }}>
      <div style={{ color: '#475569', fontSize: 10, fontWeight: 700, textTransform: 'uppercase' }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
        <span style={{ color: '#F59E0B', fontSize: 15, fontWeight: 800 }}>{before}</span>
        <span style={{ color: '#475569' }}>→</span>
        <span style={{ color: '#34D399', fontSize: 15, fontWeight: 800 }}>{after}</span>
      </div>
    </div>
  )
}

const BEFORE_AFTER = [
  { label: 'City Health Score', before: 61, after: 82, unit: '/100' },
  { label: 'Healthcare Coverage', before: '52%', after: '81%', unit: '' },
  { label: 'Transit Access', before: '44%', after: '67%', unit: '' },
  { label: 'Green Space Access', before: '31%', after: '54%', unit: '' },
  { label: '15-Minute City Score', before: 48, after: 71, unit: '/100' },
  { label: 'Residents Served', before: '0', after: '74,000', unit: '' },
]

function BeforeAfterRow({ label, before, after, unit }: { label: string; before: number | string; after: number | string; unit: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 10px', background: 'var(--color-bg-panel)', borderRadius: 8, border: '1px solid var(--color-border-subtle)' }}>
      <span style={{ color: '#64748B', fontSize: 12 }}>{label}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ color: '#F59E0B', fontWeight: 700, fontSize: 13 }}>{before}{unit}</span>
        <span style={{ color: '#334155' }}>→</span>
        <span style={{ color: '#10B981', fontWeight: 700, fontSize: 13 }}>{after}{unit}</span>
      </div>
    </div>
  )
}

function CollapsibleSection({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <section style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: 12, marginTop: 12, marginBottom: 4 }}>
      <button onClick={() => setOpen(!open)} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: 0, background: 'transparent', color: '#64748B', fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1.1, padding: 0, cursor: 'pointer' }}>
        {title}
        {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden', paddingTop: 10 }}>
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

const WHO_USES = [
  { icon: '🏛️', label: 'City planning teams' },
  { icon: '🏗️', label: 'Real estate developers' },
  { icon: '🏫', label: 'School districts' },
  { icon: '🚌', label: 'Transit agencies' },
  { icon: '🤝', label: 'Community organizations' },
]

// ── Planning Report Modal ───────────────────────────────────────────────────

function PlanningReport({ onClose }: { onClose: () => void }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div>
          <div style={{ color: '#34D399', fontSize: 11, fontWeight: 800, letterSpacing: 1.8, textTransform: 'uppercase', marginBottom: 4 }}>UrbanMind Vision · Planning Report</div>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 900 }}>Fremon City Infrastructure Plan</h2>
          <p style={{ margin: '4px 0 0', color: '#64748B', fontSize: 13 }}>10-Year Forecast · AI-Generated · Draft</p>
        </div>
        <button onClick={onClose} style={{ background: 'transparent', border: '1px solid #1E293B', borderRadius: 8, color: '#64748B', padding: '6px 12px', cursor: 'pointer', fontSize: 13 }}>Close</button>
      </div>

      <ReportSection title="Executive Summary">
        <p>Fremon is a growing city of 420,000 residents projected to grow 35% over the next decade. UrbanMind Vision identified 5 critical infrastructure gaps and generated an AI-recommended plan to address them. The plan improves City Health from 61 to 82, serves 74,000 additional residents, and costs an estimated $137M — avoiding an estimated $420M in future reactive infrastructure spending.</p>
      </ReportSection>

      <ReportSection title="City Growth Forecast">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          {[['Current Population', '420,000'], ['Projected (10yr)', '567,000'], ['Growth Rate', '+35%']].map(([l, v]) => (
            <div key={l} style={{ background: '#1E293B', borderRadius: 8, padding: '10px 12px' }}>
              <div style={{ color: '#64748B', fontSize: 10, fontWeight: 700, textTransform: 'uppercase' }}>{l}</div>
              <div style={{ color: 'white', fontSize: 18, fontWeight: 800, marginTop: 4 }}>{v}</div>
            </div>
          ))}
        </div>
      </ReportSection>

      <ReportSection title="Current Infrastructure Gaps">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {FREMON.gaps.map((g) => (
            <div key={g.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 10px', background: '#1E293B', borderRadius: 8 }}>
              <span>{g.icon}</span>
              <span style={{ flex: 1, fontSize: 13, color: '#CBD5E1' }}>{g.label}</span>
              <span style={{ fontSize: 11, color: '#F59E0B', background: '#F59E0B18', padding: '2px 8px', borderRadius: 999 }}>{g.priority}</span>
            </div>
          ))}
        </div>
      </ReportSection>

      <ReportSection title="AI Recommended Plan">
        <p>The AI copilot prioritized the South Emergency Gap Clinic as the highest-impact intervention, followed by the East Transit Bus Extension and West Community Park. All 5 gaps are addressed within a single coordinated investment plan phased over 3 years.</p>
      </ReportSection>

      <ReportSection title="Before & After Metrics">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {BEFORE_AFTER.map((r) => (
            <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 10px', background: '#1E293B', borderRadius: 6 }}>
              <span style={{ color: '#64748B', fontSize: 12 }}>{r.label}</span>
              <span style={{ fontSize: 12 }}><span style={{ color: '#F59E0B', fontWeight: 700 }}>{r.before}{r.unit}</span> → <span style={{ color: '#10B981', fontWeight: 700 }}>{r.after}{r.unit}</span></span>
            </div>
          ))}
        </div>
      </ReportSection>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 16 }}>
        <ReportSection title="Estimated Cost">
          <div style={{ fontSize: 28, fontWeight: 900, color: '#A78BFA' }}>$137M</div>
          <p style={{ color: '#64748B', fontSize: 12, margin: '4px 0 0' }}>Phased over 3 years. Avoids est. $420M reactive spend.</p>
        </ReportSection>
        <ReportSection title="Residents Served">
          <div style={{ fontSize: 28, fontWeight: 900, color: '#34D399' }}>74,000</div>
          <p style={{ color: '#64748B', fontSize: 12, margin: '4px 0 0' }}>New residents gaining access to improved services.</p>
        </ReportSection>
      </div>

      <ReportSection title="Assumptions">
        <ul style={{ margin: 0, paddingLeft: 18, color: '#64748B', fontSize: 12, lineHeight: 1.8 }}>
          <li>Population growth of 3.5% per year based on regional trends</li>
          <li>Infrastructure costs indexed to 2025 construction rates</li>
          <li>15-Minute City model using 800m walkshed standard</li>
          <li>City Health score composite of 12 weighted indicators</li>
        </ul>
      </ReportSection>

      <ReportSection title="Next Steps">
        <ol style={{ margin: 0, paddingLeft: 18, color: '#CBD5E1', fontSize: 13, lineHeight: 1.8 }}>
          <li>Present AI plan to Fremon City Planning Commission</li>
          <li>Commission environmental impact study for South Clinic site</li>
          <li>Issue RFP for East Transit Bus Extension design</li>
          <li>Secure state infrastructure grant funding ($68M eligible)</li>
          <li>Begin phased construction starting Q3 2026</li>
        </ol>
      </ReportSection>

      <div style={{ marginTop: 20, padding: '12px 16px', background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: 10, color: '#93C5FD', fontSize: 12, textAlign: 'center' }}>
        Generated by <strong>UrbanMind Vision</strong> · AI Infrastructure Planning Simulator · Build Your Vision Hackathon 2025
      </div>
    </div>
  )
}

function ReportSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 16, borderTop: '1px solid #1E293B', paddingTop: 14 }}>
      <h3 style={{ margin: '0 0 8px', color: '#60A5FA', fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1.2 }}>{title}</h3>
      <div style={{ color: '#CBD5E1', fontSize: 13, lineHeight: 1.6 }}>{children}</div>
    </div>
  )
}
