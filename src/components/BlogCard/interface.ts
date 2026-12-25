export interface NewsCardProps {
  title: string
  createdAt: string
  slug: string
  page: string
  publishDate: string | null
  imageUrl?: string
  description: string
  direction?: 'horizontal' | 'vertical'
}
