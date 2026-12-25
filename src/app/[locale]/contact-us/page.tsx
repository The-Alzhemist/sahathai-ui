import ContactUs from '@/components/ContactUs/ContactUs'
import { getTranslations } from 'next-intl/server'
import { getContactFormInfo } from '@/libs/strapi/contactFormInfo'

export default async function Contact(props: {
  params: Promise<{ locale: string }>
}) {
  const params = await props.params

  const { locale } = params

  const contactFormInfo = await getContactFormInfo(locale)

  return (
    <ContactUs
      className='pb-[124px]'
      isShowMenuBar={true}
      contactFormInfo={contactFormInfo}
    />
  )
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
    title: t('ContactUs.Title'),
    description: t('ContactUs.Description'),
    openGraph: {
      title: t('ContactUs.Title'),
      description: t('ContactUs.Description'),
      images: [
        {
          url: `${process.env.DOMAIN_NAME}/seo/contact/contact-meta-img-${locale}.png`,
          width: 800,
          height: 600,
          alt: 'sahathai-contact-us-meta-image',
        },
      ],
    },
  }
}
