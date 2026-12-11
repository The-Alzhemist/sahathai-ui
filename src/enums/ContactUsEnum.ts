export enum ContactUsTypeEnum {
  CONTACT = 'contact-form',
  FRAUD_COMPLAINT = 'fraud-complaint-form',
  ANTI_CORRUPTION = 'anti-corruption-form',
  IR_CONTACT = 'ir-contact-form',
  COMPANY_SECRETARY = 'company-secretary-form',
}

// Hidden honeypot field in the contact form; real users never fill it
export const CONTACT_HONEYPOT_FIELD = 'website'

// Complaint-style forms are shown with the red accent
export function isComplaintContactType(type: ContactUsTypeEnum): boolean {
  return (
    type === ContactUsTypeEnum.FRAUD_COMPLAINT ||
    type === ContactUsTypeEnum.ANTI_CORRUPTION
  )
}
