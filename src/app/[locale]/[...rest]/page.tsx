import { notFound } from 'next/navigation'

// The browser takes the title from the page, not from not-found.tsx
export { generateMetadata } from '../not-found'

// Unknown paths only reach the localized not-found.tsx through a matched route
export default function CatchAll() {
  notFound()
}
