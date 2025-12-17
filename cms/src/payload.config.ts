import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

// Collections
import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { ContactSubmissions } from './collections/ContactSubmissions'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },

  // 👇 IMPORTANT: localization (multi-language)
  localization: {
    locales: ['en', 'hi'], // English + Hindi
    defaultLocale: 'en',
    fallback: true,
  },

  collections: [
    Users,
    Media,
    Pages,
    ContactSubmissions,
  ],

  editor: lexicalEditor(),

  secret: process.env.PAYLOAD_SECRET || 'dev-secret',

  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },

  db: mongooseAdapter({
    url: process.env.DATABASE_URI || 'mongodb://127.0.0.1:27017/payload-assignment',
  }),

  sharp,

  plugins: [],
})
