import { InfrastructureContainersPage } from '@/features/infrastructureContainers/pages/InfrastructureContainersPage'
import { getTranslations } from 'next-intl/server'
import { getMachineries } from '@/libs/strapi/machinery'
import { getContactFormInfo } from '@/libs/strapi/contactFormInfo'

export default async function InfrastructureContainers({
  params: { locale },
}: {
  params: { locale: string }
}) {
  const [machineryResponse, contactFormInfo] = await Promise.all([
    getMachineries(locale),
    getContactFormInfo(locale),
  ])

  return (
    <InfrastructureContainersPage
      machineryData={machineryResponse.data}
      contactFormInfo={contactFormInfo}
    />
  )
}

export async function generateMetadata({
  params: { locale },
}: {
  params: {
    locale: string
  }
}) {
  const t = await getTranslations('MetaData')

  return {
    title: t('Infrastructure.Title'),
    description: t('Infrastructure.Description'),
    openGraph: {
      title: t('Infrastructure.Title'),
      description: t('Infrastructure.Description'),
      images: [
        {
          url: `${process.env.DOMAIN_NAME}/seo/container/container-meta-img-${locale}.png`,
          width: 800,
          height: 600,
          alt: 'sahathai-infra-meta-image',
        },
      ],
    },
  }
}
