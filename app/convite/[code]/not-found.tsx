import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-ink flex items-center justify-center p-6">
      <div className="text-center max-w-sm">
        {/* Gold divider */}
        <div className="flex items-center justify-center gap-3 w-full max-w-[200px] mx-auto mb-8">
          <div className="h-px bg-gold-soft flex-1" />
          <span className="text-gold text-[10px]">◆</span>
          <div className="h-px bg-gold-soft flex-1" />
        </div>

        <h1 className="font-serif italic text-gold text-6xl mb-4">404</h1>
        <h2 className="font-serif text-bone text-2xl mb-4">Convite Não Encontrado</h2>
        <p className="text-bone-dim text-sm leading-relaxed mb-8">
          O código de convite que procura não existe ou pode ter sido removido.
          Verifique o link recebido e tente novamente.
        </p>

        <div className="flex items-center justify-center gap-3 w-full max-w-[200px] mx-auto mb-8">
          <div className="h-px bg-gold-soft flex-1" />
          <span className="text-gold text-[10px]">◆</span>
          <div className="h-px bg-gold-soft flex-1" />
        </div>

        <Link
          href="/"
          className="inline-block px-8 py-3 border border-gold text-gold text-[10px] uppercase tracking-[0.2em] hover:bg-gold hover:text-ink transition-colors duration-300"
        >
          Voltar ao Início
        </Link>
      </div>
    </main>
  )
}
