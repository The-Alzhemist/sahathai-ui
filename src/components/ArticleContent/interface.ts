import { DescriptionType } from '@/types/DescriptionType'

export interface ArticleContentProps {
  title: string
  publishDate: string | null
  imageUrl?: string
  description: DescriptionType
}
