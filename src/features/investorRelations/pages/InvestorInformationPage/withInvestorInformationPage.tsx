import {
  InvestorInformationPageAcceptProps,
  InvestorInformationPageProps,
} from '@/features/investorRelations/pages/InvestorInformationPage/interface'
export function withInvestorInformationPage(
  Component: React.FC<InvestorInformationPageProps>
) {
  function WithInvestorInformationPage({
    stockData,
    annualReportData,
    contactFormInfo,
    videos,
  }: InvestorInformationPageAcceptProps) {
    const props = {
      stockData,
      annualReportData,
      contactFormInfo,
      videos,
    }

    return <Component {...props} />
  }

  return WithInvestorInformationPage
}
