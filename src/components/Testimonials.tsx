import { Quote } from 'lucide-react'

export const Testimonials = () => {
  const testimonials = [
    {
      quote:
        'Aumentamos nossa visibilidade em 300% nos bairros onde anunciamos. O retorno foi imediato e mensurável.',
      author: 'Carlos Silva',
      role: 'Diretor de Marketing',
      company: 'Rede de Farmácias Popular',
    },
    {
      quote:
        'A plataforma é super intuitiva. Em minutos consegui colocar nossos anúncios em academias e centros comerciais estratégicos.',
      author: 'Marina Santos',
      role: 'Gerente de Vendas',
      company: 'Academia FitLife',
    },
    {
      quote:
        'Nunca foi tão fácil anunciar. Escolhi os locais próximos ao meu negócio e vi o resultado na primeira semana.',
      author: 'Roberto Oliveira',
      role: 'CEO',
      company: 'Cafeteria Grão Nobre',
    },
  ]

  return (
    <section id="depoimentos" className="testimonials-section bg-indigo-dark py-12 lg:py-20 px-4 border-t border-gray-700/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-2 lg:mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto">
            Histórias reais de empresas que transformaram sua presença digital
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl lg:rounded-2xl p-4 lg:p-8 border border-gray-700/50 backdrop-blur-sm hover:border-purple-500/50 transition-all"
            >
              <div className="mb-4 lg:mb-6">
                <Quote className="w-8 h-8 lg:w-12 lg:h-12 text-purple-cta mb-2 lg:mb-4" />
                <p className="text-sm lg:text-base text-gray-300 italic leading-relaxed">
                  "{testimonial.quote}"
                </p>
              </div>
              <div className="border-t border-gray-700 pt-4 lg:pt-6">
                <p className="text-white font-semibold text-base lg:text-lg">{testimonial.author}</p>
                <p className="text-gray-400 text-sm lg:text-base">{testimonial.role}</p>
                <p className="text-gray-500 text-xs lg:text-sm mt-1">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
