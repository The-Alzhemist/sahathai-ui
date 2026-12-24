import { MediaType } from './MediaType'

export type HomeSubsidiary = {
  id: number
  documentId: string
  locale: string
  title: string | null
  description: string | null
  logos: MediaType[] | null
}
