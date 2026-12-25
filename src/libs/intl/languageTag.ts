// "cn" is a country code: search engines and browsers expect "zh" for Chinese.
// The URLs keep /cn.
export function toLanguageTag(locale: string): string {
  return locale === 'cn' ? 'zh' : locale
}
