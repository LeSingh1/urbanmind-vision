import { motion } from 'framer-motion'
import { useAIStore } from '@/stores/aiStore'
import { ZONE_ICONS } from '@/utils/colorUtils'
import { Cpu } from 'lucide-react'

export function AIPanel() {
  const { explanations, latestExplanation, isGenerating } = useAIStore()

  return (
    <div className="p-3 space-y-3">
      {isGenerating && (
        <div className="flex items-center gap-2 text-xs text-accent-blue py-1">
          <Cpu size={12} className="animate-pulse" />
          AI Copilot analyzing infrastructure...
        </div>
      )}

      {latestExplanation && (
        <motion.div
          key={latestExplanation.id}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-bg-card rounded-lg p-3 border border-accent-blue/20"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <span className="text-base">{ZONE_ICONS[latestExplanation.zone_type as keyof typeof ZONE_ICONS] ?? '🏙️'}</span>
              <span className="text-xs font-medium text-accent-blue">{latestExplanation.zone_type}</span>
            </div>
            <span className="text-xs text-text-muted font-mono">Y{latestExplanation.year}</span>
          </div>
          <p className="text-sm text-text-secondary leading-relaxed">
            {latestExplanation.explanation}
          </p>
        </motion.div>
      )}

      {explanations.length > 1 && (
        <div>
          <div className="text-xs text-text-muted mb-2">Recent decisions</div>
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {explanations.slice(1, 8).map((exp) => (
              <div key={exp.id} className="border-l-2 border-border-subtle pl-2 py-0.5">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="text-xs">{ZONE_ICONS[exp.zone_type as keyof typeof ZONE_ICONS] ?? '🏙️'}</span>
                  <span className="text-xs text-text-muted">{exp.zone_type} — Y{exp.year}</span>
                </div>
                <p className="text-xs text-text-muted leading-relaxed line-clamp-2">{exp.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {explanations.length === 0 && (
        <div className="text-center py-8">
          <div className="text-2xl mb-3">🤖</div>
          <div className="text-sm text-text-muted">
            AI Copilot will explain each infrastructure decision as the plan runs.
          </div>
          <div className="mt-2 text-xs text-text-muted opacity-60">
            Powered by Claude · Anthropic
          </div>
        </div>
      )}
    </div>
  )
}
