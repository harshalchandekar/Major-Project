import { motion } from 'framer-motion'
import type { PredictResponse } from '../lib/api'
import { CheckCircle2, AlertTriangle, TrendingUp, Shield, Stethoscope, Leaf, ChevronRight } from 'lucide-react'

interface ResultCardProps {
  result: PredictResponse
}

function SeverityBadge({ severity }: { severity: string }) {
  const classes: Record<string, string> = {
    low: 'severity-low',
    medium: 'severity-medium',
    high: 'severity-high',
    unknown: 'severity-medium',
  }
  return (
    <span className={classes[severity] || 'severity-medium'}>
      {severity.toUpperCase()} SEVERITY
    </span>
  )
}

export default function ResultCard({ result }: ResultCardProps) {
  const isHealthy = result.status === 'healthy'
  const confidencePct = Math.round(result.confidence * 100)

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="flex flex-col gap-6"
    >
      {/* Status + Disease Name */}
      <div>
        <div className="flex items-center gap-3 mb-3">
          {isHealthy ? (
            <span className="badge-healthy flex items-center gap-1">
              <CheckCircle2 size={12} />
              HEALTHY
            </span>
          ) : (
            <span className="badge-diseased flex items-center gap-1">
              <AlertTriangle size={12} />
              DISEASED
            </span>
          )}
          <SeverityBadge severity={result.severity} />
        </div>
        <h1 className="text-3xl font-bold text-text-primary tracking-tight leading-tight">
          {result.disease_name}
        </h1>
      </div>

      {/* Confidence */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <TrendingUp size={16} className="text-accent" />
            <span className="text-sm font-medium text-text-muted">Confidence Score</span>
          </div>
          <span className="text-xl font-bold text-accent">{confidencePct}%</span>
        </div>
        <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${confidencePct}%` }}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
            className="h-2 rounded-full"
            style={{ background: 'linear-gradient(90deg, #16a34a, #22c55e)' }}
          />
        </div>
      </div>

      {/* Description */}
      <p className="text-text-muted leading-relaxed">{result.description}</p>

      <div className="w-full h-px bg-white/5" />

      {/* Symptoms */}
      {result.symptoms?.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Stethoscope size={16} className="text-accent" />
            <h3 className="font-semibold text-text-primary">Symptoms</h3>
          </div>
          <ul className="flex flex-col gap-2">
            {result.symptoms.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-text-muted">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Treatment */}
      {result.treatment?.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Shield size={16} className="text-yellow-500" />
            <h3 className="font-semibold text-text-primary">Treatment Steps</h3>
          </div>
          <ol className="flex flex-col gap-2">
            {result.treatment.map((t, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-text-muted">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 text-xs font-bold flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                {t}
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Prevention */}
      {result.prevention?.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Leaf size={16} className="text-accent" />
            <h3 className="font-semibold text-text-primary">Prevention Tips</h3>
          </div>
          <ul className="flex flex-col gap-2">
            {result.prevention.map((p, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-text-muted">
                <ChevronRight size={14} className="text-accent mt-0.5 flex-shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  )
}
