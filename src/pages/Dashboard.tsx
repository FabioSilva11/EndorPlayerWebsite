import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOut, Menu, X, BarChart3, Upload, Video, CreditCard } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { AnalyticsSection } from '../components/dashboard/AnalyticsSection'
import { PublishSection } from '../components/dashboard/PublishSection'
import { VideosSection } from '../components/dashboard/VideosSection'
import { PlansSection } from '../components/dashboard/PlansSection'
import { ref, get } from 'firebase/database'
import { db } from '../lib/firebase'

type DashboardSection = 'analytics' | 'publish' | 'videos' | 'plans'

export const Dashboard = () => {
  const [activeSection, setActiveSection] = useState<DashboardSection>('analytics')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { logout, currentUser } = useAuth()
  const navigate = useNavigate()
  const [userFilter, setUserFilter] = useState<number | null>(null)

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/')
    } catch (error) {
      console.error('Erro ao fazer logout:', error)
    }
  }

  useEffect(() => {
    const loadFilter = async () => {
      try {
        if (!currentUser) return
        const userRef = ref(db, `users/${currentUser.uid}`)
        const snap = await get(userRef)
        if (snap.exists()) {
          const data: any = snap.val()
          const filterVal = typeof data?.filter === 'number' ? data.filter : (data?.filter != null ? Number(data.filter) : null)
          setUserFilter(Number.isFinite(filterVal) ? filterVal : null)
        } else {
          setUserFilter(null)
        }
      } catch {
        setUserFilter(null)
      }
    }
    loadFilter()
  }, [currentUser])

  const menuItems = [
    { id: 'analytics' as DashboardSection, label: 'Analytics', icon: BarChart3 },
    { id: 'publish' as DashboardSection, label: 'Publicar Vídeo', icon: Upload },
    { id: 'videos' as DashboardSection, label: 'Meus Vídeos', icon: Video },
    { id: 'plans' as DashboardSection, label: 'Planos', icon: CreditCard },
  ]

  return (
    <div className="min-h-screen bg-indigo-dark overflow-x-hidden">
      {/* Menu Topo Dashboard */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-indigo-dark/95 backdrop-blur-md border-b border-purple-500/20 shadow-lg overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 overflow-x-hidden">
          <div className="flex items-center justify-between h-14 lg:h-16">
            <a href="/" className="text-base sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-purple-cta to-cyan-cta bg-clip-text text-transparent max-w-[55%] truncate">
              displays hub Ads
            </a>
            <div className="flex items-center gap-2 lg:gap-3 min-w-0">
              {userFilter != null && (
                <span className="px-1.5 sm:px-2 lg:px-3 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-xs lg:text-sm font-semibold bg-gray-800/70 text-cyan-300 border border-gray-700/60 whitespace-nowrap">
                  <span className="hidden sm:inline">filter: </span>{userFilter}
                </span>
              )}
              <button
                onClick={handleLogout}
                className="bg-gray-700 hover:bg-gray-600 text-white px-3 lg:px-6 py-1.5 lg:py-2 rounded-lg text-sm lg:text-base font-semibold transition-colors flex items-center gap-1 lg:gap-2"
              >
                <LogOut className="w-4 h-4 lg:w-5 lg:h-5" />
                <span className="hidden sm:inline">Sair</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Menu Lateral */}
      <aside
        className={`fixed left-0 top-14 lg:top-16 bottom-0 w-56 lg:w-64 bg-gray-900/95 backdrop-blur-md border-r border-gray-700/50 z-40 overflow-y-auto transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <nav className="p-2 lg:p-4 space-y-1 lg:space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id)
                  setSidebarOpen(false)
                }}
                className={`menu-item w-full flex items-center gap-2 lg:gap-3 px-2 lg:px-4 py-2 lg:py-3 rounded-lg transition-colors text-sm lg:text-base ${
                  activeSection === item.id
                    ? 'text-white bg-gray-800/50'
                    : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 lg:w-5 lg:h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            )
          })}
        </nav>
      </aside>

      {/* Overlay para mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Botão para abrir/fechar menu mobile */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed left-2 lg:left-4 top-18 lg:top-20 z-50 lg:hidden bg-gray-800/90 hover:bg-gray-700 text-white p-1.5 lg:p-2 rounded-lg transition-colors"
      >
        {sidebarOpen ? <X className="w-5 h-5 lg:w-6 lg:h-6" /> : <Menu className="w-5 h-5 lg:w-6 lg:h-6" />}
      </button>

      {/* Conteúdo Dashboard */}
      <main className="pt-16 lg:pt-24 pb-8 lg:pb-12 px-3 lg:px-4 lg:pl-72">
        <div className="max-w-7xl mx-auto">
          {activeSection === 'analytics' && <AnalyticsSection />}
          {activeSection === 'publish' && <PublishSection />}
          {activeSection === 'videos' && <VideosSection />}
          {activeSection === 'plans' && <PlansSection />}
        </div>
      </main>
    </div>
  )
}
