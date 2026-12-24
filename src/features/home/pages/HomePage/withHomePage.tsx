
import { ContactFormInfo } from '@/types/ContactFormInfo'
import { HomeIntro } from '@/types/HomeIntro'
import { HomeHighlight } from '@/types/HomeHighlight'
import { HomeSubsidiary } from '@/types/HomeSubsidiary'

interface HomePageAcceptProps {
  params: { locale: string }
  contactFormInfo: ContactFormInfo | null
  homeIntro: HomeIntro | null
  homeHighlight: HomeHighlight | null
  homeSubsidiary: HomeSubsidiary | null
}

export interface HomePageProps {
  params: { locale: string }
  contactFormInfo: ContactFormInfo | null
  homeIntro: HomeIntro | null
  homeHighlight: HomeHighlight | null
  homeSubsidiary: HomeSubsidiary | null
}
export function withHomePage(Component: React.FC<HomePageProps>) {
  function WithHomePage({
    params,
    contactFormInfo,
    homeIntro,
    homeHighlight,
    homeSubsidiary,
  }: HomePageAcceptProps) {
    const newProps: HomePageProps = {
      params,
      contactFormInfo,
      homeIntro,
      homeHighlight,
      homeSubsidiary,
    }
    return <Component {...newProps} />
  }

  return WithHomePage
}


