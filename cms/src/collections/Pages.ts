import type { CollectionConfig } from 'payload'
import { Hero } from '../blocks/Hero'
import { Feature } from '../blocks/Feature'
import { Testimonial } from '../blocks/Testimonial'
import { CTA } from '../blocks/CTA'

export const Pages: CollectionConfig = {
  slug: 'pages',

  access: {
    read: () => true, // 👈 allow public read
  },

  admin: {
    useAsTitle: 'title',
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'layout',
      type: 'blocks',
      blocks: [Hero, Feature, Testimonial, CTA],
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
      ],
    },
  ],
}
