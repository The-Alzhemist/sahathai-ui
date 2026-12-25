import type { NextRequest } from 'next/server'
import createMiddleware from 'next-intl/middleware'

import { routing } from '@/libs/intl/config'
import { toLanguageTag } from '@/libs/intl/languageTag'

const handleI18n = createMiddleware(routing)

export default function proxy(request: NextRequest) {
  const response = handleI18n(request)

  // next-intl announces the translations with our URL locales, so correct "cn"
  const link = response.headers.get('link')
  if (link) {
    response.headers.set(
      'link',
      link.replace(
        /hreflang="(\w+)"/g,
        (_, locale) => `hreflang="${toLanguageTag(locale)}"`
      )
    )
  }

  return response
}

export const config = {
  // Everything except the API, Next.js internals and files, so that a path
  // without a locale gets one instead of the unstyled default 404.
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
