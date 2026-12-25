import { MetadataRoute } from 'next'
import { unstable_noStore as noStore } from 'next/cache'

import { SITE_URL } from '@/config/siteUrl'

export default function robots(): MetadataRoute.Robots {
  // The build does not know the real DOMAIN_NAME, so read it on each request.
  // Next 14 ignores `export const dynamic` in this file.
  noStore()

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: [`${SITE_URL}/sitemap.xml`],
  }
}
