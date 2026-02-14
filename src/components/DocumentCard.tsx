'use client'

import { useState } from 'react'
import { FileText, Calendar, Trash2, AlertTriangle, ChevronDown, ChevronUp, Shield } from 'lucide-react'
import { cn, formatDate } from '@/lib/utils'
import { RiskBadge } from './RiskBadge'

interface Clause {
  id: string
  text: string
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  translation: string
  isRedFlag: boolean
}

interface Document {
  id: string
  title: string
  type: string
  uploadDate: string
  status: 'analyzed' | 'pending' | 'flagged'
  riskLevel: 'low' | 'medium' | 'high' | 'critical' | 'unknown'
  fileName: string
  fileSize: string
  clauses: Clause[]
}

interface DocumentCardProps {
  document: Document
  onDelete: (id: string) => void
  onAnalyze: (id: string) => void
  isDeleting?: boolean
}

export function DocumentCard({ document, onDelete, onAnalyze, isDeleting }: DocumentCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const redFlags = document.clauses.filter(c => c.isRedFlag).length

  return (
    <div className={cn(
      'group relative bg-gray-900/80 border border-cyan-500/50 rounded-lg shadow-[0_0_20px_rgba(6,182,212,0.3)] overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] hover:-translate-y-1',
      isDeleting && 'opacity-0 -translate-x-full transition-all duration-500'
    )}>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4 flex-1 min-w-0">
            <div className="p-3 bg-cyan-500/10 rounded-lg border border-cyan-500/30 shrink-0">
              <FileText className="w-6 h-6 text-cyan-400" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-bold text-cyan-50 truncate tracking-tight">
                {document.title}
              </h3>
              <div className="flex items-center gap-2 mt-1 text-xs text-cyan-400/70 flex-wrap">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {formatDate(document.uploadDate)}
                </span>
                <span>•</span>
                <span className="truncate max-w-[100px]">{document.fileName}</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-end gap-2 shrink-0">
            <RiskBadge level={document.riskLevel} />
            {redFlags > 0 && (
              <span className="flex items-center gap-1 text-xs text-red-400 font-medium">
                <AlertTriangle className="w-3 h-3" />
                {redFlags} Flags
              </span>
            )}
          </div>
        </div>

        {document.status === 'analyzed' && (
          <div className="mt-4 p-3 bg-black/40 rounded-lg border border-cyan-500/20">
            <div className="flex items-center gap-2 mb-1">
              <Shield className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-semibold text-cyan-400">Analysis Complete</span>
            </div>
            <p className="text-xs text-cyan-100/80 leading-relaxed">
              {document.clauses.length} clauses scanned. 
              {redFlags > 0 
                ? ` ${redFlags} red flags detected.` 
                : ' No major risks found.'}
            </p>
          </div>
        )}

        {isExpanded && document.status === 'analyzed' && (
          <div className="mt-4 space-y-3 animate-fade-in-up">
            <h4 className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">Risky Clauses</h4>
            {document.clauses.filter(c => c.isRedFlag).slice(0, 2).map((clause, idx) => (
              <div 
                key={clause.id} 
                className="p-3 rounded-lg border bg-red-500/10 border-red-500/30 text-sm"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <p className="text-cyan-100/90 mb-2 font-mono text-xs leading-relaxed">
                  "{clause.text}"
                </p>
                <div className="pt-2 border-t border-red-500/20">
                  <span className="text-xs text-cyan-500 font-medium">Translation:</span>
                  <p className="text-cyan-100/70 text-xs mt-1">{clause.translation}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between pt-4 border-t border-cyan-500/20">
          <div className="flex gap-2">
            {document.status === 'pending' ? (
              <button
                onClick={() => onAnalyze(document.id)}
                className="px-4 py-2 bg-gradient-to-r from-cyan-400 to-pink-500 text-black font-bold text-sm rounded-lg ring-2 ring-cyan-400/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] active:scale-95 transition-all"
              >
                Analyze
              </button>
            ) : (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-1 px-3 py-2 text-sm text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 rounded-lg transition-colors"
              >
                {isExpanded ? (
                  <><ChevronUp className="w-4 h-4" /> Less</>
                ) : (
                  <><ChevronDown className="w-4 h-4" /> Details</>
                )}
              </button>
            )}
          </div>

          <div className="flex gap-2">
            {!showDeleteConfirm ? (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                title="Delete document"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex items-center gap-2 animate-fade-in-up">
                <span className="text-xs text-red-400">Delete?</span>
                <button
                  onClick={() => {
                    onDelete(document.id)
                    setShowDeleteConfirm(false)
                  }}
                  className="px-2 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                >
                  Yes
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-2 py-1 text-xs bg-gray-700 text-gray-300 rounded hover:bg-gray-600 transition-colors"
                >
                  No
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}