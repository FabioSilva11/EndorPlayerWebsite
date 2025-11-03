export const Brands = () => {
  const brandsList1 = [
    { name: 'Magazine Luiza', category: 'Varejo' },
    { name: 'Renner', category: 'Moda' },
    { name: 'C&A', category: 'Moda' },
    { name: 'Pão de Açúcar', category: 'Supermercado' },
    { name: 'Carrefour', category: 'Supermercado' },
    { name: 'Havaianas', category: 'Calçados' },
    { name: 'O Boticário', category: 'Cosméticos' },
    { name: 'Natura', category: 'Cosméticos' },
    { name: 'Subway', category: 'Alimentação' },
    { name: "McDonald's", category: 'Alimentação' },
    { name: 'Burger King', category: 'Alimentação' },
    { name: 'Spoleto', category: 'Alimentação' },
    { name: 'Coca-Cola', category: 'Bebidas' },
    { name: 'Pepsi', category: 'Bebidas' },
    { name: 'Ambev', category: 'Bebidas' },
    { name: 'Samsung', category: 'Eletrônicos' },
    { name: 'Apple', category: 'Tecnologia' },
    { name: 'Nike', category: 'Esportes' },
    { name: 'Adidas', category: 'Esportes' },
    { name: 'LG', category: 'Eletrônicos' },
    { name: 'Sony', category: 'Eletrônicos' },
  ]

  const brandsList2 = [
    { name: 'Amazon', category: 'E-commerce' },
    { name: 'Mercado Livre', category: 'E-commerce' },
    { name: 'Americanas', category: 'Varejo' },
    { name: 'Casas Bahia', category: 'Varejo' },
    { name: 'Zara', category: 'Moda' },
    { name: 'H&M', category: 'Moda' },
    { name: 'Walmart', category: 'Supermercado' },
    { name: 'Extra', category: 'Supermercado' },
    { name: 'Bradesco', category: 'Financeiro' },
    { name: 'Itaú', category: 'Financeiro' },
    { name: 'Santander', category: 'Financeiro' },
    { name: 'Vivo', category: 'Telecomunicações' },
    { name: 'Claro', category: 'Telecomunicações' },
    { name: 'TIM', category: 'Telecomunicações' },
    { name: 'Petrobras', category: 'Energia' },
    { name: 'Vale', category: 'Mineração' },
    { name: 'Embraer', category: 'Aviação' },
    { name: 'Gol', category: 'Avião' },
    { name: 'Latam', category: 'Avião' },
    { name: 'Unilever', category: 'Consumo' },
    { name: 'Procter & Gamble', category: 'Consumo' },
  ]

  const BrandCard = ({ name, category }: { name: string; category: string }) => (
    <div className="bg-white/5 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-white/10 transition-colors backdrop-blur-sm min-h-[140px] min-w-[200px] flex-shrink-0">
      <div className="text-white font-bold text-base mb-2">{name}</div>
      <div className="text-xs text-gray-400">{category}</div>
    </div>
  )

  return (
    <section id="marcas" className="brands-section bg-indigo-dark py-20 px-4 border-t border-gray-700/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Marcas que confiam na gente
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Empresas líderes em seus segmentos já anunciam conosco e alcançam milhares de pessoas todos os dias
          </p>
        </div>

        {/* Container para os carrosséis infinitos */}
        <div className="overflow-hidden mb-8 relative space-y-8">
          {/* Primeira lista: vai para a direita */}
          <div className="overflow-hidden">
            <div className="flex animate-scroll-right whitespace-nowrap">
              <div className="flex gap-6 inline-flex">
                {brandsList1.map((brand, index) => (
                  <BrandCard key={index} name={brand.name} category={brand.category} />
                ))}
              </div>
              {/* Duplicação para efeito infinito */}
              <div className="flex gap-6 inline-flex ml-6">
                {brandsList1.map((brand, index) => (
                  <BrandCard key={`duplicate-1-${index}`} name={brand.name} category={brand.category} />
                ))}
              </div>
            </div>
          </div>

          {/* Segunda lista: vai para a esquerda */}
          <div className="overflow-hidden">
            <div className="flex animate-scroll-left whitespace-nowrap">
              <div className="flex gap-6 inline-flex">
                {brandsList2.map((brand, index) => (
                  <BrandCard key={index} name={brand.name} category={brand.category} />
                ))}
              </div>
              {/* Duplicação para efeito infinito */}
              <div className="flex gap-6 inline-flex ml-6">
                {brandsList2.map((brand, index) => (
                  <BrandCard key={`duplicate-2-${index}`} name={brand.name} category={brand.category} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-gray-400 text-lg mt-8">
          <strong className="text-white">+ de 500 marcas</strong> anunciando atualmente
        </p>
      </div>
    </section>
  )
}
