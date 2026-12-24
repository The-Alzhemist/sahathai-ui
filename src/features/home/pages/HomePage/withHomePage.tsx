
import { ContactFormInfo } from '@/types/ContactFormInfo'
import { HomeIntro } from '@/types/HomeIntro'
import { HomeHighlight } from '@/types/HomeHighlight'

interface HomePageAcceptProps {
  params: { locale: string }
  contactFormInfo: ContactFormInfo | null
  homeIntro: HomeIntro | null
  homeHighlight: HomeHighlight | null
}

export interface HomePageProps {
  params: { locale: string }
  contactFormInfo: ContactFormInfo | null
  homeIntro: HomeIntro | null
  homeHighlight: HomeHighlight | null
}
export function withHomePage(Component: React.FC<HomePageProps>) {
  function WithHomePage({
    params,
    contactFormInfo,
    homeIntro,
    homeHighlight,
  }: HomePageAcceptProps) {
    const newProps: HomePageProps = {
      params,
      contactFormInfo,
      homeIntro,
      homeHighlight,
    }
    return <Component {...newProps} />
  }

  return WithHomePage
}


