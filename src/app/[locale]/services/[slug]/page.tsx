import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'

import { ComprehensiveCommercialPortDetail } from '@/features/services/components/ComprehensiveCommercialPortDetail'
import { getServiceList } from '@/libs/serviceList'

interface ServiceDetailProps {
  params: Promise<{ locale: string; slug: string }>
}

async function getService({
  locale,
  slug,
}: Awaited<ServiceDetailProps['params']>) {
  const services = await getServiceList(locale)

  return services.find(service => service.slug === slug) ?? notFound()
}

// No loading.tsx for this route, and the one of /services sits in its (list)
// group: with a loading UI above, the response starts before notFound() runs and
// a removed service would answer 200 instead of 404.
export default async function ServiceDetail(props: ServiceDetailProps) {
  const params = await props.params
  return (
    <ComprehensiveCommercialPortDetail service={await getService(params)} />
  )
}

export async function generateMetadata(
  props: ServiceDetailProps
): Promise<Metadata> {
  const params = await props.params
  const { name } = await getService(params)
  const t = await getTranslations('MetaData')
  const title = t('Service.DetailTitle', { name })

  return {
    title,
    description: t('Service.Description'),
    openGraph: {
      title,
      description: t('Service.Description'),
      images: [
        {
          url: `${process.env.DOMAIN_NAME}/seo/service/service-meta-img-${params.locale}.png`,
          width: 800,
          height: 600,
          alt: 'sahathai-service-meta-image',
        },
      ],
    },
  }
}
