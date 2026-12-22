export type ContactPanel = {
  id: number
  intro: string | null
  address: string | null
  coordinator: string | null
  phone: string | null
  fax: string | null
}

export type ContactFormInfo = {
  id: number
  documentId: string
  locale: string
  contactForm: ContactPanel | null
  fraudComplaintForm: ContactPanel | null
  antiCorruptionForm: ContactPanel | null
  irContactForm: ContactPanel | null
  companySecretaryForm: ContactPanel | null
}

export type ContactPanelField =
  'intro' | 'address' | 'coordinator' | 'phone' | 'fax'

export type ContactFormInfoPanelField =
  | 'contactForm'
  | 'fraudComplaintForm'
  | 'antiCorruptionForm'
  | 'irContactForm'
  | 'companySecretaryForm'
