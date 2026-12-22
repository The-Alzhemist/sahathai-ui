import { Machinery } from '@/types/Machinery'
import { ContactFormInfo } from '@/types/ContactFormInfo'

export interface InfrastructureContainersPageProps {
  machineryData: Machinery[]
  contactFormInfo: ContactFormInfo | null
}
