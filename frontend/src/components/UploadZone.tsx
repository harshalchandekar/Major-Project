import { useCallback, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, ImagePlus, X, CheckCircle2 } from 'lucide-react'
import { toast } from 'sonner'

const MAX_SIZE_MB = 10
const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']

interface UploadZoneProps {
  onFileSelected: (file: File, previewUrl: string) => void
  selectedFile: File | null
  previewUrl: string | null
  onClear: () => void
}

export default function UploadZone({ onFileSelected, selectedFile, previewUrl, onClear }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false)

  const validateAndSet = useCallback((file: File) => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error('Invalid file type. Please upload JPG, PNG, or WEBP.')
      return
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      toast.error(`File too large. Maximum size is ${MAX_SIZE_MB}MB.`)
      return
    }
    const url = URL.createObjectURL(file)
    onFileSelected(file, url)
  }, [onFileSelected])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) validateAndSet(file)
  }, [validateAndSet])

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) validateAndSet(file)
  }, [validateAndSet])

  return (
    <AnimatePresence mode="wait">
      {previewUrl ? (
        <motion.div
          key="preview"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative rounded-2xl overflow-hidden border border-white/10 group"
          style={{ minHeight: '320px' }}
        >
          <img
            src={previewUrl}
            alt="Selected leaf"
            className="w-full h-full object-cover rounded-2xl"
            style={{ maxHeight: '420px' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl" />
          <div className="absolute bottom-4 left-4 flex items-center gap-2">
            <CheckCircle2 size={16} className="text-accent" />
            <span className="text-sm text-white/80 font-medium truncate max-w-[200px]">{selectedFile?.name}</span>
          </div>
          <button
            onClick={onClear}
            id="clear-image-btn"
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/80 transition-all"
          >
            <X size={15} />
          </button>
        </motion.div>
      ) : (
        <motion.label
          key="upload"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          htmlFor="file-upload"
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`upload-zone flex flex-col items-center justify-center gap-5 rounded-2xl p-12 cursor-pointer ${isDragging ? 'drag-over' : ''}`}
          style={{ minHeight: '320px' }}
        >
          <motion.div
            animate={{ y: isDragging ? -8 : 0 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="w-20 h-20 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center"
          >
            {isDragging ? (
              <Upload size={32} className="text-accent" />
            ) : (
              <ImagePlus size={32} className="text-accent" />
            )}
          </motion.div>
          <div className="text-center">
            <p className="text-text-primary font-semibold text-lg mb-1">
              {isDragging ? 'Drop your leaf photo here' : 'Drag & drop your leaf photo'}
            </p>
            <p className="text-text-muted text-sm">
              or <span className="text-accent underline-offset-2 underline">click to browse</span>
            </p>
            <p className="text-text-muted text-xs mt-3">Supports JPG, PNG, WEBP — Max 10MB</p>
          </div>
          <input
            id="file-upload"
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/webp"
            className="hidden"
            onChange={handleChange}
          />
        </motion.label>
      )}
    </AnimatePresence>
  )
}
