import type { Block } from 'payload'


export const Testimonial: Block = {
  slug: 'testimonial',
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'quote',
      type: 'textarea',
      localized: true,
    },
  ],
}
