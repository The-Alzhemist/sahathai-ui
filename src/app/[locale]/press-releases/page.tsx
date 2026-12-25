import { getTranslations } from 'next-intl/server'

import React from 'react'
import { ArticleEnum } from '@/enums/ArticleEnum'
import { getListCanonical } from '@/libs/listCanonical'
import { getArticles } from '@/libs/strapi/article'
import PressReleaseListComponent from '@/components/PressReleaseListComponent/PressReleaseListComponent'

export default async function pressRelease(props: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ page?: string; search?: string }>
}) {
  const searchParams = await props.searchParams
  const params = await props.params
  const locale = params.locale

  const pageParam = Number(searchParams.page)
  const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1

  const search = searchParams.search?.trim() || undefined

  const data = await getArticles({
    locale,
    type: ArticleEnum.PressRelease,
    page,
    perPage: 9,
  })

  return (
    <main>
      <PressReleaseListComponent
        page={page}
        totalPages={data.meta.pagination.pageCount}
        search={search}
        data={data.data}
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
    title: t('PressRelease.Title'),
    description: t('PressRelease.Description'),
    alternates: {
      canonical: getListCanonical(locale, '/press-releases', searchParams.page),
    },
    openGraph: {
      title: t('PressRelease.Title'),
      description: t('PressRelease.Description'),
      images: [
        {
          url: `${process.env.DOMAIN_NAME}/seo/news/news-meta-img-${locale}.png`,
          width: 800,
          height: 600,
          alt: 'sahathai-news-meta-image',
        },
      ],
    },
  }
}
