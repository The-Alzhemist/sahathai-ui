import { fetchStrapi, toStrapiLocale } from './fetchStrapi'
import { ServiceItem } from '@/types/ServiceItem'
import { REVALIDATE_TIME } from '@/config/environtment'
import { StrapiRevalidateTag } from '@/enums/StrapiCacheEnum'

// The menu needs this list on every page, so a CMS that hangs must not keep
// the whole site waiting
const TIMEOUT_MS = 3000

// populate=* stops at one level, which leaves out the images of the sections
const POPULATE =
  'populate[logos]=true&populate[cardImage]=true&populate[sections][populate]=image'

// Returns null when the CMS has no services for this locale or cannot be
// reached. Use getServiceList, which adds the built-in services for that case.
export async function getServiceItems(
  locale: string,
  revalidate = REVALIDATE_TIME
): Promise<ServiceItem[] | null> {
  try {
    return await fetchServiceItems(locale, revalidate)
  } catch (error) {
    console.error('getServiceItems failed', error)
    return null
  }
}

async function fetchServiceItems(
  locale: string,
  revalidate: number
): Promise<ServiceItem[] | null> {
  const res = await fetchStrapi(
    l =>
      `${process.env.NEXT_PUBLIC_STRAPI_BASE_URL}/api/service-items?status=published&locale=${l}&sort=order:asc&pagination[pageSize]=100&${POPULATE}`,
    locale,
    {
      signal: AbortSignal.timeout(TIMEOUT_MS),
      next: {
        revalidate,
        tags: [StrapiRevalidateTag.ServiceItem],
      },
    }
  )

  if (res.status === 404) return null
  if (!res.ok) throw new Error('Failed to fetch service items')

  const body = await res.json()
  const data: ServiceItem[] | null = body?.data ?? null

  // fetchStrapi falls back to Thai; keep the EN/CN translations in that case
  if (!data?.length || data[0].locale !== toStrapiLocale(locale)) return null

  return data
}
