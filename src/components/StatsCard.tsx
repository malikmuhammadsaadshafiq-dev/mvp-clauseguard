'use client'

import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatsCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: LucideIcon
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  delay?: number
}

export function StatsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendValue,
  delay = 0,
}: StatsCardProps) {
  return (
    <div
      className="glass-card p-6 hover-lift fade-in-up"
      style={{ '--delay': `${delay}ms` } as React.CSSProperties}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500/20 to-violet-500/20 flex items-center justify-center">
          <Icon className="w-5 h-5 text-pink-400" />
        </div>
        {trend && (
          <span
            className={cn(
              'text-xs font-medium px-2 py-1 rounded-full',
              trend === 'up' && 'bg-emerald-500/20 text-emerald-300',
              trend === 'down' && 'bg-red-500/20 text-red-300',
              trend === 'neutral' && 'bg-slate-500/20 text-slate-300'
            )}
          >
            {trendValue}
          </span>
        )}
      </div>
      <h3 className="text-2xl font-bold text-white mb-1">{value}</h3>
      <p className="text-sm text-white/60 mb-1">{title}</p>
      {subtitle && <p className="text-xs text-white/40">{subtitle}</p>}
    </div>
  )
}