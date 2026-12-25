import { defineRouting } from 'next-intl/routing'

export const locales = ['th', 'en', 'cn'] as const

export const routing = defineRouting({
  locales,
  defaultLocale: 'th',
  // next-intl 4 forgets the chosen language when the browser closes. Keep it
  // for a year, as before.
  localeCookie: { maxAge: 60 * 60 * 24 * 365 },
})
