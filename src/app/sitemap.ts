import { MetadataRoute } from 'next'
import { unstable_noStore as noStore } from 'next/cache'

import { SITE_URL } from '@/config/siteUrl'
import { ArticleEnum } from '@/enums/ArticleEnum'
import { locales } from '@/libs/intl/config'
import { toLanguageTag } from '@/libs/intl/languageTag'
import { getServiceList } from '@/libs/serviceList'
import { getArticles } from '@/libs/strapi/article'
import { toStrapiLocale } from '@/libs/strapi/fetchStrapi'
import { ArticleCardDataType } from '@/types/ArticleCardDataType'

const PAGES = [
  '',
  '/about-us',
  '/services',
  '/infrastructure-containers',
  '/press-releases',
  '/news',
  '/blog',
  '/social-responsibility',
  '/e-service',
  '/join-us',
  '/contact-us',
  '/company-secretary-contact',
  '/code-of-conduct',
  '/privacy-policy',
  '/investor-information',
  '/investor-information/share-holder',
  '/investor-information/share-holder-meeting',
  '/investor-information/dividend',
  '/investor-information/financial-information',
  '/investor-information/annual-report',
  '/investor-information/performance-report',
  '/investor-information/document-announcement',
  '/investor-information/set-exchange-announcement',
  '/investor-information/good-corporate',
  '/investor-information/activity',
]

const ARTICLE_PATH: Record<ArticleEnum, string> = {
  [ArticleEnum.PressRelease]: '/press-releases',
  [ArticleEnum.CompanyNews]: '/news',
  [ArticleEnum.Article]: '/blog',
  [ArticleEnum.SocialResponsibility]: '/social-responsibility',
}

const PER_PAGE = 100

// The same page in each language that has it: locale -> path without locale
type PathByLocale = Record<string, string>

function toEntries(
  paths: PathByLocale,
  lastModified?: string
): MetadataRoute.Sitemap {
  const urls = Object.entries(paths).map(
    ([locale, path]) => [locale, `${SITE_URL}/${locale}${path}`] as const
  )
  const languages = Object.fromEntries(
    urls.map(([locale, url]) => [toLanguageTag(locale), url])
  )

  return urls.map(([, url]) => ({
    url,
    lastModified,
    alternates: { languages },
  }))
}

const inAllLocales = (path: string): PathByLocale =>
  Object.fromEntries(locales.map(locale => [locale, path]))

async function getServiceEntries(): Promise<MetadataRoute.Sitemap> {
  const pathsBySlug = new Map<string, PathByLocale>()

  for (const locale of locales) {
    for (const { slug } of await getServiceList(locale)) {
      pathsBySlug.set(slug, {
        ...pathsBySlug.get(slug),
        [locale]: `/services/${slug}`,
      })
    }
  }

  return Array.from(pathsBySlug.values()).flatMap(paths => toEntries(paths))
}

async function getAllArticles(type: ArticleEnum, locale: string) {
  const articles: ArticleCardDataType[] = []
  let page = 1
  let pageCount = 1

  do {
    const { data, meta } = await getArticles({
      type,
      locale,
      page,
      perPage: PER_PAGE,
    })
    articles.push(...data)
    pageCount = meta.pagination.pageCount
    page++
  } while (page <= pageCount)

  // Without a translation the CMS client answers with the Thai articles
  return articles.filter(article => article.locale === toStrapiLocale(locale))
}

async function getArticleEntries(
  type: ArticleEnum
): Promise<MetadataRoute.Sitemap> {
  const byDocument = new Map<
    string,
    { paths: PathByLocale; updatedAt: string }
  >()

  for (const locale of locales) {
    for (const article of await getAllArticles(type, locale)) {
      const known = byDocument.get(article.documentId)

      byDocument.set(article.documentId, {
        paths: {
          ...known?.paths,
          [locale]: `${ARTICLE_PATH[type]}/${article.slug}`,
        },
        updatedAt:
          known && known.updatedAt > article.updatedAt
            ? known.updatedAt
            : article.updatedAt,
      })
    }
  }

  return Array.from(byDocument.values()).flatMap(({ paths, updatedAt }) =>
    toEntries(paths, updatedAt)
  )
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // The build does not know the real DOMAIN_NAME, so read it on each request.
  // The CMS answers still come from the fetch cache.
  noStore()

  const cmsEntries = await Promise.all(
    [
      getServiceEntries(),
      ...Object.values(ArticleEnum).map(getArticleEntries),
    ].map(entries =>
      entries.catch((error): MetadataRoute.Sitemap => {
        // The rest is still worth listing
        console.error('sitemap: reading the CMS failed', error)
        return []
      })
    )
  )

  return [
    ...PAGES.flatMap(path => toEntries(inAllLocales(path))),
    ...cmsEntries.flat(),
  ]
}
