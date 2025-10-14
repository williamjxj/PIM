import { useState, useEffect } from 'react'
import { supabase, auth } from './supabase'
import type { User } from '@supabase/supabase-js'

export const useSupabase = () => {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthReady, setIsAuthReady] = useState(false)

  useEffect(() => {
    // Get initial session
    const getInitialSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (session?.user) {
        setUser(session.user)
      }
      setIsAuthReady(true)
    }

    getInitialSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          setUser(session.user)
        } else {
          setUser(null)
        }
        setIsAuthReady(true)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  return {
    user,
    isAuthReady,
    signIn: auth.signIn,
    signOut: auth.signOut,
  }
}
