import { cache } from 'react'
import { getTranslations } from 'next-intl/server'

import { getServiceItems } from '@/libs/strapi/serviceItem'
import { getStrapiImageUrl } from '@/libs/util'
import { MediaType } from '@/types/MediaType'
import { ServiceItem, ServiceItemSection } from '@/types/ServiceItem'
import {
  ServiceImage,
  ServiceListItem,
  ServiceSection,
} from '@/types/ServiceListItem'

// The services of a locale, in display order: the single source for the menu,
// the cards on /services and the pages at /services/{slug}. Either the whole CMS
// list or the whole built-in list, never a mix. Cached per request because the
// layout, the page and its metadata all ask for it.
export const getServiceList = cache(
  async (locale: string): Promise<ServiceListItem[]> => {
    const items = await getServiceItems(locale)

    return items ? items.map(toServiceListItem) : getBuiltInServices(locale)
  }
)

function toServiceListItem(item: ServiceItem): ServiceListItem {
  const cardImage = toServiceImage(item.cardImage)
  const cardText = item.cardText?.trim() || ''
  const [firstSection, ...otherSections] = (item.sections ?? []).map(
    toServiceSection
  )

  return {
    slug: item.slug,
    name: item.name,
    logos: (item.logos ?? []).map(logo => toServiceImage(logo)),
    cardImage,
    cardText,
    sections: [
      // Always shown: what it lacks comes from the card
      {
        title: firstSection?.title ?? '',
        image: firstSection?.image ?? cardImage,
        contents: firstSection?.contents.length
          ? firstSection.contents
          : toParagraphs(cardText),
      },
      ...otherSections.filter(
        ({ title, image, contents }) => title || image || contents.length
      ),
    ],
  }
}

function toServiceSection(section: ServiceItemSection): ServiceSection {
  return {
    title: section.title?.trim() || '',
    image: toServiceImage(section.image),
    contents: toParagraphs(section.content),
  }
}

function toServiceImage(media: MediaType): ServiceImage
function toServiceImage(media: MediaType | null): ServiceImage | null
function toServiceImage(media: MediaType | null): ServiceImage | null {
  if (!media) return null

  return {
    url: getStrapiImageUrl(media.url),
    alt: media.alternativeText?.trim() || '',
    width: media.width,
    height: media.height,
  }
}

function toParagraphs(text: string | null): string[] {
  return (text ?? '')
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
}

const builtInImage = (
  url: string,
  width: number,
  height: number
): ServiceImage => ({ url, alt: '', width, height })

const LOGO = {
  sahathai: builtInImage('/logo.png', 633, 149),
  bbt: builtInImage('/bbt.png', 391, 177),
  bbs: builtInImage('/bbs.png', 363, 153),
  bcds: builtInImage('/bcds.png', 475, 164),
  bts: builtInImage('/bts.png', 343, 155),
}

const PHOTO = {
  port: builtInImage('/services/new/service-inside-1.webp', 2048, 1536),
  bargeTerminal: builtInImage('/services/new/service-inside-6.webp', 1672, 941),
  barge: builtInImage('/services/new/service-inside-2.webp', 2048, 1536),
  handling: builtInImage('/services/new/service-inside-3.webp', 1752, 1168),
  maintenance: builtInImage('/services/new/service-inside-4.webp', 2048, 1366),
  truck: builtInImage('/services/new/service-inside-5.webp', 2048, 1366),
  warehouse: builtInImage('/services/new/service-6.webp', 1181, 847),
  freight: builtInImage('/services/new/container-service-5.webp', 2880, 1000),
}

async function getBuiltInServices(locale: string): Promise<ServiceListItem[]> {
  const t = await getTranslations({
    locale,
    namespace: 'ServicesPage.ComprehensiveCommercialPortServices',
  })

  // A service whose page has one untitled section that repeats the card
  const simpleService = (
    slug: string,
    messageKey: string,
    image: ServiceImage,
    logos: ServiceImage[],
    contentKeys: string[] = ['content']
  ): ServiceListItem => ({
    slug,
    name: t(`${messageKey}.title`),
    logos,
    cardImage: image,
    cardText: t(`${messageKey}.content`),
    sections: [
      {
        title: '',
        image,
        contents: contentKeys.map(key => t(`${messageKey}.${key}`)),
      },
    ],
  })

  return [
    {
      slug: 'commercial-dock',
      name: t('commercialDock.title'),
      logos: [LOGO.sahathai, LOGO.bbt],
      cardImage: PHOTO.bargeTerminal,
      cardText: t('commercialDock.bbt.content'),
      sections: [
        {
          title: t('commercialDock.sahathai.title'),
          image: PHOTO.port,
          contents: [t('commercialDock.sahathai.content')],
        },
        {
          title: t('commercialDock.bbt.title'),
          image: PHOTO.bargeTerminal,
          contents: [t('commercialDock.bbt.content')],
        },
      ],
    },
    simpleService(
      'barge-services',
      'bargeServices',
      PHOTO.barge,
      [LOGO.bbs],
      ['content', 'content2', 'content3']
    ),
    simpleService(
      'container-handling',
      'containerHandling',
      PHOTO.handling,
      [],
      ['content', 'content2']
    ),
    simpleService(
      'container-maintenance',
      'containerMaintenance',
      PHOTO.maintenance,
      [LOGO.bcds]
    ),
    simpleService(
      'ground-container-transportation-services',
      'groundContainerTransportationServices',
      PHOTO.truck,
      [LOGO.bts],
      ['content', 'content2', 'content3']
    ),
    simpleService(
      'container-services',
      'containerService',
      PHOTO.warehouse,
      []
    ),
    simpleService(
      'service-provider-import-export',
      'serviceProviderImportExport',
      PHOTO.freight,
      [LOGO.sahathai]
    ),
  ]
}
