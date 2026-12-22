import { StockData } from '@/features/investorRelations/components/StockMarketInformation/interface'
import { AnnualReport } from '@/types/AnnualReport'
import { ContactFormInfo } from '@/types/ContactFormInfo'

export interface InvestorInformationPageAcceptProps {
  stockData: StockData[]
  annualReportData: AnnualReport[]
  contactFormInfo: ContactFormInfo | null
}

export interface InvestorInformationPageProps {
  stockData: StockData[]
  annualReportData: AnnualReport[]
  contactFormInfo: ContactFormInfo | null
}
