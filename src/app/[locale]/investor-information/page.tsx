import { StockData } from '@/features/investorRelations/components/StockMarketInformation/interface'
import { InvestorInformationPage } from '@/features/investorRelations/pages/InvestorInformationPage'
import { getInvestorVideoItems } from '@/libs/investorVideoItems'
import { getStockData } from '@/libs/stock'
import { getAnnualReports } from '@/libs/strapi/annualReport'
import { getContactFormInfo } from '@/libs/strapi/contactFormInfo'
import { getTranslations } from 'next-intl/server'
import { headers } from 'next/headers'

export default async function InvestorInformation(props: {
  params: Promise<{ locale: string }>
}) {
  const params = await props.params
  const { locale } = params
  const host = (await headers()).get('host')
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

  const [annualReportResponse, contactFormInfo, videos] = await Promise.all([
    getAnnualReports(locale, 3),
    getContactFormInfo(locale),
    getInvestorVideoItems(locale),
  ])

  const t = await getTranslations('Menu')

  return (
    <>
      <h1 className='sr-only'>{t('investorRelations.investorInformation')}</h1>
      <InvestorInformationPage
        stockData={stockData}
        annualReportData={annualReportResponse.data}
        contactFormInfo={contactFormInfo}
        videos={videos}
      />
    </>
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
