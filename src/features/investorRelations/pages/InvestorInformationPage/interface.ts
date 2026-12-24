import { StockData } from '@/features/investorRelations/components/StockMarketInformation/interface'
import { AnnualReport } from '@/types/AnnualReport'
import { ContactFormInfo } from '@/types/ContactFormInfo'
import { InvestorVideoItem } from '@/types/InvestorVideo'

export interface InvestorInformationPageAcceptProps {
  stockData: StockData[]
  annualReportData: AnnualReport[]
  contactFormInfo: ContactFormInfo | null
  videos: InvestorVideoItem[]
}

export interface InvestorInformationPageProps {
  stockData: StockData[]
  annualReportData: AnnualReport[]
  contactFormInfo: ContactFormInfo | null
  videos: InvestorVideoItem[]
}
