import { MediaType } from './MediaType'

export type HomeIntro = {
  id: number
  documentId: string
  locale: string
  title: string | null
  subTitle: string | null
  heading: string | null
  content: string | null
  image1: MediaType | null
  image2: MediaType | null
  image3: MediaType | null
  image4: MediaType | null
}

export type HomeIntroImageField = 'image1' | 'image2' | 'image3' | 'image4'
