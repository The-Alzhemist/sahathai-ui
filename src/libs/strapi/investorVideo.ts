import { fetchStrapi } from './fetchStrapi'
import { InvestorVideo } from '@/types/InvestorVideo'
import { REVALIDATE_TIME } from '@/config/environtment'
import { StrapiRevalidateTag } from '@/enums/StrapiCacheEnum'

// Returns null when the CMS has no entry or cannot be reached. The entry can be
// the Thai one when the locale has none. Use getInvestorVideoItems, which
// handles both cases.
export async function getInvestorVideo(
  locale: string,
  revalidate = REVALIDATE_TIME
): Promise<InvestorVideo | null> {
  try {
    return await fetchInvestorVideo(locale, revalidate)
  } catch (error) {
    console.error('getInvestorVideo failed', error)
    return null
  }
}

async function fetchInvestorVideo(
  locale: string,
  revalidate: number
): Promise<InvestorVideo | null> {
  const res = await fetchStrapi(
    l =>
      `${process.env.NEXT_PUBLIC_STRAPI_BASE_URL}/api/investor-video?status=published&locale=${l}`,
    locale,
    { next: { revalidate, tags: [StrapiRevalidateTag.InvestorVideo] } }
  )

  if (res.status === 404) return null
  if (!res.ok) throw new Error('Failed to fetch investor video')

  const body = await res.json()
  return body?.data ?? null
}
