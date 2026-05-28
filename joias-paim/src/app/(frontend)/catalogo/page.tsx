import Image from 'next/image'
import Link from 'next/link'
import { getPayloadClient } from '@/lib/getPayload'

type Props = {
  searchParams: Promise<{
    categoria?: string
  }>
}

export default async function CatalogoPage({ searchParams }: Props) {
  const { categoria } = await searchParams

  const payload = await getPayloadClient()

  const categories = await payload.find({
    collection: 'categories',
    limit: 100,
  })

  const selectedCategory = categories.docs.find((category: any) => {
    return category.slug === categoria
  })

  const products = await payload.find({
    collection: 'products',
    where: {
      and: [
        {
          status: {
            equals: 'published',
          },
        },
        ...(selectedCategory
          ? [
              {
                category: {
                  equals: selectedCategory.id,
                },
              },
            ]
          : []),
      ],
    },
    limit: 100,
    depth: 2,
  })

  return (
    <main className="min-h-screen bg-white px-6 py-12 text-black">
      <section className="mx-auto max-w-7xl">
        <div className="mb-12">
          <p className="mb-2 text-sm uppercase tracking-[0.3em] text-[#d4af37]">
            Catálogo
          </p>

          <h1 className="text-4xl font-light md:text-6xl">
            {selectedCategory
              ? selectedCategory.title || selectedCategory.name
              : 'Nossas joias'}
          </h1>

          <p className="mt-4 max-w-2xl text-neutral-500">
            {selectedCategory?.description ||
              'Explore peças selecionadas por categoria, material e estilo.'}
          </p>
        </div>

        <div className="mb-10 flex flex-wrap gap-3">
          <Link
            href="/catalogo"
            className={`rounded-full px-5 py-2 text-sm transition ${
              !categoria
                ? 'bg-black text-white'
                : 'border border-neutral-300 text-neutral-700 hover:border-black hover:text-black'
            }`}
          >
            Todos
          </Link>

          {categories.docs.map((category: any) => (
            <Link
              key={category.id}
              href={`/catalogo?categoria=${category.slug}`}
              className={`rounded-full px-5 py-2 text-sm transition ${
                categoria === category.slug
                  ? 'bg-black text-white'
                  : 'border border-neutral-300 text-neutral-700 hover:border-black hover:text-black'
              }`}
            >
              {category.title || category.name}
            </Link>
          ))}
        </div>

        {products.docs.length === 0 ? (
          <div className="rounded-2xl bg-neutral-50 p-8 text-neutral-500">
            <p>Nenhum produto encontrado nesta categoria.</p>

            {categoria && (
              <Link
                href="/catalogo"
                className="mt-4 inline-flex text-sm uppercase tracking-widest text-black underline"
              >
                Ver todos os produtos
              </Link>
            )}
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.docs.map((product: any) => {
              const image = product.mainImage

              const productCategory =
                typeof product.category === 'object' ? product.category : null

              return (
                <Link
                  href={`/produto/${product.slug}`}
                  key={product.id}
                  className="group block"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-neutral-100">
                    {image?.url ? (
                      <Image
                        src={image.url}
                        alt={image.alt || product.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-sm text-neutral-400">
                        Sem imagem
                      </div>
                    )}
                  </div>

                  <div className="mt-4">
                    <p className="mb-1 text-xs uppercase tracking-widest text-[#d4af37]">
                      {productCategory?.title || productCategory?.name || 'Joia'}
                    </p>

                    <h2 className="text-lg font-light">{product.title}</h2>

                    <p className="mt-1 text-sm text-neutral-500">
                      {product.material || product.karat || 'Peça selecionada'}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </section>
    </main>
  )
}