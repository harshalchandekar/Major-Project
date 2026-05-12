import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import { ScanSearch, Leaf } from 'lucide-react'
import UploadZone from '../components/UploadZone'
import LoadingSpinner from '../components/LoadingSpinner'
import { predictDisease } from '../lib/api'

export default function Analyze() {
  const navigate = useNavigate()
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleFileSelected = (file: File, url: string) => {
    setSelectedFile(file)
    setPreviewUrl(url)
  }

  const handleClear = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setSelectedFile(null)
    setPreviewUrl(null)
  }

  const handleSubmit = async () => {
    if (!selectedFile) return
    setIsLoading(true)
    try {
      const result = await predictDisease(selectedFile)
      navigate('/results', { state: { result, previewUrl } })
    } catch (err: any) {
      toast.error(err.message || 'Analysis failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen pt-24 px-6 pb-16">
      {/* Loading overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-md"
          >
            <div className="text-center">
              <LoadingSpinner size={60} />
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-6"
              >
                <p className="text-xl font-semibold text-text-primary">Analyzing your plant...</p>
                <p className="text-text-muted mt-2 text-sm">Our AI is examining the leaf image</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5">
            {/* <Leaf size={26} className="text-accent" /> */}
            <img src="/logo.png" alt="Logo" className="h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-text-primary mb-3">Analyze a Plant</h1>
          <p className="text-text-muted">Upload a clear photo of the affected leaf to get an instant diagnosis</p>
        </motion.div>

        {/* Upload Zone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <UploadZone
            onFileSelected={handleFileSelected}
            selectedFile={selectedFile}
            previewUrl={previewUrl}
            onClear={handleClear}
          />
        </motion.div>

        {/* Submit Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center"
        >
          <button
            id="analyze-submit-btn"
            onClick={handleSubmit}
            disabled={!selectedFile || isLoading}
            className="btn-primary px-10 py-4 text-base w-full sm:w-auto"
          >
            <ScanSearch size={20} />
            Analyze Plant
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center text-text-muted text-xs mt-4"
        >
          Your image will be securely stored and results saved to your scan history.
        </motion.p>
      </div>
    </div>
  )
}
