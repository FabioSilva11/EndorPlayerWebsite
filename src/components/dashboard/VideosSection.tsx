import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { ref, get, set } from 'firebase/database'
import { db } from '../../lib/firebase'
import { Search, Maximize2, Smartphone, Calendar, Play, Trash2, X, Video } from 'lucide-react'

interface Video {
  id: number
  title: string
  url: string
  orientation: 'landscape' | 'portrait'
  userId: string
  filter?: number
  data_publicacao: string
  views: number
}

export const VideosSection = () => {
  const { currentUser } = useAuth()
  const [videos, setVideos] = useState<Video[]>([])
  const [filteredVideos, setFilteredVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [orientationFilter, setOrientationFilter] = useState<'all' | 'landscape' | 'portrait'>('all')
  const [dateFilter, setDateFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState('newest')
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)

  useEffect(() => {
    if (!currentUser) return

    const loadVideos = async () => {
      try {
        const videosRef = ref(db, 'videos')
        const snapshot = await get(videosRef)

        if (snapshot.exists()) {
          const allVideos = snapshot.val()
          const videosArray = Array.isArray(allVideos) ? allVideos : Object.values(allVideos)
          const userVideos = videosArray.filter(
            (v: any) => v && v.userId === currentUser.uid
          ) as Video[]
          setVideos(userVideos)
        } else {
          setVideos([])
        }
      } catch (error) {
        console.error('Erro ao carregar vídeos:', error)
      } finally {
        setLoading(false)
      }
    }

    loadVideos()
  }, [currentUser])

  useEffect(() => {
    let filtered = [...videos]

    // Filtro por busca
    if (searchTerm.trim()) {
      const term = searchTerm.trim().toLowerCase()
      filtered = filtered.filter((v) => v.title.toLowerCase().includes(term))
    }

    // Filtro por orientação
    if (orientationFilter !== 'all') {
      filtered = filtered.filter((v) => v.orientation === orientationFilter)
    }

    // Filtro por data
    if (dateFilter !== 'all') {
      const now = new Date()
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

      filtered = filtered.filter((v) => {
        if (!v.data_publicacao) return false
        const videoDate = new Date(v.data_publicacao)
        const videoDateOnly = new Date(videoDate.getFullYear(), videoDate.getMonth(), videoDate.getDate())

        switch (dateFilter) {
          case 'today':
            return videoDateOnly.getTime() === today.getTime()
          case 'week':
            const weekAgo = new Date(today)
            weekAgo.setDate(weekAgo.getDate() - 7)
            return videoDateOnly >= weekAgo
          case 'month':
            const monthAgo = new Date(today)
            monthAgo.setDate(monthAgo.getDate() - 30)
            return videoDateOnly >= monthAgo
          case 'thisMonth':
            return videoDate.getMonth() === now.getMonth() && videoDate.getFullYear() === now.getFullYear()
          default:
            return true
        }
      })
    }

    // Ordenação
    filtered.sort((a, b) => {
      switch (sortOrder) {
        case 'newest':
          return new Date(b.data_publicacao).getTime() - new Date(a.data_publicacao).getTime()
        case 'oldest':
          return new Date(a.data_publicacao).getTime() - new Date(b.data_publicacao).getTime()
        case 'viewsDesc':
          return (b.views || 0) - (a.views || 0)
        case 'viewsAsc':
          return (a.views || 0) - (b.views || 0)
        case 'titleAsc':
          return a.title.localeCompare(b.title)
        case 'titleDesc':
          return b.title.localeCompare(a.title)
        default:
          return 0
      }
    })

    setFilteredVideos(filtered)
  }, [videos, searchTerm, orientationFilter, dateFilter, sortOrder])

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Data não disponível'
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const handleDelete = async (videoId: number, videoTitle: string) => {
    if (!confirm(`Tem certeza que deseja excluir o vídeo "${videoTitle}"?\n\nEsta ação não pode ser desfeita.`)) {
      return
    }

    try {
      const videosRef = ref(db, 'videos')
      const snapshot = await get(videosRef)

      if (!snapshot.exists()) {
        alert('Vídeo não encontrado')
        return
      }

      const allVideos = snapshot.val()
      const videosArray = Array.isArray(allVideos) ? allVideos : Object.values(allVideos)

      const videoIndex = videosArray.findIndex((v: any) => v && v.id === videoId)
      if (videoIndex === -1) {
        alert('Vídeo não encontrado')
        return
      }

      // Remover vídeo do array
      const updatedArray = videosArray.filter((_: any, index: number) => index !== videoIndex)

      // Atualizar no Firebase com o array completo
      await set(videosRef, updatedArray)
      
      // Recarregar vídeos localmente
      const updatedVideos = videos.filter((v) => v.id !== videoId)
      setVideos(updatedVideos)

      alert('Vídeo excluído com sucesso!')
    } catch (error) {
      console.error('Erro ao excluir vídeo:', error)
      alert('Erro ao excluir vídeo. Tente novamente.')
    }
  }

  const clearFilters = () => {
    setSearchTerm('')
    setOrientationFilter('all')
    setDateFilter('all')
    setSortOrder('newest')
  }

  const hasActiveFilters = searchTerm.trim() || orientationFilter !== 'all' || dateFilter !== 'all'

  if (loading) {
    return (
      <div>
        <div className="mb-6 lg:mb-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-2 lg:mb-4">
            Meus Vídeos
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-300">
            Gerencie seus vídeos publicados
          </p>
        </div>
        <div className="text-center py-8 lg:py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 lg:h-12 lg:w-12 border-b-2 border-cyan-cta mb-2 lg:mb-4"></div>
          <p className="text-gray-400 text-sm lg:text-base">Carregando vídeos...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6 lg:mb-12">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-2 lg:mb-4">
          Meus Vídeos
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-300">
          Gerencie seus vídeos publicados
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 lg:mb-6">
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white flex items-center gap-2 lg:gap-3">
          <Video className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-cyan-cta" />
          Vídeos Publicados
        </h2>
        <span className="text-xs sm:text-sm text-gray-400 bg-gray-800/50 px-3 py-1.5 lg:px-4 lg:py-2 rounded-lg">
          {filteredVideos.length} {filteredVideos.length === 1 ? 'vídeo' : 'vídeos'}
        </span>
      </div>

      {/* Filtros */}
      <div className="bg-gray-800/30 rounded-xl lg:rounded-2xl p-3 lg:p-6 border border-gray-700/50 backdrop-blur-sm mb-4 lg:mb-6">
        <div className="flex flex-col lg:flex-row gap-2 lg:gap-4">
          <div className="flex-1">
            <label className="block text-xs lg:text-sm font-medium text-gray-300 mb-1 lg:mb-2">
              <Search className="w-3 h-3 lg:w-4 lg:h-4 inline mr-1 lg:mr-2" />
              Buscar por título
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Digite o título..."
              className="w-full px-3 lg:px-4 py-2 lg:py-3 text-sm lg:text-base bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-cta transition-colors"
            />
          </div>

          <div className="lg:w-48">
            <label className="block text-xs lg:text-sm font-medium text-gray-300 mb-1 lg:mb-2">
              <Maximize2 className="w-3 h-3 lg:w-4 lg:h-4 inline mr-1 lg:mr-2" />
              Orientação
            </label>
            <select
              value={orientationFilter}
              onChange={(e) => setOrientationFilter(e.target.value as any)}
              className="w-full px-3 lg:px-4 py-2 lg:py-3 text-sm lg:text-base bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-cta transition-colors"
            >
              <option value="all">Todas</option>
              <option value="landscape">Horizontal</option>
              <option value="portrait">Vertical</option>
            </select>
          </div>

          <div className="lg:w-56">
            <label className="block text-xs lg:text-sm font-medium text-gray-300 mb-1 lg:mb-2">
              <Calendar className="w-3 h-3 lg:w-4 lg:h-4 inline mr-1 lg:mr-2" />
              Período
            </label>
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full px-3 lg:px-4 py-2 lg:py-3 text-sm lg:text-base bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-cta transition-colors"
            >
              <option value="all">Todas as datas</option>
              <option value="today">Hoje</option>
              <option value="week">Últimos 7 dias</option>
              <option value="month">Últimos 30 dias</option>
              <option value="thisMonth">Este mês</option>
            </select>
          </div>

          <div className="lg:w-56">
            <label className="block text-xs lg:text-sm font-medium text-gray-300 mb-1 lg:mb-2">
              Ordenar por
            </label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-full px-3 lg:px-4 py-2 lg:py-3 text-sm lg:text-base bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-cta transition-colors"
            >
              <option value="newest">Mais recente</option>
              <option value="oldest">Mais antigo</option>
              <option value="viewsDesc">Mais visualizações</option>
              <option value="viewsAsc">Menos visualizações</option>
              <option value="titleAsc">Título (A-Z)</option>
              <option value="titleDesc">Título (Z-A)</option>
            </select>
          </div>

          <div className="lg:flex items-end">
            <button
              onClick={clearFilters}
              className="w-full lg:w-auto px-3 lg:px-4 py-2 lg:py-3 text-sm lg:text-base bg-gray-700/50 hover:bg-gray-700 text-gray-300 font-semibold rounded-lg transition-colors flex items-center justify-center gap-1 lg:gap-2"
            >
              <X className="w-3 h-3 lg:w-4 lg:h-4" />
              Limpar
            </button>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="mt-4 text-sm text-gray-400">
            Mostrando {filteredVideos.length} de {videos.length} vídeo{videos.length !== 1 ? 's' : ''}
          </div>
        )}
      </div>

      {/* Lista de Vídeos */}
      {filteredVideos.length === 0 ? (
        <div className="bg-gray-800/30 rounded-xl lg:rounded-2xl p-6 lg:p-12 border border-gray-700/50 backdrop-blur-sm text-center">
          <Video className="w-10 h-10 lg:w-16 lg:h-16 text-gray-600 mx-auto mb-2 lg:mb-4" />
          <p className="text-gray-400 text-sm lg:text-lg mb-1 lg:mb-2">
            {videos.length === 0
              ? 'Você ainda não publicou nenhum vídeo'
              : 'Nenhum vídeo encontrado com os filtros selecionados'}
          </p>
          <p className="text-gray-500 text-xs lg:text-sm">
            {videos.length === 0
              ? 'Seus vídeos aparecerão aqui quando você publicá-los'
              : 'Tente ajustar os filtros para encontrar seus vídeos'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
          {filteredVideos.map((video, index) => (
            <div
              key={`${video.id}-${index}-${video.userId}`}
              className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-lg lg:rounded-xl p-3 lg:p-6 border border-gray-700/50 hover:border-purple-500/50 transition-all backdrop-blur-sm"
            >
              <div className="mb-2 lg:mb-4 relative">
                <video
                  className="w-full rounded-lg bg-gray-900 aspect-video object-cover"
                  preload="metadata"
                  muted
                >
                  <source src={video.url} type="video/mp4" />
                </video>
                <div className="absolute top-1 lg:top-2 right-1 lg:right-2 bg-black/70 px-1.5 lg:px-2 py-0.5 lg:py-1 rounded text-xs text-white">
                  {video.views || 0} visualizações
                </div>
              </div>

              <h3 className="text-base lg:text-xl font-bold text-white mb-1 lg:mb-2 line-clamp-2">
                {video.title || 'Sem título'}
              </h3>

              <div className="flex items-center justify-between text-xs lg:text-sm text-gray-400 mb-2 lg:mb-4">
                <div className="flex items-center gap-1 lg:gap-2">
                  {video.orientation === 'landscape' ? (
                    <Maximize2 className="w-3 h-3 lg:w-4 lg:h-4 text-cyan-cta" />
                  ) : (
                    <Smartphone className="w-3 h-3 lg:w-4 lg:h-4 text-purple-cta" />
                  )}
                  <span>{video.orientation === 'landscape' ? 'Horizontal' : 'Vertical'}</span>
                </div>
                <span className="text-xs">ID: {video.id}</span>
              </div>

              <div className="flex items-center gap-1 lg:gap-2 text-xs text-gray-500 mb-2 lg:mb-4">
                <Calendar className="w-3 h-3 lg:w-4 lg:h-4" />
                <span>{formatDate(video.data_publicacao)}</span>
              </div>

              <div className="flex gap-1.5 lg:gap-2">
                <button
                  onClick={() => setSelectedVideo(video)}
                  className="flex-1 bg-purple-cta/20 hover:bg-purple-cta/30 text-purple-cta text-center py-1.5 lg:py-2 px-2 lg:px-4 rounded-lg transition-colors text-xs lg:text-sm font-semibold flex items-center justify-center gap-1 lg:gap-2"
                >
                  <Play className="w-3 h-3 lg:w-4 lg:h-4" />
                  <span className="hidden sm:inline">Assistir</span>
                </button>
                <button
                  onClick={() => handleDelete(video.id, video.title)}
                  className="bg-red-600/20 hover:bg-red-600/30 text-red-400 py-1.5 lg:py-2 px-2 lg:px-4 rounded-lg transition-colors text-xs lg:text-sm flex items-center justify-center gap-1 lg:gap-2"
                  title="Excluir vídeo"
                >
                  <Trash2 className="w-3 h-3 lg:w-4 lg:h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal de Player */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="relative w-full max-w-6xl mx-4 bg-gray-900 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 bg-gray-800/50 border-b border-gray-700">
              <h3 className="text-xl font-bold text-white line-clamp-1">{selectedVideo.title}</h3>
              <button
                onClick={() => setSelectedVideo(null)}
                className="text-gray-400 hover:text-white transition-colors p-2"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="relative w-full bg-black aspect-video">
              <video
                src={selectedVideo.url}
                className="w-full h-full"
                controls
                autoPlay
                playsInline
              >
                Seu navegador não suporta vídeo HTML5.
              </video>
            </div>
            <div className="p-6 bg-gray-800/30">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2 text-gray-400">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(selectedVideo.data_publicacao)}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  {selectedVideo.orientation === 'landscape' ? (
                    <Maximize2 className="w-4 h-4" />
                  ) : (
                    <Smartphone className="w-4 h-4" />
                  )}
                  <span>{selectedVideo.orientation === 'landscape' ? 'Horizontal' : 'Vertical'}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <Play className="w-4 h-4" />
                  <span>{selectedVideo.views || 0} visualizações</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}