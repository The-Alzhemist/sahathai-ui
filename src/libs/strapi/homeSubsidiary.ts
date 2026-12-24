import { fetchStrapi, toStrapiLocale } from './fetchStrapi'
import { HomeSubsidiary } from '@/types/HomeSubsidiary'
import { REVALIDATE_TIME } from '@/config/environtment'
import { StrapiRevalidateTag } from '@/enums/StrapiCacheEnum'

// Returns null when the CMS has no entry for this locale, so the home
// subsidiaries fall back to the message files instead of showing another language
export async function getHomeSubsidiary(
  locale: string,
  revalidate = REVALIDATE_TIME
): Promise<HomeSubsidiary | null> {
  try {
    return await fetchHomeSubsidiary(locale, revalidate)
  } catch (error) {
    // The built-in texts and images cover every field, so a CMS outage must
    // not break the page
    console.error('getHomeSubsidiary failed', error)
    return null
  }
}

async function fetchHomeSubsidiary(
  locale: string,
  revalidate: number
): Promise<HomeSubsidiary | null> {
  const res = await fetchStrapi(
    l =>
      `${process.env.NEXT_PUBLIC_STRAPI_BASE_URL}/api/home-subsidiary?status=published&locale=${l}&populate=*`,
    locale,
    {
      next: {
        revalidate,
        tags: [StrapiRevalidateTag.HomeSubsidiary],
      },
    }
  )

  if (res.status === 404) return null
  if (!res.ok) throw new Error('Failed to fetch home subsidiaries')

  const body = await res.json()
  const data: HomeSubsidiary | null = body?.data ?? null

  // fetchStrapi falls back to Thai; keep the EN/CN translations in that case
  if (!data || data.locale !== toStrapiLocale(locale)) return null

  return data
}
