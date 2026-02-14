'use client'

import { AlertTriangle, Shield, CheckCircle } from 'lucide-react'

interface RiskBadgeProps {
  level: 'high' | 'medium' | 'low'
}

export function RiskBadge({ level }: RiskBadgeProps) {
  const config = {
    high: {
      icon: AlertTriangle,
      text: 'High Risk',
      className: 'bg-rose-500/10 border-rose-500/20 text-rose-400'
    },
    medium: {
      icon: Shield,
      text: 'Medium Risk',
      className: 'bg-amber-500/10 border-amber-500/20 text-amber-400'
    },
    low: {
      icon: CheckCircle,
      text: 'Low Risk',
      className: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
    }
  }

  const { icon: Icon, text, className } = config[level]

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${className}`}>
      <Icon className="w-3 h-3" />
      {text}
    </span>
  )
}