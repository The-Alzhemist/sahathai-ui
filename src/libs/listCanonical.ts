// /news and /news?page=1 are the same page; later pages stand on their own
export function getListCanonical(
  locale: string,
  path: string,
  pageParam?: string
): string {
  const page = Number(pageParam)
  const query = Number.isInteger(page) && page > 1 ? `?page=${page}` : ''

  return `/${locale}${path}${query}`
}
