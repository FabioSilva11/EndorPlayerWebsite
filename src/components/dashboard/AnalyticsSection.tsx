import { useEffect, useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { ref, onValue, off } from 'firebase/database'
import { db } from '../../lib/firebase'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar, Pie, Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

export const AnalyticsSection = () => {
  const { currentUser } = useAuth()
  const [loading, setLoading] = useState(true)
  const [videos, setVideos] = useState<any[]>([])
  const [stats, setStats] = useState({
    totalVideos: 0,
    totalViews: 0,
    averageViews: 0,
    landscapeVideos: 0,
    portraitVideos: 0,
  })

  useEffect(() => {
    if (!currentUser) return

    const videosRef = ref(db, 'videos')
    const unsubscribe = onValue(videosRef, (snapshot) => {
      if (snapshot.exists()) {
        const allVideos = snapshot.val()
        const filteredVideos = Array.isArray(allVideos)
          ? allVideos.filter((v: any) => v && v.userId === currentUser.uid)
          : Object.values(allVideos).filter((v: any) => v && v.userId === currentUser.uid)

        setVideos(filteredVideos)
        
        const totalVideos = filteredVideos.length
        const totalViews = filteredVideos.reduce((sum: number, v: any) => sum + (v.views || 0), 0)
        const averageViews = totalVideos > 0 ? Math.round(totalViews / totalVideos) : 0
        const landscapeVideos = filteredVideos.filter((v: any) => v.orientation === 'landscape').length
        const portraitVideos = filteredVideos.filter((v: any) => v.orientation === 'portrait').length

        setStats({
          totalVideos,
          totalViews,
          averageViews,
          landscapeVideos,
          portraitVideos,
        })
      } else {
        setVideos([])
        setStats({
          totalVideos: 0,
          totalViews: 0,
          averageViews: 0,
          landscapeVideos: 0,
          portraitVideos: 0,
        })
      }
      setLoading(false)
    })

    return () => {
      off(videosRef)
    }
  }, [currentUser])

  if (loading) {
    return (
      <div className="text-center py-8 lg:py-12">
        <div className="inline-block animate-spin rounded-full h-8 w-8 lg:h-12 lg:w-12 border-b-2 border-cyan-cta mb-2 lg:mb-4"></div>
        <p className="text-gray-400 text-sm lg:text-base">Carregando analytics...</p>
      </div>
    )
  }

  if (videos.length === 0) {
    return (
      <div>
        <div className="mb-6 lg:mb-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-2 lg:mb-4">
            Analytics
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-300">
            Estatísticas e métricas dos seus vídeos
          </p>
        </div>
        <div className="bg-gray-800/30 rounded-2xl p-12 border border-gray-700/50 backdrop-blur-sm text-center">
          <p className="text-gray-400 text-lg mb-2">Nenhum dado disponível</p>
          <p className="text-gray-500 text-sm">Publique vídeos para ver as estatísticas</p>
        </div>
      </div>
    )
  }

  const viewsData = {
    labels: videos.slice(0, 10).map((v: any) => {
      const title = v.title || 'Sem título'
      return title.length > 20 ? title.substring(0, 20) + '...' : title
    }),
    datasets: [
      {
        label: 'Visualizações',
        data: videos.slice(0, 10).map((v: any) => v.views || 0),
        backgroundColor: 'rgba(147, 51, 234, 0.8)',
        borderColor: 'rgba(147, 51, 234, 1)',
        borderWidth: 1,
      },
    ],
  }

  const lineData = {
    labels: videos
      .sort((a: any, b: any) => new Date(a.data_publicacao).getTime() - new Date(b.data_publicacao).getTime())
      .slice(-7)
      .map((v: any) => {
        const date = new Date(v.data_publicacao)
        return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })
      }),
    datasets: [
      {
        label: 'Visualizações',
        data: videos
          .sort((a: any, b: any) => new Date(a.data_publicacao).getTime() - new Date(b.data_publicacao).getTime())
          .slice(-7)
          .map((v: any) => v.views || 0),
        borderColor: 'rgba(6, 182, 212, 1)',
        backgroundColor: 'rgba(6, 182, 212, 0.2)',
        tension: 0.4,
      },
    ],
  }

  const topVideosData = {
    labels: videos
      .sort((a: any, b: any) => (b.views || 0) - (a.views || 0))
      .slice(0, 5)
      .map((v: any) => {
        const title = v.title || 'Sem título'
        return title.length > 15 ? title.substring(0, 15) + '...' : title
      }),
    datasets: [
      {
        label: 'Visualizações',
        data: videos
          .sort((a: any, b: any) => (b.views || 0) - (a.views || 0))
          .slice(0, 5)
          .map((v: any) => v.views || 0),
        backgroundColor: 'rgba(147, 51, 234, 0.8)',
        borderColor: 'rgba(147, 51, 234, 1)',
        borderWidth: 1,
      },
    ],
  }

  const orientationData = {
    labels: ['Horizontal', 'Vertical'],
    datasets: [
      {
        data: [stats.landscapeVideos, stats.portraitVideos],
        backgroundColor: ['rgba(6, 182, 212, 0.8)', 'rgba(147, 51, 234, 0.8)'],
        borderColor: ['rgba(6, 182, 212, 1)', 'rgba(147, 51, 234, 1)'],
        borderWidth: 1,
      },
    ],
  }

  const statsCards = [
    { label: 'Total de Vídeos', value: stats.totalVideos, color: 'from-purple-cta to-cyan-cta' },
    { label: 'Total de Visualizações', value: stats.totalViews.toLocaleString('pt-BR'), color: 'from-cyan-cta to-purple-cta' },
    { label: 'Média de Visualizações', value: stats.averageViews.toLocaleString('pt-BR'), color: 'from-purple-cta to-cyan-cta' },
    { label: 'Vídeos Horizontais', value: stats.landscapeVideos, color: 'from-cyan-cta to-purple-cta' },
  ]

  return (
    <div>
      <div className="mb-6 lg:mb-12">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-2 lg:mb-4">
          Analytics
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-300">
          Estatísticas e métricas dos seus vídeos
        </p>
      </div>

      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6 mb-4 lg:mb-8">
        {statsCards.map((card, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-purple-900/30 to-cyan-900/30 rounded-xl lg:rounded-2xl p-4 lg:p-6 border border-purple-500/20 backdrop-blur-sm"
          >
            <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r bg-clip-text text-transparent mb-2" style={{ backgroundImage: `linear-gradient(to right, ${card.color.includes('purple') ? '#9333ea' : '#06b6d4'}, ${card.color.includes('cyan') ? '#06b6d4' : '#9333ea'})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {card.value}
            </div>
            <h3 className="text-sm lg:text-base font-semibold text-white">{card.label}</h3>
          </div>
        ))}
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-gray-800/30 rounded-2xl p-6 border border-gray-700/50 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-white mb-4">Visualizações por Vídeo</h3>
          <div className="h-64">
            <Bar
              data={viewsData}
              options={{
                maintainAspectRatio: false,
                responsive: true,
                plugins: { legend: { display: false } },
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: { color: '#9CA3AF' },
                    grid: { color: 'rgba(156, 163, 175, 0.1)' },
                  },
                  x: {
                    ticks: { color: '#9CA3AF', maxRotation: 45, minRotation: 45 },
                    grid: { display: false },
                  },
                },
              }}
            />
          </div>
        </div>

        <div className="bg-gray-800/30 rounded-2xl p-6 border border-gray-700/50 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-white mb-4">Distribuição por Orientação</h3>
          <div className="h-64">
            <Pie
              data={orientationData}
              options={{
                maintainAspectRatio: false,
                responsive: true,
                plugins: {
                  legend: {
                    position: 'bottom',
                    labels: { color: '#FFFFFF', padding: 15 },
                  },
                },
              }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-gray-800/30 rounded-2xl p-6 border border-gray-700/50 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-white mb-4">Evolução de Visualizações</h3>
          <div className="h-64">
            <Line
              data={lineData}
              options={{
                maintainAspectRatio: false,
                responsive: true,
                plugins: { legend: { display: false } },
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: { color: '#9CA3AF' },
                    grid: { color: 'rgba(156, 163, 175, 0.1)' },
                  },
                  x: {
                    ticks: { color: '#9CA3AF' },
                    grid: { display: false },
                  },
                },
              }}
            />
          </div>
        </div>

        <div className="bg-gray-800/30 rounded-2xl p-6 border border-gray-700/50 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-white mb-4">Top 5 Vídeos Mais Visualizados</h3>
          <div className="h-64">
            <Bar
              data={topVideosData}
              options={{
                maintainAspectRatio: false,
                responsive: true,
                indexAxis: 'y' as const,
                plugins: { legend: { display: false } },
                scales: {
                  x: {
                    beginAtZero: true,
                    ticks: { color: '#9CA3AF' },
                    grid: { color: 'rgba(156, 163, 175, 0.1)' },
                  },
                  y: {
                    ticks: { color: '#9CA3AF' },
                    grid: { display: false },
                  },
                },
              }}
            />
          </div>
        </div>
      </div>

      {/* Tabela de Performance */}
      {videos.length > 0 && (
        <div className="bg-gray-800/30 rounded-2xl p-6 border border-gray-700/50 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-white mb-4">Performance dos Vídeos</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4 text-gray-300 font-semibold">Título</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-semibold">Orientação</th>
                  <th className="text-right py-3 px-4 text-gray-300 font-semibold">Visualizações</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-semibold">Data</th>
                </tr>
              </thead>
              <tbody>
                {videos.slice(0, 10).map((video: any, index: number) => (
                  <tr key={`analytics-${video.id}-${video.userId}-${index}-${video.data_publicacao || ''}`} className="border-b border-gray-700/50 hover:bg-gray-800/50 transition-colors">
                    <td className="py-3 px-4 text-white">{video.title || 'Sem título'}</td>
                    <td className="py-3 px-4 text-gray-400">
                      {video.orientation === 'landscape' ? 'Horizontal' : 'Vertical'}
                    </td>
                    <td className="py-3 px-4 text-right text-cyan-cta font-semibold">
                      {video.views || 0}
                    </td>
                    <td className="py-3 px-4 text-gray-400">
                      {video.data_publicacao
                        ? new Date(video.data_publicacao).toLocaleDateString('pt-BR')
                        : 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
