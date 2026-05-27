import Image from 'next/image'
import Link from 'next/link'
import { getPayloadClient } from '@/lib/getPayload'

export default async function CatalogoPage() {
  const payload = await getPayloadClient()

  const products = await payload.find({
    collection: 'products',
    where: {
      status: {
        equals: 'published',
      },
    },
    limit: 100,
    depth: 2,
  })

  const categories = await payload.find({
    collection: 'categories',
    limit: 100,
  })

  return (
    <main className="min-h-screen bg-white px-6 py-12 text-black">
      <section className="mx-auto max-w-7xl">
        <div className="mb-12">
          <p className="mb-2 text-sm uppercase tracking-[0.3em] text-[#d4af37]">
            Catálogo
          </p>
          <h1 className="text-4xl font-light md:text-6xl">
            Nossas joias
          </h1>
          <p className="mt-4 max-w-2xl text-neutral-500">
            Explore peças selecionadas por categoria, material e estilo.
          </p>
        </div>

        <div className="mb-10 flex flex-wrap gap-3">
          <Link
            href="/catalogo"
            className="rounded-full bg-black px-5 py-2 text-sm text-white"
          >
            Todos
          </Link>

          {categories.docs.map((category: any) => (
            <Link
              key={category.id}
              href={`/catalogo?categoria=${category.slug}`}
              className="rounded-full border border-neutral-300 px-5 py-2 text-sm text-neutral-700 transition hover:border-black hover:text-black"
            >
              {category.title || category.name}
            </Link>
          ))}
        </div>

        {products.docs.length === 0 ? (
          <p className="text-neutral-500">
            Nenhum produto cadastrado ainda.
          </p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.docs.map((product: any) => {
              const image = product.mainImage
              const category =
                typeof product.category === 'object'
                  ? product.category
                  : null

              return (
                <Link
                  href={`/produto/${product.slug}`}
                  key={product.id}
                  className="group block"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-neutral-100">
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
                    <p className="mb-1 text-xs uppercase tracking-widest text-[#d4af37]">
                      {category?.title || category?.name || 'Joia'}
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
