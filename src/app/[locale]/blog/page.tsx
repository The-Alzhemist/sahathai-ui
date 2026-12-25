import { getTranslations } from 'next-intl/server'
import React from 'react'

import { ArticleEnum } from '@/enums/ArticleEnum'
import { getListCanonical } from '@/libs/listCanonical'
import { getArticles } from '@/libs/strapi/article'
import BlogComponent from '@/components/BlogComponent/BlogComponent'

export default async function Blog(props: {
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
    type: ArticleEnum.Article,
    page,
    perPage: 9,
  })

  return (
    <main>
      <BlogComponent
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
    title: t('Blog.Title'),
    description: t('Blog.Description'),
    alternates: {
      canonical: getListCanonical(locale, '/blog', searchParams.page),
    },
    openGraph: {
      title: t('Blog.Title'),
      description: t('Blog.Description'),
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
