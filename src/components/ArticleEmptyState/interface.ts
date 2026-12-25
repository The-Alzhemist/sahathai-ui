export type ArticleSection =
  | 'blog'
  | 'news'
  | 'pressRelease'
  | 'socialResponsibility'

export interface ArticleEmptyStateProps {
  section: ArticleSection
  // Page count of the whole list; above 0 means only this page is empty
  totalPages?: number
  // Replaces the default "back to homepage" link when the section is empty
  action?: { href: string; label: string }
}
