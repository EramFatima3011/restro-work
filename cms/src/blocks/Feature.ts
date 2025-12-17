import type { Block } from 'payload'

export const Feature: Block = {
  slug: 'feature',
  fields: [
    {
      name: 'title',
      type: 'text',
      localized: true,
    },
    {
      name: 'description',
      type: 'textarea',
      localized: true,
    },
  ],
}
