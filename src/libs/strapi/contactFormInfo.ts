import { fetchStrapi, toStrapiLocale } from './fetchStrapi'
import { ContactFormInfo } from '@/types/ContactFormInfo'
import { REVALIDATE_TIME } from '@/config/environtment'
import { StrapiRevalidateTag } from '@/enums/StrapiCacheEnum'

// Returns null when the CMS has no entry for this locale, so the contact form
// falls back to the message files instead of showing another language
export async function getContactFormInfo(
  locale: string,
  revalidate = REVALIDATE_TIME
): Promise<ContactFormInfo | null> {
  try {
    return await fetchContactFormInfo(locale, revalidate)
  } catch (error) {
    // The message files cover every panel, so a CMS outage must not break the page
    console.error('getContactFormInfo failed', error)
    return null
  }
}

async function fetchContactFormInfo(
  locale: string,
  revalidate: number
): Promise<ContactFormInfo | null> {
  const res = await fetchStrapi(
    l =>
      `${process.env.NEXT_PUBLIC_STRAPI_BASE_URL}/api/contact-form-info?status=published&locale=${l}&populate=*`,
    locale,
    {
      next: {
        revalidate,
        tags: [StrapiRevalidateTag.ContactFormInfo],
      },
    }
  )

  if (res.status === 404) return null
  if (!res.ok) throw new Error('Failed to fetch contact form info')

  const body = await res.json()
  const data: ContactFormInfo | null = body?.data ?? null

  // fetchStrapi falls back to Thai; keep the EN/CN translations in that case
  if (!data || data.locale !== toStrapiLocale(locale)) return null

  return data
}
