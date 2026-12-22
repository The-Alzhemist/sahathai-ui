import { ServicesPageProps } from './ServicesPage'
import { useRouter } from '@/libs/intl/navigation'
export function withServicesPage(Component: React.FC<ServicesPageProps>) {
  function WithServicesPage({ contactFormInfo }: ServicesPageProps) {
    useRouter() //NOTE:
    return <Component contactFormInfo={contactFormInfo} />
  }

  return WithServicesPage
}
