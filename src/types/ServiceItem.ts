import { MediaType } from './MediaType'

// Entry of the CMS collection `service-item`: one service in the menu, on
// /services and at /services/{slug}. Not the same as Service, the home page cards.
export type ServiceItem = {
  id: number
  documentId: string
  locale: string
  name: string
  slug: string
  order: number | null
  logos: MediaType[] | null
  cardImage: MediaType | null
  cardText: string | null
  section1Title: string | null
  section1Image: MediaType | null
  section1Content: string | null
  section2Title: string | null
  section2Image: MediaType | null
  section2Content: string | null
}
