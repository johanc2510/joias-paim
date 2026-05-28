'use client'

import Image from 'next/image'
import { useState } from 'react'

type GalleryImage = {
  url?: string
  alt?: string
}

type ProductGalleryProps = {
  title: string
  mainImage: GalleryImage
  gallery?: {
    image?: GalleryImage
  }[]
}

export function ProductGallery({ title, mainImage, gallery = [] }: ProductGalleryProps) {
  const images = [
    mainImage,
    ...gallery
      .map((item) => item.image)
      .filter((image): image is GalleryImage => Boolean(image?.url)),
  ]

  const [selectedImage, setSelectedImage] = useState<GalleryImage>(images[0])

  if (!selectedImage?.url) {
    return (
      <div className="flex aspect-[4/5] items-center justify-center bg-neutral-100 text-neutral-400">
        Sem imagem
      </div>
    )
  }

  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
        <Image
          src={selectedImage.url}
          alt={selectedImage.alt || title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
          {images.map((image, index) => (
            <button
              key={`${image.url}-${index}`}
              type="button"
              onClick={() => setSelectedImage(image)}
              className={`relative aspect-square overflow-hidden border bg-neutral-100 transition ${
                selectedImage.url === image.url
                  ? 'border-black'
                  : 'border-transparent hover:border-neutral-400'
              }`}
            >
              {image.url && (
                <Image
                  src={image.url}
                  alt={image.alt || title}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}