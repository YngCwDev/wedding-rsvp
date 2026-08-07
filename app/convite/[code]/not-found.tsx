import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl font-serif text-gold mb-4">Convite não encontrado</h1>
      <p className="text-bone-dim mb-8">
        O código que inseriu é inválido ou o convite foi removido.
      </p>
      <Link 
        href="/"
        className="px-6 py-3 border border-gold text-gold uppercase tracking-widest text-sm hover:bg-gold hover:text-ink transition-colors duration-300"
      >
        Voltar
      </Link>
    </main>
  )
}
