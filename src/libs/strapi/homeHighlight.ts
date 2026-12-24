import { fetchStrapi, toStrapiLocale } from './fetchStrapi'
import { HomeHighlight } from '@/types/HomeHighlight'
import { REVALIDATE_TIME } from '@/config/environtment'
import { StrapiRevalidateTag } from '@/enums/StrapiCacheEnum'

// Returns null when the CMS has no entry for this locale, so the home
// highlight falls back to the message files instead of showing another language
export async function getHomeHighlight(
  locale: string,
  revalidate = REVALIDATE_TIME
): Promise<HomeHighlight | null> {
  try {
    return await fetchHomeHighlight(locale, revalidate)
  } catch (error) {
    // The built-in texts and images cover every field, so a CMS outage must
    // not break the page
    console.error('getHomeHighlight failed', error)
    return null
  }
}

async function fetchHomeHighlight(
  locale: string,
  revalidate: number
): Promise<HomeHighlight | null> {
  const res = await fetchStrapi(
    l =>
      `${process.env.NEXT_PUBLIC_STRAPI_BASE_URL}/api/home-highlight?status=published&locale=${l}&populate=*`,
    locale,
    {
      next: {
        revalidate,
        tags: [StrapiRevalidateTag.HomeHighlight],
      },
    }
  )

  if (res.status === 404) return null
  if (!res.ok) throw new Error('Failed to fetch home highlight')

  const body = await res.json()
  const data: HomeHighlight | null = body?.data ?? null

  // fetchStrapi falls back to Thai; keep the EN/CN translations in that case
  if (!data || data.locale !== toStrapiLocale(locale)) return null

  return data
}
