
import { MediaType } from '@/types/MediaType'

export interface AboutCardProps {
  title: string
  content: string
  // CMS image; imageUrl is the built-in one, used while the CMS slot is empty
  image?: MediaType | null
  imageUrl: string
  icon?: React.ReactNode
}
