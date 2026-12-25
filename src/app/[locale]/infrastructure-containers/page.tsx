import { InfrastructureContainersPage } from '@/features/infrastructureContainers/pages/InfrastructureContainersPage'
import { getTranslations } from 'next-intl/server'
import { getMachineries } from '@/libs/strapi/machinery'
import { getContactFormInfo } from '@/libs/strapi/contactFormInfo'
import { getInnovationSection } from '@/libs/innovationSection'
import { getGuidelineSection } from '@/libs/guidelineSection'

export default async function InfrastructureContainers(props: {
  params: Promise<{ locale: string }>
}) {
  const params = await props.params

  const { locale } = params

  const [machineryResponse, contactFormInfo, innovation, guidelines] =
    await Promise.all([
      getMachineries(locale),
      getContactFormInfo(locale),
      getInnovationSection(locale),
      getGuidelineSection(locale),
    ])

  return (
    <InfrastructureContainersPage
      machineryData={machineryResponse.data}
      innovation={innovation}
      guidelines={guidelines}
      contactFormInfo={contactFormInfo}
    />
  )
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
