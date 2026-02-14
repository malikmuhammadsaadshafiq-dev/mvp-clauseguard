'use client'

import { useState } from 'react'
import { X, Upload, FileText } from 'lucide-react'

interface UploadModalProps {
  onClose: () => void
  onSubmit: (data: { title: string; clientName: string; type: string }) => void
}

export function UploadModal({ onClose, onSubmit }: UploadModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    clientName: '',
    type: 'Rental Agreement'
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isDragging, setIsDragging] = useState(false)

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.title.trim()) {
      newErrors.title = 'Contract title is required'
    }
    if (!formData.clientName.trim()) {
      newErrors.clientName = 'Client name is required'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      onSubmit(formData)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-slate-900 border border-white/20 rounded-2xl w-full max-w-lg shadow-2xl shadow-violet-500/10 fade-in-up">
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="text-xl font-semibold">Upload Contract</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors active:scale-95"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Contract Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Enterprise Software License Agreement"
              className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition-all ${
                errors.title ? 'border-rose-500/50' : 'border-white/10 focus:border-violet-500/50'
              }`}
            />
            {errors.title && (
              <p className="mt-2 text-sm text-rose-400 flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-rose-400" />
                {errors.title}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Client Name</label>
            <input
              type="text"
              value={formData.clientName}
              onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
              placeholder="e.g., Acme Corporation"
              className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition-all ${
                errors.clientName ? 'border-rose-500/50' : 'border-white/10 focus:border-violet-500/50'
              }`}
            />
            {errors.clientName && (
              <p className="mt-2 text-sm text-rose-400 flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-rose-400" />
                {errors.clientName}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Contract Type</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20 transition-all"
            >
              <option value="Rental Agreement" className="bg-slate-900">Rental Agreement</option>
              <option value="Employment Contract" className="bg-slate-900">Employment Contract</option>
              <option value="NDA" className="bg-slate-900">Non-Disclosure Agreement</option>
              <option value="Software License" className="bg-slate-900">Software License</option>
              <option value="Service Agreement" className="bg-slate-900">Service Agreement</option>
              <option value="Terms of Service" className="bg-slate-900">Terms of Service</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Document File</label>
            <div
              onDragEnter={() => setIsDragging(true)}
              onDragLeave={() => setIsDragging(false)}
              onDragOver={(e) => e.preventDefault()}
              className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                isDragging ? 'border-violet-500 bg-violet-500/10' : 'border-white/20 bg-white/5'
              }`}
            >
              <FileText className="w-8 h-8 text-white/40 mx-auto mb-2" />
              <p className="text-sm text-white/60 mb-1">Drag and drop your PDF or image here</p>
              <p className="text-xs text-white/40">Supports PDF, PNG, JPG up to 10MB</p>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 rounded-xl border border-white/10 text-white/70 hover:bg-white/5 transition-all active:scale-95"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 text-white px-4 py-3 rounded-xl font-medium shadow-lg shadow-violet-500/25 transition-all active:scale-95"
            >
              <Upload className="w-4 h-4" />
              Analyze Contract
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}