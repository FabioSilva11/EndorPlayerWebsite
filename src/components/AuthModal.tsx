import { useState } from 'react'
import { X } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
}

export const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register' | 'reset'>('login')
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [registerName, setRegisterName] = useState('')
  const [registerEmail, setRegisterEmail] = useState('')
  const [registerPassword, setRegisterPassword] = useState('')
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState('')
  const [resetEmail, setResetEmail] = useState('')
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [success, setSuccess] = useState<{ [key: string]: string }>({})
  const [loading, setLoading] = useState(false)
  const { login, register, resetPassword } = useAuth()
  const navigate = useNavigate()

  if (!isOpen) return null

  const getErrorMessage = (code: string) => {
    const messages: { [key: string]: string } = {
      'auth/email-already-in-use': 'Este email já está cadastrado',
      'auth/invalid-email': 'Email inválido',
      'auth/operation-not-allowed': 'Operação não permitida',
      'auth/weak-password': 'Senha muito fraca',
      'auth/user-disabled': 'Conta desabilitada',
      'auth/user-not-found': 'Usuário não encontrado',
      'auth/wrong-password': 'Senha incorreta',
      'auth/too-many-requests': 'Muitas tentativas. Tente novamente mais tarde',
      'auth/network-request-failed': 'Erro de conexão. Verifique sua internet'
    }
    return messages[code] || 'Erro ao autenticar. Tente novamente'
  }

  const resetForms = () => {
    setLoginEmail('')
    setLoginPassword('')
    setRegisterName('')
    setRegisterEmail('')
    setRegisterPassword('')
    setRegisterConfirmPassword('')
    setResetEmail('')
    setErrors({})
    setSuccess({})
  }

  const handleClose = () => {
    resetForms()
    setActiveTab('login')
    onClose()
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    setLoading(true)
    
    try {
      await login(loginEmail, loginPassword)
      resetForms()
      onClose()
      navigate('/dashboard')
    } catch (error: any) {
      setErrors({ login: getErrorMessage(error.code) })
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    setSuccess({})
    setLoading(true)

    if (registerPassword !== registerConfirmPassword) {
      setErrors({ register: 'As senhas não coincidem' })
      setLoading(false)
      return
    }

    if (registerPassword.length < 6) {
      setErrors({ register: 'A senha deve ter no mínimo 6 caracteres' })
      setLoading(false)
      return
    }

    try {
      await register(registerName, registerEmail, registerPassword)
      setSuccess({ register: 'Conta criada com sucesso! Redirecionando...' })
      setTimeout(() => {
        resetForms()
        onClose()
        navigate('/dashboard')
      }, 1500)
    } catch (error: any) {
      setErrors({ register: getErrorMessage(error.code) })
    } finally {
      setLoading(false)
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    setSuccess({})
    setLoading(true)

    try {
      await resetPassword(resetEmail)
      setSuccess({ reset: 'Email de recuperação enviado! Verifique sua caixa de entrada.' })
      setTimeout(() => {
        setActiveTab('login')
      }, 3000)
    } catch (error: any) {
      setErrors({ reset: getErrorMessage(error.code) })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-3 lg:p-4"
      onClick={handleClose}
    >
      <div
        className="bg-indigo-dark rounded-xl lg:rounded-2xl p-4 lg:p-8 max-w-md w-full mx-2 lg:mx-4 border border-purple-500/30 shadow-2xl relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute top-2 lg:top-4 right-2 lg:right-4 text-gray-400 hover:text-white"
        >
          <X className="w-5 h-5 lg:w-6 lg:h-6" />
        </button>

        {/* Tabs */}
        <div className="flex mb-4 lg:mb-6 border-b border-gray-700">
          <button
            onClick={() => setActiveTab('login')}
            className={`flex-1 py-2 lg:py-3 text-center text-sm lg:text-base font-semibold ${
              activeTab === 'login'
                ? 'text-cyan-cta border-b-2 border-cyan-cta'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setActiveTab('register')}
            className={`flex-1 py-2 lg:py-3 text-center text-sm lg:text-base font-semibold ${
              activeTab === 'register'
                ? 'text-cyan-cta border-b-2 border-cyan-cta'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Cadastro
          </button>
        </div>

        {/* Formulário de Login */}
        {activeTab === 'login' && (
          <form onSubmit={handleLogin} className="space-y-3 lg:space-y-4">
            <div>
              <label className="block text-xs lg:text-sm font-medium text-gray-300 mb-1 lg:mb-2">Email</label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
                className="w-full px-3 lg:px-4 py-2 lg:py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-sm lg:text-base text-white focus:outline-none focus:border-cyan-cta"
                placeholder="seu@email.com"
              />
            </div>
            <div>
              <label className="block text-xs lg:text-sm font-medium text-gray-300 mb-1 lg:mb-2">Senha</label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
                className="w-full px-3 lg:px-4 py-2 lg:py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-sm lg:text-base text-white focus:outline-none focus:border-cyan-cta"
                placeholder="••••••••"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setActiveTab('reset')}
                className="text-xs lg:text-sm text-cyan-cta hover:text-cyan-400 transition-colors"
              >
                Esqueci minha senha
              </button>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-cta to-cyan-cta hover:from-purple-600 hover:to-cyan-600 text-white font-semibold py-2 lg:py-3 px-4 lg:px-6 rounded-lg text-sm lg:text-base transition-all disabled:opacity-50"
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
            {errors.login && <p className="text-red-400 text-xs lg:text-sm text-center">{errors.login}</p>}
          </form>
        )}

        {/* Formulário de Recuperação de Senha */}
        {activeTab === 'reset' && (
          <form onSubmit={handleResetPassword} className="space-y-3 lg:space-y-4">
            <div className="text-center mb-3 lg:mb-4">
              <h3 className="text-lg lg:text-xl font-bold text-white mb-1 lg:mb-2">Recuperar Senha</h3>
              <p className="text-xs lg:text-sm text-gray-400">Digite seu email para receber instruções de recuperação</p>
            </div>
            <div>
              <label className="block text-xs lg:text-sm font-medium text-gray-300 mb-1 lg:mb-2">Email</label>
              <input
                type="email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                required
                className="w-full px-3 lg:px-4 py-2 lg:py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-sm lg:text-base text-white focus:outline-none focus:border-cyan-cta"
                placeholder="seu@email.com"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-cta to-cyan-cta hover:from-purple-600 hover:to-cyan-600 text-white font-semibold py-2 lg:py-3 px-4 lg:px-6 rounded-lg text-sm lg:text-base transition-all disabled:opacity-50"
            >
              {loading ? 'Enviando...' : 'Enviar Email de Recuperação'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('login')}
              className="w-full text-gray-400 hover:text-white text-xs lg:text-sm py-2 transition-colors"
            >
              ← Voltar para Login
            </button>
            {errors.reset && <p className="text-red-400 text-xs lg:text-sm text-center">{errors.reset}</p>}
            {success.reset && <p className="text-green-400 text-xs lg:text-sm text-center">{success.reset}</p>}
          </form>
        )}

        {/* Formulário de Cadastro */}
        {activeTab === 'register' && (
          <form onSubmit={handleRegister} className="space-y-3 lg:space-y-4">
            <div>
              <label className="block text-xs lg:text-sm font-medium text-gray-300 mb-1 lg:mb-2">Nome</label>
              <input
                type="text"
                value={registerName}
                onChange={(e) => setRegisterName(e.target.value)}
                required
                className="w-full px-3 lg:px-4 py-2 lg:py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-sm lg:text-base text-white focus:outline-none focus:border-cyan-cta"
                placeholder="Seu nome"
              />
            </div>
            <div>
              <label className="block text-xs lg:text-sm font-medium text-gray-300 mb-1 lg:mb-2">Email</label>
              <input
                type="email"
                value={registerEmail}
                onChange={(e) => setRegisterEmail(e.target.value)}
                required
                className="w-full px-3 lg:px-4 py-2 lg:py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-sm lg:text-base text-white focus:outline-none focus:border-cyan-cta"
                placeholder="seu@email.com"
              />
            </div>
            <div>
              <label className="block text-xs lg:text-sm font-medium text-gray-300 mb-1 lg:mb-2">Senha</label>
              <input
                type="password"
                value={registerPassword}
                onChange={(e) => setRegisterPassword(e.target.value)}
                required
                minLength={6}
                className="w-full px-3 lg:px-4 py-2 lg:py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-sm lg:text-base text-white focus:outline-none focus:border-cyan-cta"
                placeholder="Mínimo 6 caracteres"
              />
            </div>
            <div>
              <label className="block text-xs lg:text-sm font-medium text-gray-300 mb-1 lg:mb-2">Confirmar Senha</label>
              <input
                type="password"
                value={registerConfirmPassword}
                onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                required
                className="w-full px-3 lg:px-4 py-2 lg:py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-sm lg:text-base text-white focus:outline-none focus:border-cyan-cta"
                placeholder="Confirme sua senha"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-cta to-cyan-cta hover:from-purple-600 hover:to-cyan-600 text-white font-semibold py-2 lg:py-3 px-4 lg:px-6 rounded-lg text-sm lg:text-base transition-all disabled:opacity-50"
            >
              {loading ? 'Criando conta...' : 'Criar Conta'}
            </button>
            {errors.register && <p className="text-red-400 text-xs lg:text-sm text-center">{errors.register}</p>}
            {success.register && <p className="text-green-400 text-xs lg:text-sm text-center">{success.register}</p>}
          </form>
        )}
      </div>
    </div>
  )
}
