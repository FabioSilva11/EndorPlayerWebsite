import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, sendPasswordResetEmail } from 'firebase/auth'
import type { User } from 'firebase/auth'
import { ref, set, serverTimestamp, get } from 'firebase/database'
import { auth, db } from '../lib/firebase'

interface AuthContextType {
  currentUser: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  resetPassword: (email: string) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const register = async (name: string, email: string, password: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    const user = userCredential.user

    // Gerar filter único numérico de 6 dígitos (100000-999999)
    const generateSixDigit = () => Math.floor(100000 + Math.random() * 900000)
    let filterCode: number = generateSixDigit()

    // Garante unicidade usando um índice em filters/<codigo> -> uid
    // Tenta algumas vezes até encontrar um livre
    for (let attempts = 0; attempts < 10; attempts++) {
      const filterRef = ref(db, `filters/${filterCode}`)
      const existing = await get(filterRef)
      if (!existing.exists()) {
        await set(filterRef, user.uid)
        break
      }
      filterCode = generateSixDigit()
    }

    // Salvar dados do usuário no Realtime Database com o filter
    await set(ref(db, `users/${user.uid}`), {
      name,
      email,
      userId: user.uid,
      filter: filterCode,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
  }

  const login = (email: string, password: string) => {
    return signInWithEmailAndPassword(auth, email, password).then(() => {})
  }

  const logout = () => {
    return signOut(auth)
  }

  const resetPassword = (email: string) => {
    return sendPasswordResetEmail(auth, email)
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user)
      setLoading(false)
    })

    return unsubscribe
  }, [])

  const value = {
    currentUser,
    loading,
    login,
    register,
    logout,
    resetPassword
  }

  return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>
}
