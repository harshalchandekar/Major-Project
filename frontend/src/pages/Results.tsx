import { useLocation, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ScanSearch, History, ArrowLeft, ImageOff } from 'lucide-react'
import ResultCard from '../components/ResultCard'
import type { PredictResponse } from '../lib/api'

export default function Results() {
  const location = useLocation()
  const navigate = useNavigate()

  const result: PredictResponse | undefined = location.state?.result
  const previewUrl: string | undefined = location.state?.previewUrl

  // If no result data, redirect back
  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 pt-24">
        <div className="text-center glass-card p-12 max-w-md w-full">
          <ImageOff size={48} className="text-text-muted mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-text-primary mb-3">No Results Found</h2>
          <p className="text-text-muted mb-6">Please analyze a plant first to see results here.</p>
          <Link to="/analyze" className="btn-primary">
            <ScanSearch size={16} />
            Go to Analyze
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 px-6 pb-20 bg-background">
      <div className="max-w-5xl mx-auto">
        {/* Back */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-text-muted text-sm hover:text-text-primary transition-colors mb-8 group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back
        </motion.button>

        {/* Page title */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-text-primary mb-8"
        >
          Analysis Result
        </motion.h1>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-card overflow-hidden"
          >
            <div className="p-4 border-b border-white/5">
              <p className="text-sm font-medium text-text-muted">Scanned Leaf</p>
            </div>
            <div className="p-4">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Analyzed leaf"
                  className="w-full rounded-xl object-cover"
                  style={{ maxHeight: '400px' }}
                />
              ) : result.image_url ? (
                <img
                  src={result.image_url}
                  alt="Analyzed leaf"
                  className="w-full rounded-xl object-cover"
                  style={{ maxHeight: '400px' }}
                />
              ) : (
                <div className="flex items-center justify-center h-48 text-text-muted">
                  <ImageOff size={32} />
                </div>
              )}
            </div>
          </motion.div>

          {/* Right: Results */}
          <div className="glass-card p-6 lg:p-8">
            <ResultCard result={result} />
          </div>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
        >
          <Link to="/analyze" id="scan-another-btn" className="btn-primary px-8 py-3.5">
            <ScanSearch size={18} />
            Scan Another Plant
          </Link>
          <Link to="/history" id="view-history-btn" className="btn-secondary px-8 py-3.5">
            <History size={18} />
            View History
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
