import { SITE_URL } from '@/config/siteUrl'
import { getStrapiImageUrl } from '@/libs/util'
import { NewsDataType } from '@/types/NewsDataType'

export const organizationJsonLd = {
  '@type': 'Organization',
  name: 'Sahathai Terminal',
  alternateName: 'สหไทย เทอร์มินอล',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  sameAs: [
    'https://www.facebook.com/sahathaiterminal/',
    'https://www.instagram.com/sahathaiterminal/',
    'https://www.youtube.com/channel/UCp2XYZiyDSN6Xt5DSQv_foA',
  ],
}

export function getArticleJsonLd(article: NewsDataType) {
  return {
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.shortDescription,
    image: article.cover ? [getStrapiImageUrl(article.cover.url)] : undefined,
    datePublished: article.publishDate ?? undefined,
    dateModified: article.updatedAt,
    author: organizationJsonLd,
    publisher: organizationJsonLd,
  }
}
