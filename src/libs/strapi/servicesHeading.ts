import { fetchStrapi, toStrapiLocale } from './fetchStrapi'
import { ServicesHeading } from '@/types/ServicesHeading'
import { REVALIDATE_TIME } from '@/config/environtment'
import { StrapiRevalidateTag } from '@/enums/StrapiCacheEnum'

// Returns null when the CMS has no entry for this locale, so the headings on
// /services fall back to the message files instead of showing another language
export async function getServicesHeading(
  locale: string,
  revalidate = REVALIDATE_TIME
): Promise<ServicesHeading | null> {
  try {
    return await fetchServicesHeading(locale, revalidate)
  } catch (error) {
    // The message files cover every heading, so a CMS outage must not break
    // the page
    console.error('getServicesHeading failed', error)
    return null
  }
}

async function fetchServicesHeading(
  locale: string,
  revalidate: number
): Promise<ServicesHeading | null> {
  const res = await fetchStrapi(
    l =>
      `${process.env.NEXT_PUBLIC_STRAPI_BASE_URL}/api/services-heading?status=published&locale=${l}`,
    locale,
    {
      next: {
        revalidate,
        tags: [StrapiRevalidateTag.ServicesHeading],
      },
    }
  )

  if (res.status === 404) return null
  if (!res.ok) throw new Error('Failed to fetch services heading')

  const body = await res.json()
  const data: ServicesHeading | null = body?.data ?? null

  // fetchStrapi falls back to Thai; keep the EN/CN translations in that case
  if (!data || data.locale !== toStrapiLocale(locale)) return null

  return data
}
