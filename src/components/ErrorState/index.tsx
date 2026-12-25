'use client'

import { useLocale, useTranslations } from 'next-intl'
import { FaExclamation } from 'react-icons/fa'

import { EmptyState } from '@/components/EmptyState'
import { ShippingIcon } from '@/components/icons/ShippingIcon'

export function ErrorState() {
  const common = useTranslations('common')
  const locale = useLocale()

  return (
    <section className='flex min-h-[calc(100vh-240px)] items-center justify-center bg-white p-6'>
      <EmptyState
        icon={
          <ShippingIcon className='h-[56px] w-[56px] md:h-[68px] md:w-[68px]' />
        }
        badge={<FaExclamation size={15} />}
        title={common('error.title')}
        titleAs='h1'
        description={common('error.description')}
        // A full load: reset() alone does not fetch the server data again
        action={{
          label: common('error.retry'),
          onClick: () => window.location.reload(),
        }}
      >
        <a
          href={`/${locale}`}
          className='button-small mt-2 inline-flex min-h-[44px] items-center px-4 text-navy underline-offset-4 hover:underline'
        >
          {common('back')}
        </a>
      </EmptyState>
    </section>
  )
}
