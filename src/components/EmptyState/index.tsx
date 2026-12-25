import { FaSearch } from 'react-icons/fa'

import { ArrowRightIcon } from '@/components/icons/ArrowRightIcon'
import { Link } from '@/libs/intl/navigation'

import type { EmptyStateProps } from './interface'

const ACTION_CLASS_NAME =
  'button-small mt-6 inline-flex min-h-[44px] items-center gap-[10px] rounded-full bg-navy px-6 py-2 text-white transition-all hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2'

export function EmptyState({
  icon,
  badge = <FaSearch size={15} />,
  title,
  titleAs: Title = 'h3',
  description,
  action,
  children,
}: EmptyStateProps) {
  return (
    <div className='flex w-full max-w-[520px] flex-col items-center px-4 py-10 text-center'>
      <div
        aria-hidden
        className='relative mb-6 flex h-[120px] w-[120px] items-center justify-center rounded-full bg-blue-600 md:h-[144px] md:w-[144px]'
      >
        {icon}
        <span className='absolute bottom-0 right-0 flex h-[44px] w-[44px] items-center justify-center rounded-full border-4 border-white bg-mainGradient text-white'>
          {badge}
        </span>
      </div>

      <Title className='headline-4 text-balance text-blue-400'>{title}</Title>

      <p className='body-2 mt-2 text-balance text-black-6'>{description}</p>

      {'href' in action ? (
        <Link href={action.href} className={ACTION_CLASS_NAME}>
          {action.label}
          <ArrowRightIcon width='12' height='12' />
        </Link>
      ) : (
        <button
          type='button'
          onClick={action.onClick}
          className={ACTION_CLASS_NAME}
        >
          {action.label}
        </button>
      )}

      {children}
    </div>
  )
}
