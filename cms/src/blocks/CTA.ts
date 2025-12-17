import type { Block } from 'payload'


export const CTA: Block = {
  slug: 'cta',
  fields: [
    {
      name: 'headline',
      type: 'text',
      localized: true,
    },
    {
      name: 'buttonText',
      type: 'text',
    },
  ],
}
