export const HowItWorks = () => {
  return (
    <section id="como-funciona" className="how-it-works bg-indigo-dark py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Como funciona
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Em apenas 3 passos simples, sua marca estará visível em telas digitais por todo o país
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Passo 1 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-cta to-cyan-cta flex items-center justify-center text-3xl font-bold text-white mb-6 shadow-lg">
              1
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Faça seu cadastro
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Crie sua conta em minutos e tenha acesso à nossa plataforma completa de anúncios digitais.
            </p>
          </div>

          {/* Passo 2 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-cta to-cyan-cta flex items-center justify-center text-3xl font-bold text-white mb-6 shadow-lg">
              2
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Escolha onde anunciar
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Selecione as regiões onde seu público está. Alcance quem realmente importa.
            </p>
          </div>

          {/* Passo 3 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-cta to-cyan-cta flex items-center justify-center text-3xl font-bold text-white mb-6 shadow-lg">
              3
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Envie sua mídia e acompanhe
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Faça upload de vídeos e imagens. Monitore o desempenho em tempo real.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
