import { HomePage } from '@/features/home/pages/HomePage'
import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { getContactFormInfo } from '@/libs/strapi/contactFormInfo'
import { getHomeIntro } from '@/libs/strapi/homeIntro'

export default async function Home({ params }: { params: { locale: string } }) {
  const [contactFormInfo, homeIntro] = await Promise.all([
    getContactFormInfo(params.locale),
    getHomeIntro(params.locale),
  ])

  return (
    <HomePage
      params={params}
      contactFormInfo={contactFormInfo}
      homeIntro={homeIntro}
    />
  )
}

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const t = await getTranslations('MetaData')

  return {
    title: t('Home.Title'),
    description: t('Home.Description'),
    openGraph: {
      title: t('Home.Title'),
      description: t('Home.Description'),
      images: [
        {
          url: `${process.env.DOMAIN_NAME}/seo/home/home-meta-img-${locale}.png`,
          width: 800,
          height: 600,
          alt: 'sahathai-meta-image',
        },
      ],
    },
  }
}
