import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { GoogleTagManager } from '@next/third-parties/google'

import 'swiper/css'
import 'swiper/css/pagination'
import './globals.css'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import CookieConsentFloatingBar from '@/components/CookieConsentFloatingBar/CookieConsentFloatingBar'
import { ScrollVisibleProvider } from '@/context/ScrollVisibleContext'
import { NavigationTickProvider } from '@/context/NavigationTickContext'
import { ServiceMenuProvider } from '@/context/ServiceMenuContext'
import { SITE_URL } from '@/config/siteUrl'
import { toLanguageTag } from '@/libs/intl/languageTag'
import { getServiceList } from '@/libs/serviceList'

import { BannerPopup } from '@/components/BannerPopup/BannerPopup'
import ScrollToTopButton from '@/components/ScrollToTop/ScrollToTop'

export const revalidate = 604800 //7 days

// Site-wide default for any page that doesn't set its own metadata.
export async function generateMetadata(props: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const params = await props.params

  const { locale } = params

  const t = await getTranslations({ locale, namespace: 'MetaData' })

  return {
    title: t('Home.Title'),
    description: t('Home.Description'),
    metadataBase: new URL(SITE_URL),
    // Relative to the page being shown, without its query string
    alternates: { canonical: './' },
  }
}

export default async function LocaleLayout(
  props: Readonly<{
    children: React.ReactNode
    params: Promise<{ locale: string }>
  }>
) {
  const params = await props.params

  const { locale } = params

  const { children } = props

  setRequestLocale(locale)
  const services = await getServiceList(locale)
  const serviceMenu = services.map(({ slug, name }) => ({ slug, name }))

  return (
    <html lang={toLanguageTag(locale)}>
      <head>
        <link rel='icon' href='/favicon.ico' sizes='any' />
        <meta
          name='viewport'
          content='width=device-width, initial-scale=1.0, user-scalable=no'
        />
      </head>
      <body>
        <NextIntlClientProvider>
          <ServiceMenuProvider services={serviceMenu}>
            <ScrollVisibleProvider>
              <NavigationTickProvider>
                <Header />

                {children}
                <Footer />
                <BannerPopup locale={locale} />
                <ToastContainer />
                <GoogleTagManager gtmId={process.env.GTM_STAGING!} />
                <CookieConsentFloatingBar />
                <ScrollToTopButton />
              </NavigationTickProvider>
            </ScrollVisibleProvider>
          </ServiceMenuProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
