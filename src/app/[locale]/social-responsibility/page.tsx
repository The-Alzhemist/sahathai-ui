import { getTranslations } from 'next-intl/server'

import React from 'react'
import { ArticleEnum } from '@/enums/ArticleEnum'
import { getListCanonical } from '@/libs/listCanonical'
import { getArticles } from '@/libs/strapi/article'
import { getSustainability } from '@/libs/strapi/sustainability'
import SocialResponsibilityComponent from '@/components/SocialResponsibilityComponent/SocialResponsibilityComponent'

export default async function socialResponsibility(props: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ page?: string; search?: string }>
}) {
  const searchParams = await props.searchParams
  const params = await props.params
  const locale = params.locale

  const pageParam = Number(searchParams.page)
  const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1

  const search = searchParams.search?.trim() || undefined

  const [data, sustainabilityResponse] = await Promise.all([
    getArticles({
      locale,
      type: ArticleEnum.SocialResponsibility,
      page,
      perPage: 9,
    }),
    getSustainability(locale),
  ])

  const t = await getTranslations('Menu')

  return (
    <main>
      <h1 className='sr-only'>{t('socialResponsibility.title')}</h1>
      <SocialResponsibilityComponent
        page={page}
        totalPages={data.meta.pagination.pageCount}
        search={search}
        data={data.data}
        sustainability={sustainabilityResponse.data}
      />
    </main>
  )
}

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ page?: string }>
}) {
  const searchParams = await props.searchParams
  const params = await props.params

  const { locale } = params

  const t = await getTranslations('MetaData')

  return {
    title: t('SocialResponsibility.Title'),
    description: t('SocialResponsibility.Description'),
    alternates: {
      canonical: getListCanonical(
        locale,
        '/social-responsibility',
        searchParams.page
      ),
    },
    openGraph: {
      title: t('SocialResponsibility.Title'),
      description: t('SocialResponsibility.Description'),
      images: [
        {
          url: `${process.env.DOMAIN_NAME}/seo/news/meta-image-sahathai.webp`,
          width: 800,
          height: 600,
          alt: 'sahathai-news-meta-image',
        },
      ],
    },
  }
}
