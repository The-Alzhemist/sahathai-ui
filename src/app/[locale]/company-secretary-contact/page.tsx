import { getTranslations } from 'next-intl/server'
import { getContactFormInfo } from '@/libs/strapi/contactFormInfo'

import { CompanySecretaryContactPage } from '@/features/companySecretaryContact/CompanySecretaryContactPage'

export default async function CompanySecretaryContact(props: {
  params: Promise<{ locale: string }>
}) {
  const params = await props.params

  const { locale } = params

  const contactFormInfo = await getContactFormInfo(locale)

  return <CompanySecretaryContactPage contactFormInfo={contactFormInfo} />
}

export async function generateMetadata(props: {
  params: Promise<{
    locale: string
  }>
}) {
  const params = await props.params

  const { locale } = params

  const t = await getTranslations('MetaData')

  return {
    title: t('CompanySecretaryContact.Title'),
    description: t('CompanySecretaryContact.Description'),
    openGraph: {
      title: t('CompanySecretaryContact.Title'),
      description: t('CompanySecretaryContact.Description'),
      images: [
        {
          url: `${process.env.DOMAIN_NAME}/seo/contact/contact-meta-img-${locale}.png`,
          width: 800,
          height: 600,
          alt: 'sahathai-company-secretary-contact-meta-image',
        },
      ],
    },
  }
}
