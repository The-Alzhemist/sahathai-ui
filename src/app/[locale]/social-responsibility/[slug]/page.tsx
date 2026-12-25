import { getTranslations } from 'next-intl/server'

import { getArticleBySlug } from '@/libs/strapi/article'
import { getArticleMetadata } from '@/libs/articleMetadata'
import { PressReleasePage } from '@/features/news/pages/PressReleasePage'
import { LocaleEnum } from '@/enums/LocaleEnum'

export default async function Page(props: {
  params: Promise<{ locale: LocaleEnum; slug: string }>
}) {
  const params = await props.params
  const { slug, locale } = params

  const data = await getArticleBySlug(slug, locale)
  const t = await getTranslations('NewsPage')

  return (
    <PressReleasePage
      locale={locale}
      data={data}
      title={t('PageContent.SocialResponsibility')}
      backHref={`/${locale}/social-responsibility`}
    />
  )
}

export async function generateMetadata(props: {
  params: Promise<{ locale: LocaleEnum; slug: string }>
}) {
  const params = await props.params

  const { locale, slug } = params

  return getArticleMetadata({ slug, locale, section: 'SocialResponsibility' })
}
