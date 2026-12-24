import { ServiceImage } from '@/types/ServiceListItem'

export interface ServiceNameProps {
  name: string
  logos: ServiceImage[]
  logoHeight: number
  // Very wide logos get shorter instead of pushing the name away
  logoMaxWidth: number
}
