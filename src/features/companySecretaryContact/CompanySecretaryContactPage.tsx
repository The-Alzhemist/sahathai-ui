'use client'
import { useTranslations } from 'next-intl'

import { Menu } from '@/components/Menu'
import { Animation } from '@/components/Animation'
import { ContactUsForm } from '@/components/ContactUs/ContactUsForm'
import { useNavigationTick } from '@/context/NavigationTickContext'
import { ContactFormInfo } from '@/types/ContactFormInfo'

interface CompanySecretaryContactPageProps {
  contactFormInfo: ContactFormInfo | null
}

export function CompanySecretaryContactPage({
  contactFormInfo,
}: CompanySecretaryContactPageProps) {
  const t = useTranslations('CompanySecretaryContact')
  const { tick } = useNavigationTick()

  return (
    <Animation key={tick}>
      <Menu />
      <section className='container-mini pt-[96px] pb-[124px] space-y-[52px]'>
        <h1
          className='w-full text-center text-[32px] leading-[48.38px] font-[500] text-navy'
          id='company-secretary-contact'
        >
          {t('title')}
        </h1>
        <ContactUsForm
          variant='companySecretary'
          contactFormInfo={contactFormInfo}
        />
      </section>
    </Animation>
  )
}
