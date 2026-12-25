import { CodeOfConductPage } from '@/features/investorRelations/pages/CodeConductPage/CodeConductPage'
import { getPolicies } from '@/libs/strapi/policy'
import { getContactFormInfo } from '@/libs/strapi/contactFormInfo'
import { getTranslations } from 'next-intl/server'

export default async function CodeOfConduct(props: {
  params: Promise<{ locale: string }>
}) {
  const params = await props.params
  const { locale } = params

  const [response, contactFormInfo] = await Promise.all([
    getPolicies(locale),
    getContactFormInfo(locale),
  ])

  return (
    <CodeOfConductPage
      policyData={response.data}
      contactFormInfo={contactFormInfo}
    />
  )
}

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>
}) {
  const params = await props.params

  const { locale } = params

  const t = await getTranslations('MetaData')

  return {
    title: t('codeOfConduct.Title'),
    description: t('codeOfConduct.Description'),
    openGraph: {
      title: t('codeOfConduct.Title'),
      description: t('codeOfConduct.Description'),
      images: [
        {
          url: `${process.env.DOMAIN_NAME}/seo/investor/investor-meta-img-${locale}.png`,
          width: 800,
          height: 600,
          alt: 'sahathai-investor-meta-image',
        },
      ],
    },
  }
}
