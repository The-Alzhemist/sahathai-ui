import { ArticleEnum } from '@/enums/ArticleEnum'
import { MediaType } from './MediaType'

export type ArticleCardDataType = {
  documentId: string
  title: string
  slug: string
  locale: string
  type: ArticleEnum
  publishDate: string | null
  updatedAt: string
  shortDescription: string
  // Optional in the CMS, so an article can be published without one
  cover: MediaType | null
}
