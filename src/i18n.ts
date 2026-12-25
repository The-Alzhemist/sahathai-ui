import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { getRequestConfig } from 'next-intl/server'

import { locales } from '@/libs/intl/config'

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = await requestLocale
  if (!hasLocale(locales, locale)) notFound()

  // Define the list of pages
  const pages = [
    'common',
    'HomePage',
    'Header',
    'JoinUsPage',
    'InvestorInformationPage',
    'SustainabilityManagementPage',
    'NewsPage',
    'ContactUs',
    'CompanySecretaryContact',
    'AboutUsPage',
    'ServicesPage',
    'CodeConductPage',
    'InfrastructureContainersPage',
    'Menu',
    'CookieConsentFloatingBar',
    'PrivacyPolicyPage',
    'Seo',
    'EServicePage',
    'Footer',
    'SocialResponsibility',
  ]

  const messages = {}

  for (const page of pages) {
    const pageMessages = (await import(`../messages/${page}/${locale}.json`))
      .default
    Object.assign(messages, pageMessages)
  }

  return { locale, messages, timeZone: 'Asia/Bangkok' }
})
