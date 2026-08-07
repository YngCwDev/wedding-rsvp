'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError(error.message)
    } else {
      router.push('/admin/dashboard')
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={handleLogin} className="w-full max-w-sm space-y-6 bg-ink-soft p-8 border border-gold-soft">
        <h2 className="text-3xl font-serif text-gold text-center mb-8">Login</h2>
        
        <div className="space-y-2">
          <label className="text-sm text-bone-dim uppercase tracking-wider block">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-transparent border-b border-gold-soft py-2 text-bone focus:outline-none focus:border-gold transition-colors"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-bone-dim uppercase tracking-wider block">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-transparent border-b border-gold-soft py-2 text-bone focus:outline-none focus:border-gold transition-colors"
            required
          />
        </div>

        {error && <p className="text-error text-sm">{error}</p>}

        <button
          type="submit"
          className="w-full py-3 border border-gold text-gold uppercase tracking-widest hover:bg-gold hover:text-ink transition-colors duration-300 mt-4"
        >
          Entrar
        </button>
      </form>
    </main>
  )
}
