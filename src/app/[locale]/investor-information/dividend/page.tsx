import { getTranslations } from 'next-intl/server'

import { DividendPage } from '@/features/investorRelations/pages/DividendPage/DividendPage'

export default async function Dividend() {
  return <DividendPage />
}

export async function generateMetadata(props: {
  params: Promise<{
    locale: string
  }>
}) {
  const params = await props.params

  const { locale } = params

  const t = await getTranslations('MetaData')

  return {
    title: t('Dividend.Title'),
    description: t('Dividend.Description'),
    openGraph: {
      title: t('Dividend.Title'),
      description: t('Dividend.Description'),
      images: [
        {
          url: `${process.env.DOMAIN_NAME}/seo/investor/investor-meta-img-${locale}.png`,
          width: 800,
          height: 600,
          alt: 'sahathai-investor-meta-image',
        },
      ],
    },
  }
}
