import { Machinery } from '@/types/Machinery'
import { ContactFormInfo } from '@/types/ContactFormInfo'
import {
  GuidelineSection,
  InnovationSection,
} from '@/types/InfrastructureSections'

export interface InfrastructureContainersPageProps {
  machineryData: Machinery[]
  innovation: InnovationSection
  guidelines: GuidelineSection
  contactFormInfo: ContactFormInfo | null
}
