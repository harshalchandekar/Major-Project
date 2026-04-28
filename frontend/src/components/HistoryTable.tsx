import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Scan } from '../lib/api'
import { Leaf, CheckCircle2, AlertTriangle, Trash2, AlertCircle } from 'lucide-react'

interface HistoryTableProps {
  scans: Scan[]
  onClearAll: () => void
  isClearing: boolean
}

export default function HistoryTable({ scans, onClearAll, isClearing }: HistoryTableProps) {
  const [showConfirm, setShowConfirm] = useState(false)

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit',
    })
  }

  if (scans.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-12 sm:p-16 text-center"
      >
        <div className="w-20 h-20 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-5">
          <Leaf size={36} className="text-accent" />
        </div>
        <h3 className="text-xl font-semibold text-text-primary mb-2">No scans yet</h3>
        <p className="text-text-muted">Analyze your first plant to see history here!</p>
      </motion.div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <p className="text-text-muted text-sm">{scans.length} scan{scans.length !== 1 ? 's' : ''} recorded</p>
        <div className="relative">
          {!showConfirm ? (
            <button
              id="clear-history-btn"
              onClick={() => setShowConfirm(true)}
              className="btn-secondary text-sm py-2 px-4 text-red-400 border-red-500/20 hover:bg-red-500/10"
            >
              <Trash2 size={14} />
              Clear All
            </button>
          ) : (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-wrap items-center gap-2 glass-card p-3"
              >
                <AlertCircle size={14} className="text-red-400 flex-shrink-0" />
                <span className="text-sm text-text-muted">Are you sure?</span>
                <button
                  id="confirm-clear-btn"
                  onClick={() => { onClearAll(); setShowConfirm(false) }}
                  disabled={isClearing}
                  className="text-sm font-semibold text-red-400 hover:text-red-300 transition-colors disabled:opacity-50"
                >
                  {isClearing ? 'Clearing...' : 'Yes, delete all'}
                </button>
                <button
                  onClick={() => setShowConfirm(false)}
                  className="text-sm text-text-muted hover:text-text-primary transition-colors"
                >
                  Cancel
                </button>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Desktop Table */}
      <div className="glass-card overflow-hidden hidden sm:block">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Image</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Disease</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Status</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Confidence</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody>
              {scans.map((scan, index) => (
                <motion.tr
                  key={scan.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04 }}
                  className="border-b border-white/5 last:border-0 hover:bg-white/2 transition-colors"
                >
                  <td className="px-5 py-4">
                    {scan.image_url ? (
                      <img
                        src={scan.image_url}
                        alt={scan.disease_name}
                        className="w-12 h-12 rounded-lg object-cover border border-white/10"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                        <Leaf size={16} className="text-text-muted" />
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-text-primary text-sm">{scan.disease_name}</p>
                    <p className="text-text-muted text-xs capitalize">{scan.severity} severity</p>
                  </td>
                  <td className="px-5 py-4">
                    {scan.status === 'healthy' ? (
                      <span className="badge-healthy flex items-center gap-1 w-fit text-xs">
                        <CheckCircle2 size={10} /> Healthy
                      </span>
                    ) : (
                      <span className="badge-diseased flex items-center gap-1 w-fit text-xs">
                        <AlertTriangle size={10} /> Diseased
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <span className="font-semibold text-accent text-sm">
                      {Math.round(scan.confidence * 100)}%
                    </span>
                  </td>
                  <td className="px-5 py-4 text-text-muted text-sm whitespace-nowrap">
                    {formatDate(scan.created_at)}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card List */}
      <div className="flex flex-col gap-3 sm:hidden">
        {scans.map((scan, index) => (
          <motion.div
            key={scan.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            className="glass-card p-4 flex gap-4 items-start"
          >
            {/* Thumbnail */}
            {scan.image_url ? (
              <img
                src={scan.image_url}
                alt={scan.disease_name}
                className="w-14 h-14 rounded-xl object-cover border border-white/10 flex-shrink-0"
              />
            ) : (
              <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                <Leaf size={20} className="text-text-muted" />
              </div>
            )}
            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-text-primary text-sm truncate">{scan.disease_name}</p>
              <p className="text-text-muted text-xs capitalize mb-2">{scan.severity} severity</p>
              <div className="flex flex-wrap items-center gap-2">
                {scan.status === 'healthy' ? (
                  <span className="badge-healthy flex items-center gap-1 text-xs">
                    <CheckCircle2 size={10} /> Healthy
                  </span>
                ) : (
                  <span className="badge-diseased flex items-center gap-1 text-xs">
                    <AlertTriangle size={10} /> Diseased
                  </span>
                )}
                <span className="font-semibold text-accent text-xs">
                  {Math.round(scan.confidence * 100)}%
                </span>
              </div>
              <p className="text-text-muted text-xs mt-2">{formatDate(scan.created_at)}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
