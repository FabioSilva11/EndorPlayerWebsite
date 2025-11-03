import { useState, useRef } from 'react'
import { Upload, X, Video, Loader2 } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { ref, get, set } from 'firebase/database'
import { db } from '../../lib/firebase'

export const PublishSection = () => {
  const { currentUser } = useAuth()
  const [title, setTitle] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [orientation, setOrientation] = useState<'landscape' | 'portrait'>('landscape')
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoPreviewRef = useRef<HTMLVideoElement>(null)

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (!selectedFile) return

    if (!selectedFile.type.startsWith('video/')) {
      setError('Por favor, selecione um arquivo de vídeo válido')
      return
    }

    setFile(selectedFile)
    setError('')

    const url = URL.createObjectURL(selectedFile)
    setPreviewUrl(url)

    // Detectar orientação automaticamente
    const video = document.createElement('video')
    video.preload = 'metadata'
    video.src = url
    video.onloadedmetadata = () => {
      const width = video.videoWidth
      const height = video.videoHeight
      if (width > height) {
        setOrientation('landscape')
      } else {
        setOrientation('portrait')
      }
    }
  }

  const removePreview = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl)
    }
    setFile(null)
    setPreviewUrl(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const getNextVideoId = async () => {
    const countersRef = ref(db, 'counters/next_video_id')
    const videosRef = ref(db, 'videos')

    try {
      const counterSnapshot = await get(countersRef)
      if (counterSnapshot.exists()) {
        const nextId = counterSnapshot.val()
        await set(ref(db, 'counters/next_video_id'), nextId + 1)
        return nextId
      } else {
        const videosSnapshot = await get(videosRef)
        if (videosSnapshot.exists()) {
          const videos = videosSnapshot.val()
          const videosArray = Array.isArray(videos) ? videos : []
          const maxId = videosArray.reduce((max: number, video: any) => {
            return video && video.id ? Math.max(max, video.id) : max
          }, 0)
          const nextId = maxId + 1
          await set(ref(db, 'counters/next_video_id'), nextId + 1)
          return nextId
        } else {
          await set(ref(db, 'counters/next_video_id'), 2)
          return 1
        }
      }
    } catch (error) {
      console.error('Erro ao obter próximo ID:', error)
      throw error
    }
  }

  const uploadVideoToAPI = async (file: File, filter?: number): Promise<string> => {
    return new Promise((resolve, reject) => {
      const formData = new FormData()
      formData.append('video', file)
      if (filter !== undefined) {
        formData.append('filter', String(filter))
      }

      const xhr = new XMLHttpRequest()

      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable) {
          const progress = (e.loaded / e.total) * 100
          setUploadProgress(progress)
        }
      })

      xhr.addEventListener('load', () => {
        if (xhr.status === 200) {
          try {
            const response = JSON.parse(xhr.responseText)
            if (response.success && response.url) {
              resolve(response.url)
            } else {
              reject(new Error(response.error || 'Resposta inválida da API'))
            }
          } catch (error: any) {
            reject(new Error('Erro ao processar resposta da API'))
          }
        } else {
          try {
            const errorResponse = JSON.parse(xhr.responseText)
            reject(new Error(errorResponse.error || `Erro HTTP ${xhr.status}`))
          } catch {
            reject(new Error(`Erro ao enviar vídeo: HTTP ${xhr.status}`))
          }
        }
      })

      xhr.addEventListener('error', () => {
        reject(new Error('Erro de rede ao enviar vídeo'))
      })

      xhr.open('POST', 'https://rootapi.site/dowload.php')
      xhr.send(formData)
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!currentUser) {
      setError('Você precisa estar logado para publicar vídeos')
      return
    }

    if (!title.trim() || !file || !orientation) {
      setError('Todos os campos são obrigatórios')
      return
    }

    setUploading(true)
    setUploadProgress(0)

    try {
      // Buscar filter do usuário
      const userRef = ref(db, `users/${currentUser.uid}`)
      const userSnap = await get(userRef)
      const userData: any = userSnap.exists() ? userSnap.val() : null
      const userFilter: number | undefined =
        typeof userData?.filter === 'number'
          ? userData.filter
          : (userData?.filter != null ? Number(userData.filter) : undefined)

      // Upload do vídeo para API (enviando filter)
      const videoUrl = await uploadVideoToAPI(file, userFilter)

      // Obter próximo ID
      const videoId = await getNextVideoId()

      // Buscar array de vídeos
      const videosRef = ref(db, 'videos')
      const videosSnapshot = await get(videosRef)
      const videos = videosSnapshot.exists() ? videosSnapshot.val() : []
      const videosArray = Array.isArray(videos) ? videos : []

      // Criar novo vídeo
      const newVideo = {
        id: videoId,
        title: title.trim(),
        url: videoUrl,
        orientation,
        userId: currentUser.uid,
        filter: userFilter,
        data_publicacao: new Date().toISOString(),
        views: 0,
      }

      // Adicionar ao array
      videosArray.push(newVideo)

      // Salvar no Firebase
      await set(videosRef, videosArray)

      setSuccess('Vídeo publicado com sucesso!')
      
      // Limpar formulário
      setTitle('')
      setFile(null)
      setPreviewUrl(null)
      setOrientation('landscape')
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }

      // Recarregar página após 1 segundo
      setTimeout(() => {
        window.location.reload()
      }, 1000)
    } catch (err: any) {
      setError(`Erro ao publicar vídeo: ${err.message || 'Erro desconhecido'}`)
    } finally {
      setUploading(false)
      setUploadProgress(0)
    }
  }

  return (
    <div>
      <div className="mb-6 lg:mb-12">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-2 lg:mb-4">
          Publicar Vídeo
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-300">
          Adicione um novo vídeo à sua biblioteca
        </p>
      </div>

      <div className="max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8">
          {/* Formulário à esquerda */}
          <form onSubmit={handleSubmit} className="bg-gray-800/30 rounded-xl lg:rounded-2xl p-4 lg:p-8 border border-gray-700/50 backdrop-blur-sm space-y-4 lg:space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Título do Vídeo <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-cta transition-colors"
                placeholder="Digite o título do vídeo"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Arquivo de Vídeo <span className="text-red-400">*</span>
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                onChange={handleFileChange}
                required
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-cta transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-cta/20 file:text-purple-cta hover:file:bg-purple-cta/30 file:cursor-pointer"
              />
              <p className="text-xs text-gray-500 mt-2">Selecione um arquivo de vídeo (MP4, MOV, AVI, etc.)</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Orientação <span className="text-red-400">*</span>
              </label>
              <select
                value={orientation}
                onChange={(e) => setOrientation(e.target.value as 'landscape' | 'portrait')}
                required
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-cta transition-colors"
              >
                <option value="landscape">Horizontal (Landscape)</option>
                <option value="portrait">Vertical (Portrait)</option>
              </select>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={uploading}
                className="flex-1 bg-gradient-to-r from-purple-cta to-cyan-cta hover:from-purple-600 hover:to-cyan-600 text-white font-semibold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {uploading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {uploadProgress > 90 ? 'Finalizando...' : uploadProgress > 10 ? 'Enviando vídeo...' : 'Preparando upload...'}
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5" />
                    Publicar Vídeo
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTitle('')
                  removePreview()
                  setOrientation('landscape')
                }}
                className="px-6 py-3 bg-gray-700/50 hover:bg-gray-700 text-gray-300 font-semibold rounded-lg transition-colors"
              >
                Limpar
              </button>
            </div>

            {/* Barra de Progresso */}
            {uploading && uploadProgress > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400">Enviando vídeo...</span>
                  <span className="text-sm text-cyan-cta font-semibold">{Math.round(uploadProgress)}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-cta to-cyan-cta h-2 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}

            {error && <p className="text-red-400 text-sm text-center">{error}</p>}
            {success && <p className="text-green-400 text-sm text-center">{success}</p>}
          </form>

          {/* Preview à direita */}
          <div className="lg:sticky lg:top-24 h-fit">
            {previewUrl && file ? (
              <div className="bg-gray-800/30 rounded-2xl p-6 border border-gray-700/50 backdrop-blur-sm">
                <label className="block text-sm font-medium text-gray-300 mb-4">
                  Preview do Vídeo
                </label>
                <div className="relative w-full bg-black rounded-lg overflow-hidden border border-gray-700 aspect-video">
                  <video
                    ref={videoPreviewRef}
                    src={previewUrl}
                    className="w-full h-full"
                    controls
                    preload="metadata"
                  >
                    Seu navegador não suporta vídeo HTML5.
                  </video>
                  <div className="absolute top-2 left-2 bg-black/70 px-3 py-2 rounded text-sm text-white">
                    <span className="font-semibold">{file.name}</span>
                    <span className="text-gray-300 ml-2">{formatFileSize(file.size)}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={removePreview}
                  className="mt-4 text-red-400 hover:text-red-300 text-sm flex items-center gap-1"
                >
                  <X className="w-4 h-4" />
                  Remover vídeo
                </button>
              </div>
            ) : (
              <div className="bg-gray-800/30 rounded-2xl p-4 lg:p-8 border border-gray-700/50 backdrop-blur-sm text-center">
                <Video className="w-10 h-10 lg:w-16 lg:h-16 text-gray-600 mx-auto mb-2 lg:mb-4" />
                <p className="text-gray-400 text-xs lg:text-sm">Selecione um arquivo de vídeo para ver o preview</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}