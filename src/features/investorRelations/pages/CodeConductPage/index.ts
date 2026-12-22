import { Policy } from '@/types/Policy'
import { ContactFormInfo } from '@/types/ContactFormInfo'

export interface CodeOfConductPageProps {
  policyData: Policy[]
  contactFormInfo: ContactFormInfo | null
}
