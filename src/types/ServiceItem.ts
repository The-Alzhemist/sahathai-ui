import { MediaType } from './MediaType'

// Repeatable component: any number per service, in display order
export type ServiceItemSection = {
  id: number
  title: string | null
  image: MediaType | null
  content: string | null
}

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
  sections: ServiceItemSection[] | null
}
