import { getTranslations } from 'next-intl/server'

import { EmptyState } from '@/components/EmptyState'
import { Menu } from '@/components/Menu'
import { ShippingIcon } from '@/components/icons/ShippingIcon'

export async function generateMetadata() {
  const t = await getTranslations('MetaData')

  return { title: t('NotFound.Title') }
}

export default async function NotFound() {
  const common = await getTranslations('common')

  return (
    <main>
      <Menu />

      <section className='flex min-h-[calc(100vh-240px)] items-center justify-center bg-white p-6'>
        <EmptyState
          icon={
            <ShippingIcon className='h-[56px] w-[56px] md:h-[68px] md:w-[68px]' />
          }
          title={common('notFound.title')}
          titleAs='h1'
          description={common('notFound.description')}
          action={{ href: '/', label: common('back') }}
        />
      </section>
    </main>
  )
}
