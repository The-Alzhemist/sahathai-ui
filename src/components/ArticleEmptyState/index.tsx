import { useTranslations } from 'next-intl'

import { EmptyState } from '@/components/EmptyState'
import { NewspaperIcon } from '@/components/icons/NewsIcon'

import type { ArticleEmptyStateProps, ArticleSection } from './interface'

// Keep ?page=1: without it the router reuses the cached empty page when only the
// query changes, and the list never loads.
const FIRST_PAGE_HREF: Record<ArticleSection, string> = {
  blog: '/blog?page=1',
  news: '/news?page=1',
  pressRelease: '/press-releases?page=1',
  // the list sits below the banner on this page
  socialResponsibility: '/social-responsibility?page=1#social-responsibility',
}

export function ArticleEmptyState({
  section,
  totalPages = 0,
  action,
}: ArticleEmptyStateProps) {
  const t = useTranslations('NewsPage.EmptyState')
  const common = useTranslations('common')

  // The section has articles, but the requested ?page= has none
  const isPageOutOfRange = totalPages > 0

  return (
    <EmptyState
      icon={
        <NewspaperIcon className='h-[56px] w-[56px] md:h-[68px] md:w-[68px]' />
      }
      title={isPageOutOfRange ? t('pageTitle') : t(`title.${section}`)}
      description={
        isPageOutOfRange
          ? t('pageDescription', { totalPages })
          : t('description')
      }
      action={
        isPageOutOfRange
          ? { href: FIRST_PAGE_HREF[section], label: t('backToFirstPage') }
          : action ?? { href: '/', label: common('back') }
      }
    />
  )
}
