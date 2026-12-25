import { useTranslations } from 'next-intl'
import { FaSearch } from 'react-icons/fa'

import { ArrowRightIcon } from '@/components/icons/ArrowRightIcon'
import { NewspaperIcon } from '@/components/icons/NewsIcon'
import { Link } from '@/libs/intl/navigation'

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

  const { href, label } = isPageOutOfRange
    ? { href: FIRST_PAGE_HREF[section], label: t('backToFirstPage') }
    : action ?? { href: '/', label: common('back') }

  return (
    <div className='flex w-full max-w-[520px] flex-col items-center px-4 py-10 text-center'>
      <div
        aria-hidden
        className='relative mb-6 flex h-[120px] w-[120px] items-center justify-center rounded-full bg-blue-600 md:h-[144px] md:w-[144px]'
      >
        <NewspaperIcon className='h-[56px] w-[56px] md:h-[68px] md:w-[68px]' />
        <span className='absolute bottom-0 right-0 flex h-[44px] w-[44px] items-center justify-center rounded-full border-4 border-white bg-mainGradient text-white'>
          <FaSearch size={15} />
        </span>
      </div>

      <h3 className='headline-4 text-balance text-blue-400'>
        {isPageOutOfRange ? t('pageTitle') : t(`title.${section}`)}
      </h3>

      <p className='body-2 mt-2 text-balance text-black-6'>
        {isPageOutOfRange
          ? t('pageDescription', { totalPages })
          : t('description')}
      </p>

      <Link
        href={href}
        className='button-small mt-6 inline-flex min-h-[44px] items-center gap-[10px] rounded-full bg-navy px-6 py-2 text-white transition-all hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2'
      >
        {label}
        <ArrowRightIcon width='12' height='12' />
      </Link>
    </div>
  )
}
