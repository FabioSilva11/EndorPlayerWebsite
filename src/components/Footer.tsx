import { Mail, Phone, MapPin } from 'lucide-react'

export const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-8 lg:py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-6 lg:mb-8">
          <div className="sm:col-span-2">
            <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 lg:mb-4">displays hub Ads</h3>
            <p className="text-sm lg:text-base text-gray-400 leading-relaxed mb-2 lg:mb-4">
              A plataforma que conecta sua marca a milhares de telas digitais em todo o Brasil. Anuncie de forma simples, inteligente e eficaz.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-2 lg:mb-4 text-sm lg:text-base">Links Rápidos</h4>
            <ul className="space-y-1 lg:space-y-2">
              <li>
                <a href="#como-funciona" className="text-xs lg:text-sm text-gray-400 hover:text-cyan-cta transition-colors">
                  Como Funciona
                </a>
              </li>
              <li>
                <a href="#planos" className="text-xs lg:text-sm text-gray-400 hover:text-cyan-cta transition-colors">
                  Planos
                </a>
              </li>
              <li>
                <a href="#regioes" className="text-xs lg:text-sm text-gray-400 hover:text-cyan-cta transition-colors">
                  Regiões
                </a>
              </li>
              <li>
                <a href="#" className="text-xs lg:text-sm text-gray-400 hover:text-cyan-cta transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-2 lg:mb-4 text-sm lg:text-base">Contato</h4>
            <ul className="space-y-1 lg:space-y-2">
              <li className="text-xs lg:text-sm text-gray-400 flex items-center">
                <Mail className="w-3 h-3 lg:w-4 lg:h-4 inline mr-1 lg:mr-2" />
                contato@displayshub.com.br
              </li>
              <li className="text-xs lg:text-sm text-gray-400 flex items-center">
                <Phone className="w-3 h-3 lg:w-4 lg:h-4 inline mr-1 lg:mr-2" />
                (11) 9999-9999
              </li>
              <li className="text-xs lg:text-sm text-gray-400 flex items-center">
                <MapPin className="w-3 h-3 lg:w-4 lg:h-4 inline mr-1 lg:mr-2" />
                São Paulo, SP
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-4 lg:pt-8 text-center">
          <p className="text-xs lg:text-sm text-gray-400">
            © 2025 displays hub Ads. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
