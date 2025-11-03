import { useState, useEffect } from 'react'
import { Check, Loader2 } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { ref, get, set, serverTimestamp } from 'firebase/database'
import { db } from '../../lib/firebase'

interface UserPlanData {
  plan?: {
    name: string
    active: boolean
    activatedAt?: any
    expiresAt?: string
  }
}

const plans = {
  starter: {
    name: 'Starter',
    price: 499,
    description: 'Perfeito para começar sua jornada no marketing digital',
    features: [
      'Até 30 telas digitais',
      '5 regiões disponíveis',
      'Upload ilimitado de mídias',
      'Analytics em tempo real',
    ],
  },
  professional: {
    name: 'Professional',
    price: 1499,
    description: 'Para empresas que querem expandir seu alcance',
    features: [
      'Até 120 telas digitais',
      '10 regiões disponíveis',
      'Upload ilimitado de mídias',
      'Analytics em tempo real',
    ],
  },
  enterprise: {
    name: 'Enterprise',
    price: 4999,
    description: 'Solução completa para grandes campanhas',
    features: [
      'Telas ilimitadas',
      'Todas as regiões disponíveis',
      'Upload ilimitado de mídias',
      'Analytics em tempo real',
    ],
  },
}

// Função para verificar se o plano está ativo (fora do componente para evitar problemas de hoisting)
const isPlanActive = (plan: UserPlanData['plan'] | null) => {
  // Se não existe plano, retorna false
  if (!plan) {
    return false
  }

  // Verificar se o plano tem nome definido (um plano deve ter pelo menos um nome)
  if (!plan.name) {
    return false
  }

  // O plano só está ativo se active for explicitamente true
  // Se active for false, undefined ou null, o plano não está ativo
  if (plan.active !== true) {
    return false
  }

  // Se tiver data de expiração, verificar se ainda não passou
  if (plan.expiresAt) {
    const expiresAt = new Date(plan.expiresAt)
    const now = new Date()
    
    // Se a data já passou, não está ativo
    if (expiresAt <= now) {
      return false
    }
  }

  // Se chegou aqui, active é true e (não tem expiresAt OU expiresAt ainda não passou)
  return true
}

export const PlansSection = () => {
  const { currentUser } = useAuth()
  const [userPlan, setUserPlan] = useState<UserPlanData['plan'] | null>(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!currentUser) return

    const loadUserPlan = async () => {
      try {
        const userRef = ref(db, `users/${currentUser.uid}`)
        const snapshot = await get(userRef)

        if (snapshot.exists()) {
          const userData: UserPlanData = snapshot.val()
          const plan = userData.plan || null
          setUserPlan(plan)
        } else {
          setUserPlan(null)
        }
      } catch (error) {
        console.error('Erro ao carregar plano:', error)
        setError('Erro ao carregar informações do plano')
      } finally {
        setLoading(false)
      }
    }

    loadUserPlan()
  }, [currentUser])


  const formatDate = (timestamp: string) => {
    if (!timestamp) return 'N/A'
    const date = new Date(timestamp)
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
  }

  const handleSelectPlan = async (planName: string) => {
    if (!currentUser) return

    const planInfo = plans[planName as keyof typeof plans]
    if (!confirm(`Deseja escolher o plano ${planInfo.name} por R$ ${planInfo.price.toLocaleString('pt-BR')}/mês?`)) {
      return
    }

    setUpdating(planName)
    setError('')

    try {
      const userRef = ref(db, `users/${currentUser.uid}`)
      const snapshot = await get(userRef)
      const userData = snapshot.exists() ? snapshot.val() : {}

      const expiresAt = new Date()
      expiresAt.setMonth(expiresAt.getMonth() + 1)

      const updatedData = {
        ...userData,
        plan: {
          name: planName,
          active: true,
          activatedAt: serverTimestamp(),
          expiresAt: expiresAt.toISOString(),
        },
        updatedAt: serverTimestamp(),
      }

      await set(userRef, updatedData)
      
      // Atualizar estado local com a estrutura correta
      const newPlan = updatedData.plan
      setUserPlan(newPlan)
      
      alert(`Plano ${planInfo.name} ativado com sucesso!`)
    } catch (error: any) {
      console.error('Erro ao atualizar plano:', error)
      setError(`Erro ao atualizar plano: ${error.message || 'Erro desconhecido'}`)
    } finally {
      setUpdating(null)
    }
  }

  const activePlan = isPlanActive(userPlan)
  const activePlanName = activePlan ? userPlan?.name : null

  if (loading) {
    return (
      <div>
        <div className="mb-6 lg:mb-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-2 lg:mb-4">
            Planos
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-300">
            Escolha o plano ideal para suas necessidades
          </p>
        </div>
        <div className="text-center py-8 lg:py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 lg:h-12 lg:w-12 border-b-2 border-cyan-cta mb-2 lg:mb-4"></div>
          <p className="text-gray-400 text-sm lg:text-base">Carregando planos...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6 lg:mb-12">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-2 lg:mb-4">
          Planos
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-300">
          Escolha o plano ideal para suas necessidades
        </p>
      </div>

      {/* Status do Plano Atual */}
      <div className="bg-gradient-to-br from-purple-900/50 to-cyan-900/50 rounded-xl lg:rounded-2xl p-4 lg:p-8 border-2 border-purple-500/50 mb-4 lg:mb-8 backdrop-blur-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-2 lg:mb-4">
          <div>
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-1 lg:mb-2">
              Seu Plano Atual
            </h2>
            <p className="text-gray-300 text-sm lg:text-base">
              {activePlan && userPlan
                ? `${plans[userPlan.name as keyof typeof plans]?.name || userPlan.name} - R$ ${plans[userPlan.name as keyof typeof plans]?.price.toLocaleString('pt-BR') || 0}/mês`
                : 'Você não possui um plano ativo no momento'}
            </p>
          </div>
          <div
            className={`px-3 lg:px-4 py-1.5 lg:py-2 rounded-full text-xs lg:text-sm font-semibold ${
              activePlan
                ? 'bg-green-600/20 text-green-400 border border-green-600/30'
                : userPlan && userPlan.expiresAt && new Date(userPlan.expiresAt) < new Date()
                ? 'bg-yellow-600/20 text-yellow-400 border border-yellow-600/30'
                : 'bg-red-600/20 text-red-400 border border-red-600/30'
            }`}
          >
            {activePlan ? 'Plano Ativo' : userPlan && userPlan.expiresAt && new Date(userPlan.expiresAt) < new Date() ? 'Plano Expirado' : 'Sem plano'}
          </div>
        </div>
        <div className="text-xs lg:text-sm text-gray-400 mt-2 lg:mt-4">
          {activePlan && userPlan?.expiresAt ? (
            <>
              Expira em {formatDate(userPlan.expiresAt)} (
              {Math.ceil((new Date(userPlan.expiresAt).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))}{' '}
              dias restantes)
            </>
          ) : activePlan && !userPlan?.expiresAt ? (
            'Plano permanente'
          ) : userPlan && userPlan.expiresAt && new Date(userPlan.expiresAt) < new Date() ? (
            <>Plano expirado em {formatDate(userPlan.expiresAt)}</>
          ) : !userPlan ? (
            'Escolha um plano abaixo para começar a usar a plataforma'
          ) : null}
        </div>
      </div>

      {/* Grid de Planos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
        {(Object.keys(plans) as Array<keyof typeof plans>).map((planKey) => {
          const plan = plans[planKey]
          // Verificar se este é o plano atual E se está ativo
          const isCurrentPlan = activePlan && activePlanName === planKey
          const isUpdating = updating === planKey

          return (
            <div
              key={planKey}
              className={`bg-gradient-to-br rounded-xl lg:rounded-2xl p-4 lg:p-8 border backdrop-blur-sm transition-all duration-300 ${
                planKey === 'professional'
                  ? 'from-purple-900/50 to-cyan-900/50 border-2 border-purple-500/50 hover:border-purple-400 lg:scale-105 relative'
                  : 'from-gray-800/50 to-gray-900/50 border border-gray-700/50 hover:border-purple-500/50'
              } ${isCurrentPlan ? 'ring-2 ring-purple-500 ring-opacity-50' : ''}`}
            >
              {planKey === 'professional' && (
                <div className="absolute -top-3 lg:-top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-cta to-cyan-cta text-white px-3 lg:px-4 py-0.5 lg:py-1 rounded-full text-xs lg:text-sm font-semibold">
                  Mais Popular
                </div>
              )}
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-1 lg:mb-2">{plan.name}</h3>
              <div className="mb-4 lg:mb-6">
                <span className="text-2xl lg:text-4xl font-bold text-white">
                  R$ {plan.price.toLocaleString('pt-BR')}
                </span>
                <span className="text-gray-400 text-sm lg:text-base">/mês</span>
              </div>
              <p className="text-gray-300 text-sm lg:text-base mb-4 lg:mb-6">{plan.description}</p>
              <ul className="space-y-2 lg:space-y-3 mb-4 lg:mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-300 text-sm lg:text-base">
                    <Check className="w-4 h-4 lg:w-5 lg:h-5 text-cyan-cta mr-1 lg:mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleSelectPlan(planKey)}
                disabled={isCurrentPlan || isUpdating}
                className={`w-full font-semibold py-2 lg:py-3 px-4 lg:px-6 rounded-lg transition-all text-sm lg:text-base ${
                  planKey === 'professional'
                    ? 'bg-gradient-to-r from-purple-cta to-cyan-cta hover:from-purple-600 hover:to-cyan-600 text-white transform hover:scale-105'
                    : 'bg-gray-700 hover:bg-gray-600 text-white'
                } ${isCurrentPlan || isUpdating ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isUpdating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin inline mr-2" />
                    Processando...
                  </>
                ) : isCurrentPlan ? (
                  'Plano Atual'
                ) : (
                  'Escolher plano'
                )}
              </button>
            </div>
          )
        })}
      </div>

      {error && <p className="text-red-400 text-sm text-center mt-4">{error}</p>}
    </div>
  )
}