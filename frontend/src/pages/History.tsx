import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { History } from 'lucide-react'
import { getHistory, clearHistory } from '../lib/api'
import HistoryTable from '../components/HistoryTable'
function SkeletonRow() {
  return (
    <tr className="border-b border-white/5">
      {[1, 2, 3, 4, 5].map((i) => (
        <td key={i} className="px-5 py-4">
          <div className={`skeleton h-4 ${i === 1 ? 'w-10 h-10 rounded-lg' : 'rounded w-full'}`} />
        </td>
      ))}
    </tr>
  )
}

export default function HistoryPage() {
  const queryClient = useQueryClient()

  const { data: scans, isLoading, isError } = useQuery({
    queryKey: ['history'],
    queryFn: getHistory,
    retry: 1,
  })

  const clearMutation = useMutation({
    mutationFn: clearHistory,
    onSuccess: () => {
      queryClient.setQueryData(['history'], [])
      toast.success('History cleared successfully!')
    },
    onError: (err: any) => {
      toast.error(err.message || 'Failed to clear history.')
    },
  })

  return (
    <div className="min-h-screen pt-24 px-6 pb-16 bg-background">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-4 mb-10"
        >
          <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
            <History size={22} className="text-accent" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-text-primary">Scan History</h1>
            <p className="text-text-muted mt-1">All your previous plant disease analyses</p>
          </div>
        </motion.div>

        {/* Content */}
        {isLoading ? (
          <div className="glass-card overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/5">
              <div className="skeleton h-4 w-32 rounded" />
              <div className="skeleton h-8 w-24 rounded-lg" />
            </div>
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  {['Image', 'Disease', 'Status', 'Confidence', 'Date'].map((h) => (
                    <th key={h} className="px-5 py-3 text-left">
                      <div className="skeleton h-3 w-16 rounded" />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4].map((i) => <SkeletonRow key={i} />)}
              </tbody>
            </table>
          </div>
        ) : isError ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card p-12 text-center"
          >
            <p className="text-red-400 font-medium mb-2">Failed to load history</p>
            <p className="text-text-muted text-sm">
              Make sure your backend is running at{' '}
              <code className="text-accent bg-accent/10 px-1 py-0.5 rounded text-xs">http://localhost:8000</code>
            </p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <HistoryTable
              scans={scans || []}
              onClearAll={() => clearMutation.mutate()}
              isClearing={clearMutation.isPending}
            />
          </motion.div>
        )}
      </div>
    </div>
  )
}
