import { PerformanceReportPage } from '@/features/investorRelations/pages/PerformanceReportPage/PerformanceReportPage'
import { getOperatingResults } from '@/libs/strapi/operatingResult'
import { getTranslations } from 'next-intl/server'

export default async function PerformanceReport(props: {
  params: Promise<{ locale: string }>
}) {
  const params = await props.params
  const { locale } = params

  const response = await getOperatingResults(locale)

  return <PerformanceReportPage performanceReportData={response.data} />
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
    title: t('PerformanceReport.Title'),
    description: t('PerformanceReport.Description'),
    openGraph: {
      title: t('PerformanceReport.Title'),
      description: t('PerformanceReport.Description'),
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
