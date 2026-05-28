'use client'

import Link from 'next/link'
import { useState } from 'react'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-6">
        <Link href="/" onClick={closeMenu} className="flex items-center">
          <img
            src="/logo-joias-paim.png"
            alt="Joias Paim"
            width={90}
            height={36}
            className="block h-auto max-h-9 w-[90px] object-contain md:w-[130px]"
          />
        </Link>

        <nav className="hidden items-center gap-8 text-sm uppercase tracking-widest text-neutral-700 md:flex">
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
          className="hidden rounded-full bg-[#d4af37] px-5 py-2 text-xs font-medium uppercase tracking-widest text-black transition hover:bg-black hover:text-white md:inline-flex"
        >
          Ver joias
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-neutral-300 bg-white shadow-sm md:hidden"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          <span
            className={`block h-0.5 w-5 rounded-full bg-black transition ${menuOpen ? 'translate-y-2 rotate-45' : ''
              }`}
          />

          <span
            className={`block h-0.5 w-5 rounded-full bg-black transition ${menuOpen ? 'opacity-0' : ''
              }`}
          />

          <span
            className={`block h-0.5 w-5 rounded-full bg-black transition ${menuOpen ? '-translate-y-2 -rotate-45' : ''
              }`}
          />
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-neutral-200 bg-white px-5 py-6 shadow-lg md:hidden">
          <nav className="flex flex-col gap-5 text-sm uppercase tracking-widest text-neutral-700">
            <Link href="/" onClick={closeMenu} className="hover:text-[#d4af37]">
              Início
            </Link>

            <Link
              href="/catalogo"
              onClick={closeMenu}
              className="hover:text-[#d4af37]"
            >
              Catálogo
            </Link>

            <Link
              href="/sobre"
              onClick={closeMenu}
              className="hover:text-[#d4af37]"
            >
              Sobre
            </Link>

            <Link
              href="/contato"
              onClick={closeMenu}
              className="hover:text-[#d4af37]"
            >
              Contato
            </Link>

            <Link
              href="/catalogo"
              onClick={closeMenu}
              className="mt-2 inline-flex w-fit rounded-full bg-[#d4af37] px-5 py-2 text-xs font-medium uppercase tracking-widest text-black transition hover:bg-black hover:text-white"
            >
              Ver joias
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}