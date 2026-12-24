import { ServicesPageProps } from './ServicesPage'
import { useRouter } from '@/libs/intl/navigation'
export function withServicesPage(Component: React.FC<ServicesPageProps>) {
  function WithServicesPage(props: ServicesPageProps) {
    useRouter() //NOTE:
    return <Component {...props} />
  }

  return WithServicesPage
}
