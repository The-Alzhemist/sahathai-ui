import { fetchStrapi, toStrapiLocale } from './fetchStrapi'
import { HomeIntro } from '@/types/HomeIntro'
import { REVALIDATE_TIME } from '@/config/environtment'
import { StrapiRevalidateTag } from '@/enums/StrapiCacheEnum'

// Returns null when the CMS has no entry for this locale, so the home intro
// falls back to the message files instead of showing another language
export async function getHomeIntro(
  locale: string,
  revalidate = REVALIDATE_TIME
): Promise<HomeIntro | null> {
  try {
    return await fetchHomeIntro(locale, revalidate)
  } catch (error) {
    // The built-in texts and images cover every field, so a CMS outage must
    // not break the page
    console.error('getHomeIntro failed', error)
    return null
  }
}

async function fetchHomeIntro(
  locale: string,
  revalidate: number
): Promise<HomeIntro | null> {
  const res = await fetchStrapi(
    l =>
      `${process.env.NEXT_PUBLIC_STRAPI_BASE_URL}/api/home-intro?status=published&locale=${l}&populate=*`,
    locale,
    {
      next: {
        revalidate,
        tags: [StrapiRevalidateTag.HomeIntro],
      },
    }
  )

  if (res.status === 404) return null
  if (!res.ok) throw new Error('Failed to fetch home intro')

  const body = await res.json()
  const data: HomeIntro | null = body?.data ?? null

  // fetchStrapi falls back to Thai; keep the EN/CN translations in that case
  if (!data || data.locale !== toStrapiLocale(locale)) return null

  return data
}
