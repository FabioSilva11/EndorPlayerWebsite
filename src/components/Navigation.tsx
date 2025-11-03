import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useScrollTo } from '../hooks/useScrollTo'
import { useNavigate } from 'react-router-dom'

interface NavigationProps {
  onLoginClick: () => void
  isAuthenticated?: boolean
}

export const Navigation = ({ onLoginClick, isAuthenticated = false }: NavigationProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const scrollTo = useScrollTo()
  const navigate = useNavigate()

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault()
    if (sectionId !== '#') {
      scrollTo(sectionId)
      setMobileMenuOpen(false)
    }
  }

  const handleDashboardClick = () => {
    navigate('/dashboard')
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-indigo-dark/95 backdrop-blur-md border-b border-purple-500/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12 sm:h-14 lg:h-16">
          {/* Logo */}
          <div className="flex-shrink min-w-0">
            <a href="#" className="text-base sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-purple-cta to-cyan-cta bg-clip-text text-transparent max-w-[60%] sm:max-w-none truncate">
              displays hub Ads
            </a>
          </div>

          {/* Links de navegação (desktop) */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <a href="#como-funciona" onClick={(e) => handleNavClick(e, '#como-funciona')} className="text-sm lg:text-base text-gray-300 hover:text-cyan-cta transition-colors">
              Como Funciona
            </a>
            <a href="#numeros" onClick={(e) => handleNavClick(e, '#numeros')} className="text-sm lg:text-base text-gray-300 hover:text-cyan-cta transition-colors">
              Números
            </a>
            <a href="#marcas" onClick={(e) => handleNavClick(e, '#marcas')} className="text-sm lg:text-base text-gray-300 hover:text-cyan-cta transition-colors">
              Marcas
            </a>
            <a href="#planos" onClick={(e) => handleNavClick(e, '#planos')} className="text-sm lg:text-base text-gray-300 hover:text-cyan-cta transition-colors">
              Planos
            </a>
            <a href="#regioes" onClick={(e) => handleNavClick(e, '#regioes')} className="text-sm lg:text-base text-gray-300 hover:text-cyan-cta transition-colors">
              Regiões
            </a>
            <a href="#depoimentos" onClick={(e) => handleNavClick(e, '#depoimentos')} className="text-sm lg:text-base text-gray-300 hover:text-cyan-cta transition-colors">
              Depoimentos
            </a>
          </div>

          {/* Botão Login/Dashboard */}
          <div className="flex items-center space-x-2 sm:space-x-4 min-w-0">
            {!isAuthenticated ? (
              <button
                onClick={onLoginClick}
                className="bg-gradient-to-r from-purple-cta to-cyan-cta hover:from-purple-600 hover:to-cyan-600 text-white px-3 sm:px-4 lg:px-6 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm lg:text-base font-semibold transition-all transform hover:scale-105"
              >
                Entrar
              </button>
            ) : (
              <button
                onClick={handleDashboardClick}
                className="bg-gradient-to-r from-purple-cta to-cyan-cta hover:from-purple-600 hover:to-cyan-600 text-white px-3 sm:px-4 lg:px-6 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm lg:text-base font-semibold transition-all transform hover:scale-105"
              >
                Dashboard
              </button>
            )}
            {/* Menu mobile */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        <div className={`md:hidden pb-3 lg:pb-4 space-y-1 lg:space-y-2 ${mobileMenuOpen ? '' : 'hidden'}`}>
          <a href="#como-funciona" onClick={(e) => handleNavClick(e, '#como-funciona')} className="block text-sm lg:text-base text-gray-300 hover:text-cyan-cta transition-colors py-1.5 lg:py-2">Como Funciona</a>
          <a href="#numeros" onClick={(e) => handleNavClick(e, '#numeros')} className="block text-sm lg:text-base text-gray-300 hover:text-cyan-cta transition-colors py-1.5 lg:py-2">Números</a>
          <a href="#marcas" onClick={(e) => handleNavClick(e, '#marcas')} className="block text-sm lg:text-base text-gray-300 hover:text-cyan-cta transition-colors py-1.5 lg:py-2">Marcas</a>
          <a href="#planos" onClick={(e) => handleNavClick(e, '#planos')} className="block text-sm lg:text-base text-gray-300 hover:text-cyan-cta transition-colors py-1.5 lg:py-2">Planos</a>
          <a href="#regioes" onClick={(e) => handleNavClick(e, '#regioes')} className="block text-sm lg:text-base text-gray-300 hover:text-cyan-cta transition-colors py-1.5 lg:py-2">Regiões</a>
          <a href="#depoimentos" onClick={(e) => handleNavClick(e, '#depoimentos')} className="block text-sm lg:text-base text-gray-300 hover:text-cyan-cta transition-colors py-1.5 lg:py-2">Depoimentos</a>
        </div>
      </div>
    </nav>
  )
}
