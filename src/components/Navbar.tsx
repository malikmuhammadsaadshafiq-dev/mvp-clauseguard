'use client'

import { Shield, Home, LayoutDashboard, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavbarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  itemCount: number
}

export function Navbar({ activeTab, setActiveTab, itemCount }: NavbarProps) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-cyan-500/30 bg-black/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Shield className="w-8 h-8 text-cyan-400" />
              <div className="absolute inset-0 animate-neon-pulse rounded-full" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-gradient">
                ClauseGuard
              </h1>
              <p className="text-xs text-cyan-400/70 hidden sm:block">AI Contract Analysis</p>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                    isActive 
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50' 
                      : 'text-gray-400 hover:text-cyan-300 hover:bg-cyan-500/10'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  {tab.id === 'home' && itemCount > 0 && (
                    <span className="ml-1 px-1.5 py-0.5 text-xs bg-pink-500 text-black rounded-full font-bold">
                      {itemCount}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}