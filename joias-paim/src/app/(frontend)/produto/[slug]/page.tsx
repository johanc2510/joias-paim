import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayloadClient } from '@/lib/getPayload'

type Props = {
  params: Promise<{
    slug: string
  }>
}

export default async function ProdutoPage({ params }: Props) {
  const { slug } = await params

  const payload = await getPayloadClient()

  const result = await payload.find({
    collection: 'products',
    where: {
      and: [
        {
          slug: {
            equals: slug,
          },
        },
        {
          status: {
            equals: 'published',
          },
        },
      ],
    },
    limit: 1,
    depth: 2,
  })

  const product: any = result.docs[0]

  if (!product) {
    notFound()
  }

  const mainImage = product.mainImage
  const category =
    typeof product.category === 'object'
      ? product.category
      : null

  return (
    <main className="min-h-screen bg-white px-6 py-12 text-black">
      <section className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div>
          <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
            {mainImage?.url && (
              <Image
                src={mainImage.url}
                alt={mainImage.alt || product.title}
                fill
                className="object-cover"
                priority
              />
            )}
          </div>

          {product.gallery?.length > 0 && (
            <div className="mt-4 grid grid-cols-3 gap-4">
              {product.gallery.map((item: any, index: number) => {
                const image = item.image

                return (
                  <div
                    key={index}
                    className="relative aspect-square overflow-hidden bg-neutral-100"
                  >
                    {image?.url && (
                      <Image
                        src={image.url}
                        alt={image.alt || product.title}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <div className="lg:pt-10">
          <Link
            href="/catalogo"
            className="text-sm uppercase tracking-widest text-neutral-500 hover:text-black"
          >
            Voltar ao catálogo
          </Link>

          <p className="mt-8 text-sm uppercase tracking-[0.3em] text-[#d4af37]">
            {category?.title || category?.name || 'Joia'}
          </p>

          <h1 className="mt-3 text-4xl font-light md:text-5xl">
            {product.title}
          </h1>

          <p className="mt-6 leading-8 text-neutral-600">
            {product.description}
          </p>

          <div className="mt-8 space-y-3 border-y border-neutral-200 py-6 text-sm">
            {product.material && (
              <div className="flex justify-between gap-6">
                <span className="text-neutral-500">Material</span>
                <span>{product.material}</span>
              </div>
            )}

            {product.karat && (
              <div className="flex justify-between gap-6">
                <span className="text-neutral-500">Quilates</span>
                <span>{product.karat}</span>
              </div>
            )}

            {product.referenceCode && (
              <div className="flex justify-between gap-6">
                <span className="text-neutral-500">Referência</span>
                <span>{product.referenceCode}</span>
              </div>
            )}
          </div>

          <a
            href={`https://wa.me/5554981132033?text=Olá, tenho interesse na joia: ${encodeURIComponent(
              product.title,
            )}`}
            target="_blank"
            className="mt-8 inline-flex rounded-full bg-black px-8 py-3 text-sm uppercase tracking-widest text-white transition hover:bg-[#d4af37] hover:text-black"
          >
            Consultar pelo WhatsApp
          </a>
        </div>
      </section>
    </main>
  )
}