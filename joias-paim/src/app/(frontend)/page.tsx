import Image from 'next/image'
import Link from 'next/link'
import { getPayloadClient } from '@/lib/getPayload'

export default async function HomePage() {
  const payload = await getPayloadClient()

  const products = await payload.find({
    collection: 'products',
    where: {
      and: [
        {
          featured: {
            equals: true,
          },
        },
        {
          status: {
            equals: 'published',
          },
        },
      ],
    },
    limit: 6,
    depth: 2,
  })

  return (
    <main className="min-h-screen bg-[#111111] text-white">
      <section className="mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-center px-6 py-20 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.4em] text-[#d4af37]">
          Joias Paim
        </p>

        <h1 className="max-w-4xl text-5xl font-light leading-tight md:text-7xl">
          Elegância em cada detalhe
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-300 md:text-lg">
          Joias selecionadas em ouro, prata e peças especiais para momentos únicos.
          Um catálogo moderno, delicado e feito para valorizar cada detalhe.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/catalogo"
            className="rounded-full bg-[#d4af37] px-8 py-3 text-sm font-medium uppercase tracking-widest text-black transition hover:bg-white"
          >
            Ver catálogo
          </Link>

          <Link
            href="/contato"
            className="rounded-full border border-white/30 px-8 py-3 text-sm font-medium uppercase tracking-widest text-white transition hover:border-[#d4af37] hover:text-[#d4af37]"
          >
            Fale conosco
          </Link>
        </div>
      </section>

      <section className="bg-white px-6 py-20 text-black">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-sm uppercase tracking-[0.3em] text-[#d4af37]">
                Destaques
              </p>
              <h2 className="text-3xl font-light md:text-4xl">
                Peças em destaque
              </h2>
            </div>

            <Link
              href="/catalogo"
              className="text-sm uppercase tracking-widest text-neutral-600 hover:text-black"
            >
              Ver todos
            </Link>
          </div>

          {products.docs.length === 0 ? (
            <p className="text-neutral-500">
              Nenhum produto em destaque cadastrado ainda.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.docs.map((product: any) => {
                const image = product.mainImage

                return (
                  <Link
                    href={`/produto/${product.slug}`}
                    key={product.id}
                    className="group block"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
                      {image?.url && (
                        <Image
                          src={image.url}
                          alt={image.alt || product.title}
                          fill
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>

                    <div className="mt-4">
                      <h3 className="text-lg font-light">{product.title}</h3>
                      <p className="mt-1 text-sm text-neutral-500">
                        {product.material || 'Joia selecionada'}
                      </p>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}