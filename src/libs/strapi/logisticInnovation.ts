import { fetchStrapi, toStrapiLocale } from './fetchStrapi'
import { LogisticInnovation } from '@/types/LogisticInnovation'
import { REVALIDATE_TIME } from '@/config/environtment'
import { StrapiRevalidateTag } from '@/enums/StrapiCacheEnum'

const POPULATE = [
  'populate[groups][populate][icon]=true',
  'populate[groups][populate][processItems][populate]=icon',
  'populate[groups][populate][serviceItems][populate]=icon',
  'populate[groups][populate][safetyItems][populate]=icon',
].join('&')

// Returns null when the CMS has no entry for this locale or cannot be reached.
// Use getInnovationSection, which adds the built-in content for that case.
export async function getLogisticInnovation(
  locale: string,
  revalidate = REVALIDATE_TIME
): Promise<LogisticInnovation | null> {
  try {
    return await fetchLogisticInnovation(locale, revalidate)
  } catch (error) {
    console.error('getLogisticInnovation failed', error)
    return null
  }
}

async function fetchLogisticInnovation(
  locale: string,
  revalidate: number
): Promise<LogisticInnovation | null> {
  const res = await fetchStrapi(
    l =>
      `${process.env.NEXT_PUBLIC_STRAPI_BASE_URL}/api/logistic-innovation?status=published&locale=${l}&${POPULATE}`,
    locale,
    {
      next: {
        revalidate,
        tags: [StrapiRevalidateTag.LogisticInnovation],
      },
    }
  )

  if (res.status === 404) return null
  if (!res.ok) throw new Error('Failed to fetch logistic innovation')

  const body = await res.json()
  const data: LogisticInnovation | null = body?.data ?? null

  // fetchStrapi falls back to Thai; keep the EN/CN translations in that case
  if (!data || data.locale !== toStrapiLocale(locale)) return null

  return data
}
