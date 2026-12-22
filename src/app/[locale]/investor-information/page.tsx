import { StockData } from '@/features/investorRelations/components/StockMarketInformation/interface'
import { InvestorInformationPage } from '@/features/investorRelations/pages/InvestorInformationPage'
import { getStockData } from '@/libs/stock'
import { getAnnualReports } from '@/libs/strapi/annualReport'
import { getTranslations } from 'next-intl/server'
import { headers } from 'next/headers'

export default async function InvestorInformation({
  params,
}: {
  params: { locale: string }
}) {
  const { locale } = params
  const host = headers().get('host')
  let stockData: StockData[] = []

  if (host?.includes('localhost')) {
    // mock data เวลา dev
    stockData = [
      {
        date: '2025-09-11',
        open: 12,
        high: 13,
        low: 11.5,
        close: 12.8,
        adjusted_close: 12.8,
        volume: 123456,
      },
    ]
  } else {
    stockData = await getStockData()
  }

  const annualReportResponse = await getAnnualReports(locale, 3)

  return (
    <InvestorInformationPage
      stockData={stockData}
      annualReportData={annualReportResponse.data}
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
    title: t('InvestorInformation.Title'),
    description: t('InvestorInformation.Description'),
    openGraph: {
      title: t('InvestorInformation.Title'),
      description: t('InvestorInformation.Description'),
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
