import { RichTextNode } from './DescriptionType'
import { MediaType } from './MediaType'

export type GuidelineLabelColor = 'red' | 'yellow' | 'green'

export type GuidelineHeading = {
  id: number
  documentId: string
  locale: string
  title: string | null
}

// Entry of the CMS collection `operation-guideline`: one tab
export type OperationGuideline = {
  id: number
  documentId: string
  locale: string
  title: string
  // Also the #anchor that opens the tab
  slug: string
  order: number | null
  image: MediaType | null
  content: RichTextNode[] | null
  // One red bullet per line
  notes: string | null
  labels:
    | {
        id: number
        color: GuidelineLabelColor | null
        label: string | null
        text: string | null
      }[]
    | null
  box: {
    id: number
    text: string | null
    linkLabel: string | null
    linkUrl: string | null
  } | null
}
