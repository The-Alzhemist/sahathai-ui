export type ServiceImage = {
  url: string
  alt: string
  // null when unknown
  width: number | null
  height: number | null
}

export type ServiceSection = {
  title: string
  image: ServiceImage | null
  // One entry per paragraph
  contents: string[]
}

// A service as the pages use it, whether it comes from the CMS or is built in
export type ServiceListItem = {
  slug: string
  name: string
  logos: ServiceImage[]
  cardImage: ServiceImage | null
  cardText: string
  sections: ServiceSection[]
}

export type ServiceMenuItem = Pick<ServiceListItem, 'slug' | 'name'>
