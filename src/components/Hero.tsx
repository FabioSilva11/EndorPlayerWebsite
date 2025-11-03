import { useScrollTo } from '../hooks/useScrollTo'

export const Hero = () => {
  const scrollTo = useScrollTo()

  const handleCtaClick = () => {
    scrollTo('#planos')
  }

  return (
    <main className="hero-section">
      <div
        className="hero-background"
        style={{
          backgroundImage: "url('https://img.freepik.com/fotos-premium/trabalhadores-de-escritorio-multirraciais-a-rir-sentados-na-sala-de-reunioes-a-fazer-uma-pausa-engracada_650366-7578.jpg')",
        }}
      />
      <div className="hero-content">
        <h1 className="hero-title">
          Leve sua marca para<br />
          milhares de telas em todo<br />
          o Brasil
        </h1>
        <p className="hero-subtitle">
          Anuncie de forma simples e inteligente em displays digitais — escolha a região, envie sua mídia e comece a aparecer
        </p>
        <button onClick={handleCtaClick} className="cta-button">
          Começar agora
          <span className="arrow">→</span>
        </button>
      </div>
    </main>
  )
}
