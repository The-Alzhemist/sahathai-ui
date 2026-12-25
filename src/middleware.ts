import createMiddleware from 'next-intl/middleware'

const locales = ['th', 'en', 'cn']

export default createMiddleware({
  locales,
  defaultLocale: 'th',
  localeDetection: true,
})

export const config = {
  // Everything except the API, Next.js internals and files, so that a path
  // without a locale gets one instead of the unstyled default 404.
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
