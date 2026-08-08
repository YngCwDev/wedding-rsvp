'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/admin/dashboard')
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-ink">
      <div className="w-full max-w-sm">
        {/* Monogram */}
        <div className="text-center mb-10">
          <span className="font-serif italic text-gold text-4xl tracking-wider">MG</span>
          <div className="flex items-center justify-center gap-3 w-full max-w-[160px] mx-auto mt-4">
            <div className="h-px bg-gold-soft flex-1" />
            <span className="text-gold text-[8px]">◆</span>
            <div className="h-px bg-gold-soft flex-1" />
          </div>
        </div>

        <form onSubmit={handleLogin} className="bg-ink-soft border border-gold-soft/40 p-8 space-y-6">
          <h2 className="text-2xl font-serif text-gold text-center mb-2">Admin Login</h2>

          <div className="space-y-2">
            <label className="font-sans text-bone-dim text-[10px] uppercase tracking-[0.2em] block">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-gold-soft/40 py-2 text-bone text-sm focus:outline-none focus:border-gold transition-colors placeholder:text-bone-dim/30"
              placeholder="seu@email.com"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="font-sans text-bone-dim text-[10px] uppercase tracking-[0.2em] block">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b border-gold-soft/40 py-2 text-bone text-sm focus:outline-none focus:border-gold transition-colors"
              required
            />
          </div>

          {error && (
            <div className="text-error text-sm text-center bg-error/10 p-3 border border-error/20">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 border border-gold text-gold text-[10px] uppercase tracking-[0.2em] hover:bg-gold hover:text-ink transition-colors duration-300 disabled:opacity-50 mt-4"
          >
            {loading ? 'A entrar...' : 'Entrar'}
          </button>
        </form>
      </div>
    </main>
  )
}
