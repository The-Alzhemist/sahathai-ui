
import { ContactFormInfo } from '@/types/ContactFormInfo'

interface HomePageAcceptProps {
  params: { locale: string }
  contactFormInfo: ContactFormInfo | null
}

export interface HomePageProps {
  params: { locale: string }
  contactFormInfo: ContactFormInfo | null
}
export function withHomePage(Component: React.FC<HomePageProps>) {
  function WithHomePage({ params, contactFormInfo }: HomePageAcceptProps) {
    const newProps: HomePageProps = {
      params,
      contactFormInfo,
    }
    return <Component {...newProps} />
  }

  return WithHomePage
}


