export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ink">
      <nav className="border-b border-gold-soft p-4 flex justify-between items-center">
        <h1 className="text-gold font-serif text-xl italic">Convite Admin</h1>
      </nav>
      {children}
    </div>
  )
}
