'use client'

import { useState } from 'react'
import { FileText, Trash2, AlertTriangle, Shield, Clock } from 'lucide-react'
import { RiskBadge } from './RiskBadge'

interface ContractCardProps {
  contract: {
    id: string
    title: string
    type: string
    clientName: string
    uploadDate: string
    riskLevel: 'high' | 'medium' | 'low'
    status: 'analyzed' | 'pending' | 'flagged'
    clauses: number
    redFlags: number
    summary: string
  }
  onDelete: (id: string) => void
  isDeleting: boolean
}

export function ContractCard({ contract, onDelete, isDeleting }: ContractCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 transition-all duration-300 ${
        isHovered ? 'shadow-lg shadow-violet-500/10 -translate-y-1' : ''
      } ${isDeleting ? 'opacity-0 -translate-x-4' : 'opacity-100'}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center">
            <FileText className="w-5 h-5 text-violet-300" />
          </div>
          <div>
            <h3 className="font-semibold text-white leading-tight mb-1 line-clamp-1">{contract.title}</h3>
            <p className="text-sm text-white/60">{contract.clientName}</p>
          </div>
        </div>
        <button
          onClick={() => onDelete(contract.id)}
          className="p-2 rounded-lg hover:bg-rose-500/20 text-white/40 hover:text-rose-400 transition-colors active:scale-95"
          aria-label="Delete contract"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <RiskBadge level={contract.riskLevel} />
        <span className={`text-xs px-2 py-1 rounded-full border ${
          contract.status === 'analyzed' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
          contract.status === 'pending' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' :
          'bg-rose-500/10 border-rose-500/20 text-rose-400'
        }`}>
          {contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}
        </span>
      </div>

      <p className="text-sm text-white/70 mb-4 line-clamp-2 leading-relaxed">
        {contract.summary}
      </p>

      <div className="flex items-center justify-between text-xs text-white/50 pt-4 border-t border-white/10">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <Shield className="w-3 h-3" />
            {contract.clauses} clauses
          </span>
          {contract.redFlags > 0 && (
            <span className="flex items-center gap-1 text-rose-400">
              <AlertTriangle className="w-3 h-3" />
              {contract.redFlags} flags
            </span>
          )}
        </div>
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {contract.uploadDate}
        </span>
      </div>
    </div>
  )
}