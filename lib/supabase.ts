import { createClient } from '@supabase/supabase-js'

function validateConfig() {
  const requiredVars = {
    'NEXT_PUBLIC_SUPABASE_URL': process.env.NEXT_PUBLIC_SUPABASE_URL,
    'NEXT_PUBLIC_SUPABASE_ANON_KEY': process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  }

  // Check for missing required variables
  const missingVars = Object.entries(requiredVars)
    .filter(([_, value]) => !value)
    .map(([name]) => name)

  if (missingVars.length > 0) {
    throw new Error(
      `Missing required Supabase configuration:\n` +
      missingVars.map(name => `  - ${name}`).join('\n') +
      `\n\nPlease check your .env.local file and ensure all required variables are set.`
    )
  }

  // Validate URL format
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  try {
    new URL(url!)
  } catch {
    throw new Error(
      `Invalid NEXT_PUBLIC_SUPABASE_URL: "${url}"\n` +
      `URL must be in the format: https://your-project.supabase.co`
    )
  }

  // Validate key format (basic check)
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!anonKey?.includes('.')) {
    throw new Error(
      `Invalid NEXT_PUBLIC_SUPABASE_ANON_KEY format.\n` +
      `Key should be a JWT token in the format: eyJ...`
    )
  }

  return {
    url: url!,
    anonKey: anonKey!
  }
}

const config = validateConfig()
export const supabase = createClient(config.url, config.anonKey)

export const auth = {
  signIn: async () => {
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'github',
        options: {
          redirectTo: window.location.origin
        }
      })
      if (error) throw error
      return { data, error: null }
    } catch (error) {
      console.error('Error signing in:', error)
      return { data: null, error }
    }
  },
  
  signOut: async () => {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      return { error: null }
    } catch (error) {
      console.error('Error signing out:', error)
      return { error }
    }
  }
}

// Database types for TypeScript support
export interface Task {
  id: string
  text: string
  type: 'task' | 'note' | 'reminder'
  completed: boolean | null
  created_at: string
  user_id: string
}
