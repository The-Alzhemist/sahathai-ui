import { ContactUsTypeEnum } from '@/enums/ContactUsEnum'
import { IconProps } from '../icons/interface'
import { ContactFormInfo } from '@/types/ContactFormInfo'

export interface ContactUsProps {
  className?: string
  isShowMenuBar?: boolean
  contactFormInfo: ContactFormInfo | null
}

export interface ContactUsAcceptProps {
  className?: string
  isShowMenuBar?: boolean
  contactFormInfo: ContactFormInfo | null
}

export interface CardProps {
  Icon: React.FC<IconProps>
  title: string
  description: string
  contactUsType: ContactUsTypeEnum
}

export interface ContactUsFormType {
  name: string
  email: string
  phone: string
  message: string
  type: ContactUsTypeEnum
}

export type ContactUsFormVariant =
  | 'default'
  | 'antiCorruption'
  | 'ir'
  | 'companySecretary'

export interface ContactUsFormProps {
  variant?: ContactUsFormVariant
  // From the CMS single type `contact-form-info`; null falls back to the message files
  contactFormInfo: ContactFormInfo | null
}
