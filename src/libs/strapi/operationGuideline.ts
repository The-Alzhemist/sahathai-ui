import { fetchStrapi, toStrapiLocale } from './fetchStrapi'
import {
  GuidelineHeading,
  OperationGuideline,
} from '@/types/OperationGuideline'
import { REVALIDATE_TIME } from '@/config/environtment'
import { StrapiRevalidateTag } from '@/enums/StrapiCacheEnum'

// Both return null when the CMS has nothing for this locale or cannot be
// reached. Use getGuidelineSection, which adds the built-in content for that
// case.
export async function getGuidelineHeading(
  locale: string,
  revalidate = REVALIDATE_TIME
): Promise<GuidelineHeading | null> {
  try {
    const data = await fetchData<GuidelineHeading>(
      l => `guideline-heading?status=published&locale=${l}`,
      locale,
      { revalidate, tags: [StrapiRevalidateTag.GuidelineHeading] }
    )

    // fetchStrapi falls back to Thai; keep the EN/CN translations in that case
    return data?.locale === toStrapiLocale(locale) ? data : null
  } catch (error) {
    console.error('getGuidelineHeading failed', error)
    return null
  }
}

export async function getOperationGuidelines(
  locale: string,
  revalidate = REVALIDATE_TIME
): Promise<OperationGuideline[] | null> {
  try {
    const data = await fetchData<OperationGuideline[]>(
      l =>
        `operation-guidelines?status=published&locale=${l}&sort=order:asc&pagination[pageSize]=100&populate[image]=true&populate[labels]=true&populate[box]=true`,
      locale,
      { revalidate, tags: [StrapiRevalidateTag.OperationGuideline] }
    )

    return data?.[0]?.locale === toStrapiLocale(locale) ? data : null
  } catch (error) {
    console.error('getOperationGuidelines failed', error)
    return null
  }
}

async function fetchData<T>(
  buildPath: (strapiLocale: string) => string,
  locale: string,
  next: NextFetchRequestConfig
): Promise<T | null> {
  const res = await fetchStrapi(
    l => `${process.env.NEXT_PUBLIC_STRAPI_BASE_URL}/api/${buildPath(l)}`,
    locale,
    { next }
  )

  if (res.status === 404) return null
  if (!res.ok) throw new Error('Failed to fetch operation guidelines')

  const body = await res.json()
  return body?.data ?? null
}
