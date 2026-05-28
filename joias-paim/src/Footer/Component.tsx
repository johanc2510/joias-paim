import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-[#111111] px-6 py-12 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-light uppercase tracking-[0.25em]">
            Joias Paim
          </p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-neutral-400">
            Joias selecionadas com elegância, delicadeza e acabamento especial
            para momentos únicos.
          </p>
        </div>

        <div>
          <p className="mb-4 text-sm uppercase tracking-widest text-[#d4af37]">
            Navegação
          </p>

          <div className="flex flex-col gap-3 text-sm text-neutral-400">
            <Link href="/" className="hover:text-white">
              Início
            </Link>
            <Link href="/catalogo" className="hover:text-white">
              Catálogo
            </Link>
            <Link href="/sobre" className="hover:text-white">
              Sobre
            </Link>
            <Link href="/contato" className="hover:text-white">
              Contato
            </Link>
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm uppercase tracking-widest text-[#d4af37]">
            Atendimento
          </p>

          <p className="text-sm leading-7 text-neutral-400">
            Entre em contato pelo WhatsApp para consultar disponibilidade,
            valores e detalhes das peças.
          </p>

          <a
            href="https://wa.me/5554981132033"
            target="_blank"
            className="mt-5 inline-flex rounded-full border border-[#d4af37] px-5 py-2 text-xs uppercase tracking-widest text-[#d4af37] transition hover:bg-[#d4af37] hover:text-black"
          >
            WhatsApp
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-xs text-neutral-500">
        © {new Date().getFullYear()} Joias Paim. Todos os direitos reservados.
      </div>
    </footer>
  )
}