
import { ContactFormInfo } from '@/types/ContactFormInfo'
import { HomeIntro } from '@/types/HomeIntro'

interface HomePageAcceptProps {
  params: { locale: string }
  contactFormInfo: ContactFormInfo | null
  homeIntro: HomeIntro | null
}

export interface HomePageProps {
  params: { locale: string }
  contactFormInfo: ContactFormInfo | null
  homeIntro: HomeIntro | null
}
export function withHomePage(Component: React.FC<HomePageProps>) {
  function WithHomePage({
    params,
    contactFormInfo,
    homeIntro,
  }: HomePageAcceptProps) {
    const newProps: HomePageProps = {
      params,
      contactFormInfo,
      homeIntro,
    }
    return <Component {...newProps} />
  }

  return WithHomePage
}


