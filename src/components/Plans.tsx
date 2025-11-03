import { Check } from 'lucide-react'

export const Plans = () => {
  const plans = [
    {
      name: 'Starter',
      price: 'R$ 499',
      period: '/mês',
      description: 'Perfeito para começar sua jornada no marketing digital',
      features: [
        'Até 30 telas digitais',
        '5 regiões disponíveis',
        'Upload ilimitado de mídias',
        'Analytics em tempo real',
      ],
      popular: false,
    },
    {
      name: 'Professional',
      price: 'R$ 1.499',
      period: '/mês',
      description: 'Para empresas que querem expandir seu alcance',
      features: [
        'Até 120 telas digitais',
        '10 regiões disponíveis',
        'Upload ilimitado de mídias',
        'Analytics em tempo real',
      ],
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'R$ 4.999',
      period: '/mês',
      description: 'Solução completa para grandes campanhas',
      features: [
        'Telas ilimitadas',
        'Todas as regiões disponíveis',
        'Upload ilimitado de mídias',
        'Analytics em tempo real',
      ],
      popular: false,
    },
  ]

  return (
    <section id="planos" className="plans-section bg-indigo-dark py-20 px-4 border-t border-gray-700/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Planos para todos os tamanhos
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Escolha o plano ideal para alcançar seus objetivos de marketing
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 border backdrop-blur-sm transition-all duration-300 ${
                plan.popular
                  ? 'bg-gradient-to-br from-purple-900/50 to-cyan-900/50 border-2 border-purple-500/50 hover:border-purple-400 scale-105 relative'
                  : 'bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-700/50 hover:border-purple-500/50'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-cta to-cyan-cta text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Mais Popular
                </div>
              )}
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-gray-400">{plan.period}</span>
              </div>
              <p className="text-gray-300 mb-6">{plan.description}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 text-cyan-cta mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full font-semibold py-3 px-6 rounded-lg transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-r from-purple-cta to-cyan-cta hover:from-purple-600 hover:to-cyan-600 text-white transform hover:scale-105'
                    : 'bg-gray-700 hover:bg-gray-600 text-white'
                }`}
              >
                Escolher plano
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
