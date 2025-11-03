import { useState } from 'react'
import { Navigation } from '../components/Navigation'
import { AuthModal } from '../components/AuthModal'
import { Hero } from '../components/Hero'
import { HowItWorks } from '../components/HowItWorks'
import { Stats } from '../components/Stats'
import { Brands } from '../components/Brands'
import { Plans } from '../components/Plans'
import { Regions } from '../components/Regions'
import { Testimonials } from '../components/Testimonials'
import { Footer } from '../components/Footer'
import { useAuth } from '../contexts/AuthContext'

export const Home = () => {
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const { currentUser } = useAuth()

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navigation
        onLoginClick={() => setAuthModalOpen(true)}
        isAuthenticated={!!currentUser}
      />
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
      <Hero />
      <HowItWorks />
      <Stats />
      <Brands />
      <Plans />
      <Regions />
      <Testimonials />
      <Footer />
    </div>
  )
}
