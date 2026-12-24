import { MediaType } from './MediaType'

export type HomeIntroCardNumber = 1 | 2 | 3 | 4 | 5

type HomeIntroCards = Record<
  `card${HomeIntroCardNumber}Title` | `card${HomeIntroCardNumber}Content`,
  string | null
> &
  Record<
    `card${HomeIntroCardNumber}Image` | `card${HomeIntroCardNumber}Icon`,
    MediaType | null
  >

export type HomeIntro = HomeIntroCards & {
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
