import { fetchStrapi } from './fetchStrapi'
import { ArticleEnum } from '@/enums/ArticleEnum'
import { StrapiRevalidateTag } from '@/enums/StrapiCacheEnum'
import { ArticleCardDataType } from '@/types/ArticleCardDataType'
import { NewsDataType } from '@/types/NewsDataType'
import { ResponseData } from '@/types/ResponseData'
import { REVALIDATE_TIME } from '@/config/environtment'

export const ARTICLE_REVALIDATE_TAG: Record<ArticleEnum, StrapiRevalidateTag> =
  {
    [ArticleEnum.PressRelease]: StrapiRevalidateTag.PressRelease,
    [ArticleEnum.CompanyNews]: StrapiRevalidateTag.CompanyNews,
    [ArticleEnum.Article]: StrapiRevalidateTag.Article,
    [ArticleEnum.SocialResponsibility]: StrapiRevalidateTag.SocialResponsibility,
  }

export async function getArticles({
  type,
  locale,
  page = 1,
  perPage = 25,
  revalidate = REVALIDATE_TIME,
}: {
  type: ArticleEnum
  locale: string
  page?: number
  perPage?: number
  revalidate?: number
}): Promise<ResponseData<ArticleCardDataType[]>> {
  const tag = ARTICLE_REVALIDATE_TAG[type]

  // Newest first; createdAt keeps the order stable when publishDate is equal
  const res = await fetchStrapi(
    l => `${process.env.NEXT_PUBLIC_STRAPI_BASE_URL}/api/articles?status=published&sort[0]=publishDate:desc&sort[1]=createdAt:desc&filters[type][$eq]=${type}&populate=cover&locale=${l}&pagination[page]=${page}&pagination[pageSize]=${perPage}`,
    locale,
    {
      next: {
        revalidate: revalidate,
        tags: [tag],
      },
    }
  )

  if (!res.ok) throw new Error(`Failed to fetch article type ${type}`)

  const data = await res.json()

  return data
}

export async function getArticleBySlug(
  slug: string,
  locale: string,
  revalidate = REVALIDATE_TIME
): Promise<NewsDataType> {
  const res = await fetchStrapi(
    l => `${process.env.NEXT_PUBLIC_STRAPI_BASE_URL}/api/articles?status=published&populate[cover]=true&populate[description][on][shared.gallery][populate]=files&populate[description][on][shared.media][populate]=file&populate[description][on][shared.rich-text]=true&populate[seo][populate]=shareImage&filters[slug][$eq]=${slug}&locale=${l}`,
    locale,
    {
      next: {
        revalidate,
        tags: [`article:${slug}`],
      },
    }
  )

  if (!res.ok) throw new Error(`Failed to fetch article ${slug}`)

  const data = await res.json()

  return data.data[0]
}
