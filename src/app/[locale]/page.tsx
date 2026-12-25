import { HomePage } from '@/features/home/pages/HomePage'
import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { getContactFormInfo } from '@/libs/strapi/contactFormInfo'
import { getHomeIntro } from '@/libs/strapi/homeIntro'
import { getHomeHighlight } from '@/libs/strapi/homeHighlight'
import { organizationJsonLd } from '@/libs/structuredData'
import { JsonLd } from '@/components/JsonLd'
import { getHomeSubsidiary } from '@/libs/strapi/homeSubsidiary'

export default async function Home(props: {
  params: Promise<{ locale: string }>
}) {
  const params = await props.params
  const [contactFormInfo, homeIntro, homeHighlight, homeSubsidiary] =
    await Promise.all([
      getContactFormInfo(params.locale),
      getHomeIntro(params.locale),
      getHomeHighlight(params.locale),
      getHomeSubsidiary(params.locale),
    ])

  const common = await getTranslations('common')

  return (
    <>
      <h1 className='sr-only'>
        {common('sahathai')} {common('terminal')}
      </h1>
      <JsonLd data={organizationJsonLd} />
      <HomePage
        params={params}
        contactFormInfo={contactFormInfo}
        homeIntro={homeIntro}
        homeHighlight={homeHighlight}
        homeSubsidiary={homeSubsidiary}
      />
    </>
  )
}

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const params = await props.params

  const { locale } = params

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
