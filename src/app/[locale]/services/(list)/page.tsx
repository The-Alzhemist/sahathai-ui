import { ServicesPage } from '@/features/services/pages/ServicesPage'
import { getTranslations } from 'next-intl/server'
import { getContactFormInfo } from '@/libs/strapi/contactFormInfo'
import { getServicesHeading } from '@/libs/strapi/servicesHeading'
import { getServiceList } from '@/libs/serviceList'

export default async function Services(props: {
  params: Promise<{ locale: string }>
}) {
  const params = await props.params

  const { locale } = params

  const [contactFormInfo, servicesHeading, services] = await Promise.all([
    getContactFormInfo(locale),
    getServicesHeading(locale),
    getServiceList(locale),
  ])

  return (
    <ServicesPage
      contactFormInfo={contactFormInfo}
      servicesHeading={servicesHeading}
      services={services}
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
    title: t('Service.Title'),
    description: t('Service.Description'),
    openGraph: {
      title: t('Service.Title'),
      description: t('Service.Description'),
      images: [
        {
          url: `${process.env.DOMAIN_NAME}/seo/service/service-meta-img-${locale}.png`,
          width: 800,
          height: 600,
          alt: 'sahathai-service-meta-image',
        },
      ],
    },
  }
}
