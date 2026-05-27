import type { CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
  slug: 'products',

  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'material', 'featured', 'status'],
  },

  fields: [
    {
      name: 'title',
      label: 'Nome do produto',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      label: 'Slug / URL do produto',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'category',
      label: 'Categoria',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
    },
    {
      name: 'mainImage',
      label: 'Imagem principal',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'gallery',
      label: 'Imagens secundárias',
      type: 'array',
      labels: {
        singular: 'Imagem',
        plural: 'Imagens',
      },
      fields: [
        {
          name: 'image',
          label: 'Imagem',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    {
      name: 'description',
      label: 'Descrição',
      type: 'textarea',
      required: true,
    },
    {
      name: 'material',
      label: 'Material',
      type: 'select',
      options: [
        {
          label: 'Ouro',
          value: 'ouro',
        },
        {
          label: 'Prata',
          value: 'prata',
        },
        {
          label: 'Ouro 18K',
          value: 'ouro-18k',
        },
        {
          label: 'Ouro 24K',
          value: 'ouro-24k',
        },
        {
          label: 'Aço inox',
          value: 'aco-inox',
        },
        {
          label: 'Outro',
          value: 'outro',
        },
      ],
    },
    {
      name: 'karat',
      label: 'Quilates',
      type: 'text',
    },
    {
      name: 'referenceCode',
      label: 'Código de referência',
      type: 'text',
    },
    {
      name: 'featured',
      label: 'Produto em destaque',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      defaultValue: 'published',
      options: [
        {
          label: 'Publicado',
          value: 'published',
        },
        {
          label: 'Rascunho',
          value: 'draft',
        },
      ],
    },
  ],
}