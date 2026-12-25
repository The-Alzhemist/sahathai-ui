import { ShareHolderPage } from '@/features/investorRelations/pages/ShareHolderPage'
import { getTranslations } from 'next-intl/server'

export default async function ShareHolder() {
  return <ShareHolderPage />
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
    title: t('ShareHolder.Title'),
    description: t('ShareHolder.Description'),
    openGraph: {
      title: t('ShareHolder.Title'),
      description: t('ShareHolder.Description'),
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
