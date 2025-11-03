export const Regions = () => {
  const regions = [
    { name: 'São Paulo', displays: '2500', description: 'Shopping centers, academias, restaurantes' },
    { name: 'Rio de Janeiro', displays: '1800', description: 'Praias, centros comerciais, hotéis' },
    { name: 'Brasília', displays: '950', description: 'Prédios corporativos, aeroporto, shopping centers' },
    { name: 'Minas Gerais', displays: '1200', description: 'Cafeterias, shopping centers, universidades' },
    { name: 'Curitiba', displays: '850', description: 'Centros comerciais, parques, áreas empresariais' },
    { name: 'Porto Alegre', displays: '720', description: 'Shopping centers, bares, restaurantes' },
    { name: 'Salvador', displays: '680', description: 'Praias, centro histórico, hotéis' },
    { name: 'Recife', displays: '590', description: 'Shopping centers, praias, restaurantes' },
    { name: 'Fortaleza', displays: '640', description: 'Praias, shopping centers, hotéis' },
    { name: 'Belo Horizonte', displays: '980', description: 'Shopping centers, bares, áreas comerciais' },
    { name: 'Goiânia', displays: '450', description: 'Shopping centers, restaurantes, academias' },
    { name: 'Campinas', displays: '520', description: 'Shopping centers, universidades, áreas comerciais' },
    { name: 'Vitória', displays: '380', description: 'Praias, shopping centers, hotéis' },
    { name: 'Florianópolis', displays: '410', description: 'Praias, shopping centers, restaurantes' },
    { name: 'João Pessoa', displays: '320', description: 'Praias, shopping centers, áreas turísticas' },
    { name: 'Natal', displays: '360', description: 'Praias, shopping centers, hotéis' },
    { name: 'Maceió', displays: '340', description: 'Praias, shopping centers, restaurantes' },
    { name: 'Aracaju', displays: '280', description: 'Shopping centers, praias, áreas comerciais' },
    { name: 'Belém', displays: '550', description: 'Shopping centers, áreas comerciais, hotéis' },
    { name: 'São Luís', displays: '420', description: 'Centro histórico, shopping centers, restaurantes' },
    { name: 'Teresina', displays: '310', description: 'Shopping centers, áreas comerciais, universidades' },
    { name: 'Cuiabá', displays: '380', description: 'Shopping centers, áreas comerciais, restaurantes' },
    { name: 'Campo Grande', displays: '350', description: 'Shopping centers, áreas comerciais, hotéis' },
    { name: 'Rio Branco', displays: '240', description: 'Shopping centers, áreas comerciais' },
    { name: 'Macapá', displays: '260', description: 'Shopping centers, áreas comerciais, hotéis' },
    { name: 'Boa Vista', displays: '220', description: 'Shopping centers, áreas comerciais' },
    { name: 'Palmas', displays: '280', description: 'Shopping centers, áreas comerciais, hotéis' },
    { name: 'Santos', displays: '480', description: 'Praias, shopping centers, restaurantes' },
    { name: 'Ribeirão Preto', displays: '430', description: 'Shopping centers, áreas comerciais, restaurantes' },
    { name: 'Sorocaba', displays: '390', description: 'Shopping centers, áreas comerciais, academias' },
  ]

  const comingSoonRegions = [
    'Manaus - Em breve',
    'Porto Velho - Em breve',
    'Brasília Expansão - Em breve',
    'Uberlândia - Em breve',
    'Juiz de Fora - Em breve',
    'Londrina - Em breve',
    'Maringá - Em breve',
    'Caxias do Sul - Em breve',
    'Bauru - Em breve',
    'Piracicaba - Em breve',
  ]

  return (
    <section id="regioes" className="regions-section bg-indigo-dark py-20 px-4 border-t border-gray-700/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Regiões disponíveis
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Sua marca presente onde seu público está. Escolha as melhores localidades para seu negócio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {regions.map((region, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-purple-900/30 to-cyan-900/30 rounded-lg lg:rounded-xl p-4 lg:p-6 border border-purple-500/20 hover:border-purple-400/50 transition-all backdrop-blur-sm"
            >
              <div className="flex justify-between items-start mb-2 lg:mb-4">
                <h3 className="text-lg lg:text-2xl font-bold text-white">{region.name}</h3>
                <span className="text-xl lg:text-3xl font-bold bg-gradient-to-r from-purple-cta to-cyan-cta bg-clip-text text-transparent">
                  {region.displays}
                </span>
              </div>
              <p className="text-gray-400 mb-1 lg:mb-2 font-semibold text-xs lg:text-sm">displays</p>
              <p className="text-gray-300 text-xs lg:text-sm">{region.description}</p>
            </div>
          ))}
        </div>

        {/* Regiões em Breve */}
        <div className="text-center mt-12">
          <p className="text-gray-400 mb-6 text-lg">Mais regiões sendo adicionadas constantemente</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {comingSoonRegions.map((region, index) => (
              <span
                key={index}
                className="bg-gray-800/50 px-4 py-3 rounded-lg text-gray-300 text-center"
              >
                {region}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
