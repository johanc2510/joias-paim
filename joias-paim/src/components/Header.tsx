import Link from 'next/link'

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111111]/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#d4af37] text-[#d4af37]">
            ◇
          </div>

          <div>
            <p className="text-lg font-light uppercase tracking-[0.25em] text-white">
              Joias Paim
            </p>
            <p className="text-xs uppercase tracking-[0.35em] text-[#d4af37]">
              Joias
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm uppercase tracking-widest text-neutral-300 md:flex">
          <Link href="/" className="transition hover:text-[#d4af37]">
            Início
          </Link>
          <Link href="/catalogo" className="transition hover:text-[#d4af37]">
            Catálogo
          </Link>
          <Link href="/sobre" className="transition hover:text-[#d4af37]">
            Sobre
          </Link>
          <Link href="/contato" className="transition hover:text-[#d4af37]">
            Contato
          </Link>
        </nav>

        <Link
          href="/catalogo"
          className="rounded-full bg-[#d4af37] px-5 py-2 text-xs font-medium uppercase tracking-widest text-black transition hover:bg-white"
        >
          Ver joias
        </Link>
      </div>
    </header>
  )
}