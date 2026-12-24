import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { Animation } from '@/components/Animation'
import { DoubleQuoteIcon } from '@/components/icons/DoubleQuoteIcon'
import { HighlightCard } from '../HighlightCard'
import { getStrapiImageUrl } from '@/libs/util'
import { HomeHighlight, HomeHighlightCardNumber } from '@/types/HomeHighlight'

// Everything can be replaced from the CMS (card1..card3); these are the built-in
// values used while a CMS field is empty
const cards: {
  number: HomeHighlightCardNumber
  messageKey: string
  imageUrl: string
}[] = [
  { number: 1, messageKey: 'location', imageUrl: '/home/location.png' },
  {
    number: 2,
    messageKey: 'flexibility',
    imageUrl: '/home/customer-review.png',
  },
  { number: 3, messageKey: 'locationEasyAccess', imageUrl: '/home/target.png' },
]

interface HighlightProps {
  homeHighlight: HomeHighlight | null
}

export function Highlight({ homeHighlight }: HighlightProps) {
  const t = useTranslations('HomePage.Highlight')

  return (
    <section className='relative container min-h-[670px] '>
      <div className='absolute inset-0 -z-10'>
        <Image
          src='/home/new/home-highlight.webp'
          alt='lisense background'
          fill
          className='object-cover'
          priority
        />
      </div>

      <div className='max-w-[951px] mx-auto grid grid-cols-[36px_1fr] gap-x-[16px] gap-y-[8px]'>
        <DoubleQuoteIcon
          className='text-secondary self-center'
          width='36'
          height='17'
        />
        <h2 className='headline-2 text-navy'>
          {homeHighlight?.title?.trim() || t('title')}
        </h2>
        <div />
        <p className='body-1 text-black-6 whitespace-pre-line'>
          {homeHighlight?.description?.trim() || t('description')}
        </p>
      </div>

      <Animation className='max-w-[951px] mx-auto mt-[50px] flex justify-center flex-wrap gap-[32px] pb-14 md:pb-0'>
        {cards.map(({ number, messageKey, imageUrl }) => {
          const icon = homeHighlight?.[`card${number}Icon`]

          return (
            <HighlightCard
              key={number}
              title={
                homeHighlight?.[`card${number}Title`]?.trim() ||
                t(`${messageKey}.title`)
              }
              description={
                homeHighlight?.[`card${number}Content`]?.trim() ||
                t(`${messageKey}.description`)
              }
              imageUrl={icon ? getStrapiImageUrl(icon.url) : imageUrl}
            />
          )
        })}
      </Animation>
    </section>
  )
}
