import { MediaType } from './MediaType'

export type InnovationItem = {
  id: number
  text: string
  icon: MediaType | null
}

// One business group: a column of the section, with its items in each band
export type InnovationGroup = {
  id: number
  name: string
  icon: MediaType | null
  processItems: InnovationItem[] | null
  serviceItems: InnovationItem[] | null
  safetyItems: InnovationItem[] | null
}

export type LogisticInnovation = {
  id: number
  documentId: string
  locale: string
  title: string | null
  processTitle: string | null
  processSubtitle: string | null
  serviceTitle: string | null
  serviceSubtitle: string | null
  safetyTitle: string | null
  safetySubtitle: string | null
  groups: InnovationGroup[] | null
}
