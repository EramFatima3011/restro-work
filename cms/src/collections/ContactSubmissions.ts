import type { CollectionConfig } from 'payload'

export const ContactSubmissions: CollectionConfig = {
  slug: 'contact-submissions',

  access: {
    create: () => true, // 👈 allow public POST
    read: ({ req }) => !!req.user, // admins only
  },

  admin: {
    useAsTitle: 'email',
  },

  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'message', type: 'textarea', required: true },
  ],
}
