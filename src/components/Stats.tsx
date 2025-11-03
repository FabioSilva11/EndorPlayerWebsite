export const Stats = () => {
  const stats = [
    {
      value: '12M+',
      title: 'Visualizações mensais',
      description: 'Impressões garantidas em locais estratégicos',
      delay: '0s',
    },
    {
      value: '500+',
      title: 'Marcas ativas',
      description: 'Empresas anunciando conosco',
      delay: '0.1s',
    },
    {
      value: '85%',
      title: 'Taxa de engajamento',
      description: 'Público atento às mensagens exibidas',
      delay: '0.2s',
    },
    {
      value: '6,500+',
      title: 'Displays ativos',
      description: 'Telas espalhadas pelo Brasil',
      delay: '0.3s',
    },
  ]

  return (
    <section id="numeros" className="stats-section bg-indigo-dark py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Números que impressionam
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Resultados reais de uma plataforma em crescimento acelerado
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-purple-900/30 to-cyan-900/30 rounded-2xl p-8 text-center backdrop-blur-sm border border-purple-500/20 hover:scale-105 transition-transform duration-300 animate-slide-up"
              style={{ animationDelay: stat.delay }}
            >
              <div className="text-5xl font-bold bg-gradient-to-r from-purple-cta to-cyan-cta bg-clip-text text-transparent mb-4">
                {stat.value}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{stat.title}</h3>
              <p className="text-gray-400 text-sm">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
