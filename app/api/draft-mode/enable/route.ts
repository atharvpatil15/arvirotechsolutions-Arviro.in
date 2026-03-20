import { client } from '@/sanity/lib/client'
import { defineEnableDraftMode } from 'next-sanity/draft-mode'

// The token is required for Draft Mode to work
// You can find your token in the Sanity Manage dashboard under API -> Tokens
// Ensure you have a token with "Viewer" or "Editor" permissions
const token = process.env.SANITY_API_READ_TOKEN

export const { GET } = defineEnableDraftMode({
  client: client.withConfig({ token }),
})
