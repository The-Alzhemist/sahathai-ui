import { Form, Formik, FormikHelpers } from 'formik'
import { useTranslations } from 'next-intl'
import { toast, ToastOptions } from 'react-toastify'
import { useRef } from 'react'

import {
  CONTACT_HONEYPOT_FIELD,
  ContactUsTypeEnum,
  isComplaintContactType,
} from '@/enums/ContactUsEnum'
import { ContactTypeField } from '../forms/ContactTypeField'
import { InputField } from '../forms/InputField'
import { TextAreaField } from '../forms/TextAreaField'
import { EnvelopeIcon } from '../icons/EnvelopeIcon'
import { LocationIcon } from '../icons/LocationIcon'
import { MailIcon } from '../icons/MailIcon'
import { PrinterIcon } from '../icons/PrinterIcon'
import { TelephoneIcon } from '../icons/TelephoneIcon'
import { UserIcon } from '../icons/UserIcon'
import { RedWarningIcon } from '../icons/WarningRedIcon'
import { Card } from './Card'
import { contactUsInitialValue } from './ContactUsInitialValue'
import { contactUsValidationSchema } from './ContactUsValidation'
import {
  ContactUsFormProps,
  ContactUsFormType,
  ContactUsFormVariant,
} from './interface'
import { IconProps } from '../icons/interface'
import {
  ContactFormInfoPanelField,
  ContactPanelField,
} from '@/types/ContactFormInfo'

// Form type tabs shown for each variant; the first one is selected by default
const VARIANT_TYPES: Record<ContactUsFormVariant, ContactUsTypeEnum[]> = {
  default: [ContactUsTypeEnum.CONTACT, ContactUsTypeEnum.FRAUD_COMPLAINT],
  antiCorruption: [ContactUsTypeEnum.ANTI_CORRUPTION],
  ir: [ContactUsTypeEnum.IR_CONTACT],
  companySecretary: [ContactUsTypeEnum.COMPANY_SECRETARY],
}

const TYPE_TAB: Record<
  ContactUsTypeEnum,
  { labelKey: string; Icon: React.FC<IconProps> }
> = {
  [ContactUsTypeEnum.CONTACT]: { labelKey: 'contactForm', Icon: MailIcon },
  [ContactUsTypeEnum.FRAUD_COMPLAINT]: {
    labelKey: 'fraudComplaintForm',
    Icon: RedWarningIcon,
  },
  [ContactUsTypeEnum.ANTI_CORRUPTION]: {
    labelKey: 'antiCorruptionForm',
    Icon: RedWarningIcon,
  },
  [ContactUsTypeEnum.IR_CONTACT]: { labelKey: 'irContactForm', Icon: MailIcon },
  [ContactUsTypeEnum.COMPANY_SECRETARY]: {
    labelKey: 'companySecretaryForm',
    Icon: MailIcon,
  },
}

// Emails stay in code on purpose: the client asks the dev team to change them,
// so they are not part of the CMS panel
const TYPE_EMAIL: Record<ContactUsTypeEnum, string> = {
  [ContactUsTypeEnum.CONTACT]: 'cs@sahathaiterminal.com',
  [ContactUsTypeEnum.FRAUD_COMPLAINT]: 'cs@sahathaiterminal.com',
  [ContactUsTypeEnum.ANTI_CORRUPTION]: 'anticorrupt.stt@sahathaiterminal.com',
  [ContactUsTypeEnum.IR_CONTACT]: 'ir@sahathaiterminal.com',
  [ContactUsTypeEnum.COMPANY_SECRETARY]: 'papichaya.b@sahathaiterminal.com',
}

// Field of the CMS single type `contact-form-info` that holds each form's panel
const TYPE_PANEL_FIELD: Record<ContactUsTypeEnum, ContactFormInfoPanelField> = {
  [ContactUsTypeEnum.CONTACT]: 'contactForm',
  [ContactUsTypeEnum.FRAUD_COMPLAINT]: 'fraudComplaintForm',
  [ContactUsTypeEnum.ANTI_CORRUPTION]: 'antiCorruptionForm',
  [ContactUsTypeEnum.IR_CONTACT]: 'irContactForm',
  [ContactUsTypeEnum.COMPANY_SECRETARY]: 'companySecretaryForm',
}

// Message keys of the coordinator row title
const COORDINATOR_TITLE_KEY: Record<ContactUsTypeEnum, string> = {
  [ContactUsTypeEnum.CONTACT]: 'customerService.coordinator.title',
  [ContactUsTypeEnum.FRAUD_COMPLAINT]: 'customerService.coordinator.title',
  [ContactUsTypeEnum.ANTI_CORRUPTION]: 'customerService.coordinator.title',
  [ContactUsTypeEnum.IR_CONTACT]: 'investorRelations.coordinator.title',
  [ContactUsTypeEnum.COMPANY_SECRETARY]: 'companySecretary.coordinator.title',
}

// Message keys used when the CMS has no panel for a form (not filled in yet,
// not published, or no entry in this locale); null means the row is not shown
const FALLBACK_PANEL_KEYS: Record<ContactUsTypeEnum, PanelValues<string | null>> = {
  [ContactUsTypeEnum.CONTACT]: {
    intro: null,
    address: 'address.description',
    coordinator: 'customerService.coordinator.description',
    phone: 'contactNumber.description',
    fax: null,
  },
  [ContactUsTypeEnum.FRAUD_COMPLAINT]: {
    intro: null,
    address: 'address.descriptionComplaint',
    coordinator: null,
    phone: 'contactNumber.description',
    fax: 'fax.description',
  },
  [ContactUsTypeEnum.ANTI_CORRUPTION]: {
    intro: null,
    address: 'address.descriptionComplaint',
    coordinator: null,
    phone: 'contactNumber.description',
    fax: 'fax.description',
  },
  [ContactUsTypeEnum.IR_CONTACT]: {
    intro: 'investorRelations.description',
    address: null,
    coordinator: 'investorRelations.coordinator.description',
    phone: 'contactNumber.description',
    fax: null,
  },
  [ContactUsTypeEnum.COMPANY_SECRETARY]: {
    intro: null,
    address: 'companySecretary.address',
    coordinator: 'companySecretary.coordinator.description',
    phone: 'companySecretary.phone',
    fax: null,
  },
}

const TOAST_OPTIONS: ToastOptions = {
  position: 'top-center',
  autoClose: 3000,
  theme: 'light',
}

type PanelValues<T> = Record<ContactPanelField, T>

function hasText(value: string | null | undefined): value is string {
  return !!value?.trim()
}

// Rows in a fixed order: intro, address, coordinator, phone, fax, email.
// An empty CMS field hides its row.
function ContactPanelRows({
  panel,
  type,
}: {
  panel: PanelValues<string | null>
  type: ContactUsTypeEnum
}) {
  const t = useTranslations('ContactUs')
  const common = useTranslations('common')

  return (
    <>
      {hasText(panel.intro) && (
        <p className='body-1 text-black-6 whitespace-pre-line'>{panel.intro}</p>
      )}
      {hasText(panel.address) && (
        <Card
          Icon={LocationIcon}
          title={t('address.title')}
          description={panel.address}
          contactUsType={type}
        />
      )}
      {hasText(panel.coordinator) && (
        <Card
          Icon={UserIcon}
          title={t(COORDINATOR_TITLE_KEY[type])}
          description={panel.coordinator}
          contactUsType={type}
        />
      )}
      {hasText(panel.phone) && (
        <Card
          Icon={TelephoneIcon}
          title={t('contactNumber.title')}
          description={panel.phone}
          contactUsType={type}
        />
      )}
      {hasText(panel.fax) && (
        <Card
          Icon={PrinterIcon}
          title={t('fax.title')}
          description={panel.fax}
          contactUsType={type}
        />
      )}
      <Card
        Icon={EnvelopeIcon}
        title={common('email')}
        description={TYPE_EMAIL[type]}
        contactUsType={type}
      />
    </>
  )
}

export function ContactUsForm({
  variant = 'default',
  contactFormInfo,
}: ContactUsFormProps) {
  const t = useTranslations('ContactUs')
  const common = useTranslations('common')
  const types = VARIANT_TYPES[variant]

  const fallbackPanel = (type: ContactUsTypeEnum): PanelValues<string | null> => {
    const keys = FALLBACK_PANEL_KEYS[type]
    const read = (key: string | null) => (key ? t(key) : null)
    return {
      intro: read(keys.intro),
      address: read(keys.address),
      coordinator: read(keys.coordinator),
      phone: read(keys.phone),
      fax: read(keys.fax),
    }
  }
  const initialValues: ContactUsFormType = {
    ...contactUsInitialValue,
    type: types[0],
  }

  const honeypotRef = useRef<HTMLInputElement>(null)

  const handleOnSubmitForm = async (
    value: ContactUsFormType,
    { resetForm }: FormikHelpers<ContactUsFormType>
  ) => {
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...value,
          [CONTACT_HONEYPOT_FIELD]: honeypotRef.current?.value ?? '',
        }),
      })
      if (!res.ok) throw new Error(`Contact API responded ${res.status}`)

      toast.success('Sent message successfully!', TOAST_OPTIONS)
      // Keep the selected tab after reset
      resetForm({ values: { ...initialValues, type: value.type } })
    } catch (error) {
      toast.error('Cannot send your message, please try again', TOAST_OPTIONS)
    }
  }

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={contactUsValidationSchema}
      onSubmit={handleOnSubmitForm}
    >
      {({ values, isSubmitting }) => {
        const isComplaint = isComplaintContactType(values.type)
        const isContact = !isComplaint
        return (
          <Form>
            <div className='flex gap-[24px] mobile:flex-col'>
              {types.map((type) => {
                const { labelKey, Icon } = TYPE_TAB[type]
                return (
                  <ContactTypeField
                    key={type}
                    className='flex-1'
                    name='type'
                    text={t(labelKey)}
                    value={type}
                    checked={values.type === type}
                    Icon={Icon}
                    contactUsType={type}
                  />
                )
              })}
            </div>
            <div className='flex gap-[50px] px-5 md:px-[65px] py-[48px] bg-white mt-[24px] shadow-6 rounded-[10px] mobile:flex-col'>
              <div className='max-w-[416px] w-full shrink-0 space-y-[15px] mobile:max-w-none'>
                <InputField
                  name='name'
                  label={t('nameField.label')}
                  placeholder={t('nameField.placeholder')}
                  inputClassName={isContact ? '' : 'focus:border-red-400'}
                />
                <InputField
                  name='phone'
                  type='text'
                  label={t('phoneNumberField.label')}
                  placeholder={t('phoneNumberField.placeholder')}
                  inputClassName={isContact ? '' : 'focus:border-red-400'}
                  onlyNumber
                />
                <InputField
                  name='email'
                  className='capitalize'
                  label={common('email')}
                  placeholder={t('emailField.placeholder')}
                  inputClassName={isContact ? '' : 'focus:border-red-400'}
                />
                <TextAreaField
                  textAreaClassName={`h-[154px] ${
                    isContact ? '' : 'focus:border-red-400'
                  }`}
                  name='message'
                  label={t('message.label')}
                  placeholder={t('message.placeholder')}
                  maxLength={500}
                />
                {/* Honeypot: hidden from users, bots tend to fill it */}
                <input
                  ref={honeypotRef}
                  type='text'
                  name={CONTACT_HONEYPOT_FIELD}
                  tabIndex={-1}
                  autoComplete='off'
                  aria-hidden='true'
                  className='absolute left-[-9999px] w-px h-px opacity-0'
                />
                <button
                  className={`${
                    isContact ? 'bg-background' : 'bg-red-400'
                  } w-full py-[10px] rounded-full text-white button disabled:opacity-60 disabled:cursor-not-allowed`}
                  type='submit'
                  disabled={isSubmitting}
                >
                  {t('submit')}
                </button>
              </div>
              <div className='min-w-0 flex-1 space-y-[33px]'>
                <ContactPanelRows
                  panel={
                    contactFormInfo?.[TYPE_PANEL_FIELD[values.type]] ??
                    fallbackPanel(values.type)
                  }
                  type={values.type}
                />
              </div>
            </div>
          </Form>
        )
      }}
    </Formik>
  )
}
