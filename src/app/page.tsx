'use client'

import { useState, useEffect } from 'react'
import { ContractCard } from '@/components/ContractCard'
import { UploadModal } from '@/components/UploadModal'
import { Toast } from '@/components/Toast'
import { Search, Plus, LayoutDashboard, Settings, Home, FileText, Shield, AlertTriangle, CheckCircle, Download, Moon, Sun } from 'lucide-react'

type Contract = {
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

export function ClauseGuardApp() {
  const [contracts, setContracts] = useState<Contract[]>([])
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'risk' | 'name'>('date')
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [userName, setUserName] = useState('Alex Thompson')
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const initialContracts: Contract[] = [
    {
      id: '1',
      title: 'Enterprise SaaS Master Agreement',
      type: 'Software License',
      clientName: 'Microsoft Corporation',
      uploadDate: '2024-03-15',
      riskLevel: 'high',
      status: 'analyzed',
      clauses: 47,
      redFlags: 3,
      summary: 'Contains auto-renewal clauses with 90-day notice requirement and unlimited liability provisions.'
    },
    {
      id: '2',
      title: 'Luxury Apartment Lease',
      type: 'Rental Agreement',
      clientName: 'Sarah Chen',
      uploadDate: '2024-11-28',
      riskLevel: 'medium',
      status: 'analyzed',
      clauses: 24,
      redFlags: 1,
      summary: 'Standard lease with unusual maintenance fee escalation clause requiring 60-day advance notice.'
    },
    {
      id: '3',
      title: 'Senior Developer Employment Contract',
      type: 'Employment',
      clientName: 'Marcus Johnson',
      uploadDate: '2024-10-12',
      riskLevel: 'low',
      status: 'analyzed',
      clauses: 32,
      redFlags: 0,
      summary: 'Fair employment terms with standard IP assignment and reasonable non-compete duration.'
    },
    {
      id: '4',
      title: 'Mutual Non-Disclosure Agreement',
      type: 'NDA',
      clientName: 'TechVentures LLC',
      uploadDate: '2024-09-05',
      riskLevel: 'high',
      status: 'flagged',
      clauses: 18,
      redFlags: 2,
      summary: 'Overreaching non-solicitation clause that extends 5 years post-termination and covers all clients.'
    },
    {
      id: '5',
      title: 'Freelance Design Service Agreement',
      type: 'Service Contract',
      clientName: 'Elena Rodriguez',
      uploadDate: '2024-08-20',
      riskLevel: 'medium',
      status: 'analyzed',
      clauses: 15,
      redFlags: 1,
      summary: 'Payment terms net-60 which exceeds industry standard; recommend negotiating to net-30.'
    },
    {
      id: '6',
      title: 'Creative Cloud Enterprise License',
      type: 'Software License',
      clientName: 'Adobe Systems',
      uploadDate: '2024-07-14',
      riskLevel: 'high',
      status: 'analyzed',
      clauses: 56,
      redFlags: 4,
      summary: 'Aggressive audit rights with 30-day cure period and automatic termination for non-payment.'
    },
    {
      id: '7',
      title: 'Management Consulting Agreement',
      type: 'Consulting',
      clientName: 'David Park',
      uploadDate: '2024-06-30',
      riskLevel: 'low',
      status: 'analyzed',
      clauses: 21,
      redFlags: 0,
      summary: 'Well-balanced contract with clear deliverables, milestone payments, and mutual termination rights.'
    },
    {
      id: '8',
      title: 'Mobile Application Terms of Service',
      type: 'Terms of Service',
      clientName: 'SocialConnect Inc',
      uploadDate: '2024-05-18',
      riskLevel: 'high',
      status: 'flagged',
      clauses: 89,
      redFlags: 5,
      summary: 'Broad data sharing provisions with third parties and mandatory arbitration clause with class action waiver.'
    },
    {
      id: '9',
      title: 'Commercial Office Space Lease',
      type: 'Rental Agreement',
      clientName: 'Brookfield Properties',
      uploadDate: '2024-04-22',
      riskLevel: 'medium',
      status: 'analyzed',
      clauses: 38,
      redFlags: 2,
      summary: 'Triple net lease with uncapped CAM charges; requires detailed expense audit rights.'
    },
    {
      id: '10',
      title: 'Supply Chain Vendor Agreement',
      type: 'Vendor Contract',
      clientName: 'SupplyChain Pro',
      uploadDate: '2024-03-08',
      riskLevel: 'low',
      status: 'analyzed',
      clauses: 29,
      redFlags: 0,
      summary: 'Standard commercial terms with reasonable delivery SLAs and liability caps at contract value.'
    },
    {
      id: '11',
      title: 'GDPR Data Processing Agreement',
      type: 'Data Processing',
      clientName: 'CloudSecure GmbH',
      uploadDate: '2024-02-14',
      riskLevel: 'high',
      status: 'analyzed',
      clauses: 42,
      redFlags: 3,
      summary: 'Subprocessor list not provided; unlimited indemnification for data breaches required.'
    },
    {
      id: '12',
      title: 'Strategic Partnership Agreement',
      type: 'Partnership',
      clientName: 'Innovate Partners',
      uploadDate: '2024-01-30',
      riskLevel: 'medium',
      status: 'pending',
      clauses: 35,
      redFlags: 1,
      summary: 'Revenue sharing model lacks clear accounting definitions; recommend adding audit rights.'
    }
  ]

  useEffect(() => {
    const saved = localStorage.getItem('clauseguard-contracts')
    if (saved) {
      try {
        setContracts(JSON.parse(saved))
      } catch {
        setContracts(initialContracts)
      }
    } else {
      setContracts(initialContracts)
    }
    setTimeout(() => setLoading(false), 800)
  }, [])

  useEffect(() => {
    if (contracts.length > 0) {
      localStorage.setItem('clauseguard-contracts', JSON.stringify(contracts))
    }
  }, [contracts])

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000)
      return () => clearTimeout(timer)
    }
  }, [toast])

  const handleDelete = (id: string) => {
    setDeletingId(id)
    setTimeout(() => {
      setContracts(prev => prev.filter(c => c.id !== id))
      setDeletingId(null)
      setToast({ message: 'Contract deleted successfully', type: 'success' })
    }, 300)
  }

  const handleUpload = (data: { title: string; clientName: string; type: string }) => {
    const newContract: Contract = {
      id: Date.now().toString(),
      title: data.title,
      clientName: data.clientName,
      type: data.type,
      uploadDate: new Date().toISOString().split('T')[0],
      riskLevel: 'medium',
      status: 'pending',
      clauses: 0,
      redFlags: 0,
      summary: 'Document uploaded successfully. AI analysis in progress...'
    }
    setContracts(prev => [newContract, ...prev])
    setIsUploadModalOpen(false)
    setToast({ message: 'Contract uploaded for analysis', type: 'success' })
  }

  const handleExport = () => {
    const dataStr = JSON.stringify(contracts, null, 2)
    navigator.clipboard.writeText(dataStr)
    setToast({ message: 'Data copied to clipboard', type: 'success' })
  }

  const filteredContracts = contracts
    .filter(c => 
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.clientName.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
      if (sortBy === 'name') return a.title.localeCompare(b.title)
      const riskOrder = { high: 0, medium: 1, low: 2 }
      return riskOrder[a.riskLevel] - riskOrder[b.riskLevel]
    })

  const stats = {
    total: contracts.length,
    highRisk: contracts.filter(c => c.riskLevel === 'high').length,
    analyzed: contracts.filter(c => c.status === 'analyzed').length,
    avgClauses: Math.round(contracts.reduce((acc, c) => acc + c.clauses, 0) / contracts.length) || 0
  }

  if (loading) {
    return (
      <div className="min-h-screen relative">
        <div className="aurora-bg">
          <div className="aurora-blob" />
          <div className="aurora-blob" />
          <div className="aurora-blob" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 py-8">
          <div className="skeleton h-16 w-full max-w-md mb-8 rounded-2xl" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1,2,3].map(i => (
              <div key={i} className="skeleton h-48 rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative">
      <div className="aurora-bg">
        <div className="aurora-blob" />
        <div className="aurora-blob" />
        <div className="aurora-blob" />
      </div>
      
      <nav className="sticky top-0 z-50 bg-white/5 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-8 h-8 text-violet-400" />
            <span className="text-xl font-bold tracking-tight">ClauseGuard</span>
          </div>
          <div className="flex items-center gap-1">
            {[
              { id: 'home', label: 'Home', icon: Home },
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'settings', label: 'Settings', icon: Settings },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                  activeTab === id 
                    ? 'bg-white/10 text-white font-medium' 
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-6xl mx-auto px-4 py-8">
        {activeTab === 'home' && (
          <div className="space-y-8 fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold tracking-tight mb-2">Your Contracts</h1>
                <p className="text-white/60">AI-powered analysis of your legal documents</p>
              </div>
              <button
                onClick={() => setIsUploadModalOpen(true)}
                className="flex items-center gap-2 bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 text-white px-6 py-3 rounded-xl font-medium shadow-lg shadow-violet-500/25 transition-all duration-200 active:scale-95 hover:-translate-y-0.5"
              >
                <Plus className="w-5 h-5" />
                Upload Contract
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  type="text"
                  placeholder="Search contracts or clients..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20 transition-all"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500/50 cursor-pointer"
              >
                <option value="date" className="bg-slate-900">Sort by Date</option>
                <option value="risk" className="bg-slate-900">Sort by Risk</option>
                <option value="name" className="bg-slate-900">Sort by Name</option>
              </select>
            </div>

            {filteredContracts.length === 0 ? (
              <div className="text-center py-16 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl">
                <FileText className="w-16 h-16 text-white/20 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No contracts found</h3>
                <p className="text-white/60 mb-6">Upload your first contract to get started with AI analysis</p>
                <button
                  onClick={() => setIsUploadModalOpen(true)}
                  className="bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 active:scale-95"
                >
                  Add your first contract
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredContracts.map((contract, index) => (
                  <div
                    key={contract.id}
                    className="fade-in-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <ContractCard
                      contract={contract}
                      onDelete={handleDelete}
                      isDeleting={deletingId === contract.id}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-8 fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="mb-8">
              <h1 className="text-4xl font-bold tracking-tight mb-2">Dashboard</h1>
              <p className="text-white/60">Overview of your contract portfolio</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:shadow-lg hover:shadow-violet-500/10 transition-all duration-200 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <FileText className="w-8 h-8 text-violet-400" />
                  <span className="text-3xl font-bold">{stats.total}</span>
                </div>
                <p className="text-white/60 text-sm">Total Contracts</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:shadow-lg hover:shadow-violet-500/10 transition-all duration-200 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <AlertTriangle className="w-8 h-8 text-rose-400" />
                  <span className="text-3xl font-bold">{stats.highRisk}</span>
                </div>
                <p className="text-white/60 text-sm">High Risk Items</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:shadow-lg hover:shadow-violet-500/10 transition-all duration-200 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <CheckCircle className="w-8 h-8 text-emerald-400" />
                  <span className="text-3xl font-bold">{Math.round((stats.analyzed / stats.total) * 100) || 0}%</span>
                </div>
                <p className="text-white/60 text-sm">Analyzed Rate</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:shadow-lg hover:shadow-violet-500/10 transition-all duration-200 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <Shield className="w-8 h-8 text-cyan-400" />
                  <span className="text-3xl font-bold">{stats.avgClauses}</span>
                </div>
                <p className="text-white/60 text-sm">Avg Clauses</p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
              <h2 className="text-xl font-semibold mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {contracts.slice(0, 5).map((contract) => (
                  <div key={contract.id} className="flex items-center justify-between py-3 border-b border-white/10 last:border-0">
                    <div className="flex items-center gap-4">
                      <div className={`w-2 h-2 rounded-full ${
                        contract.riskLevel === 'high' ? 'bg-rose-500' :
                        contract.riskLevel === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'
                      }`} />
                      <div>
                        <p className="font-medium">{contract.title}</p>
                        <p className="text-sm text-white/60">{contract.clientName}</p>
                      </div>
                    </div>
                    <span className="text-sm text-white/40">{contract.uploadDate}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="mb-8">
              <h1 className="text-4xl font-bold tracking-tight mb-2">Settings</h1>
              <p className="text-white/60">Manage your preferences and account</p>
            </div>

            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-2xl font-bold">
                    {userName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{userName}</h3>
                    <p className="text-white/60">Premium Plan</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Display Name</label>
                    <input
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20 transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                <h3 className="text-lg font-semibold mb-4">Appearance</h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                    <span>Dark Mode</span>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={`w-14 h-7 rounded-full transition-colors duration-200 ${darkMode ? 'bg-violet-500' : 'bg-white/20'} relative`}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white absolute top-1 transition-all duration-200 ${darkMode ? 'left-8' : 'left-1'}`} />
                  </button>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                <h3 className="text-lg font-semibold mb-4">Data Management</h3>
                <button
                  onClick={handleExport}
                  className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-4 py-3 rounded-xl transition-all duration-200 active:scale-95"
                >
                  <Download className="w-5 h-5" />
                  Export Data to JSON
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {isUploadModalOpen && (
        <UploadModal
          onClose={() => setIsUploadModalOpen(false)}
          onSubmit={handleUpload}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}

export default ClauseGuardApp