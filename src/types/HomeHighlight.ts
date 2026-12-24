import { MediaType } from './MediaType'

export type HomeHighlightCardNumber = 1 | 2 | 3

type HomeHighlightCards = Record<
  | `card${HomeHighlightCardNumber}Title`
  | `card${HomeHighlightCardNumber}Content`,
  string | null
> &
  Record<`card${HomeHighlightCardNumber}Icon`, MediaType | null>

export type HomeHighlight = HomeHighlightCards & {
  id: number
  documentId: string
  locale: string
  title: string | null
  description: string | null
}
