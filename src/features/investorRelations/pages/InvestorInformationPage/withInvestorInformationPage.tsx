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
  }: InvestorInformationPageAcceptProps) {
    const props = {
      stockData,
      annualReportData,
      contactFormInfo,
    }

    return <Component {...props} />
  }

  return WithInvestorInformationPage
}
