import { getTranslations } from 'next-intl/server'

import {
  getGuidelineHeading,
  getOperationGuidelines,
} from '@/libs/strapi/operationGuideline'
import { getStrapiImageUrl } from '@/libs/util'
import { RichTextNode } from '@/types/DescriptionType'
import { GuidelineSection, GuidelineTab } from '@/types/InfrastructureSections'
import { OperationGuideline } from '@/types/OperationGuideline'

// The tabs are either all from the CMS or all built in, never a mix
export async function getGuidelineSection(
  locale: string
): Promise<GuidelineSection> {
  const [headingData, guidelines, t] = await Promise.all([
    getGuidelineHeading(locale),
    getOperationGuidelines(locale),
    getTranslations({
      locale,
      namespace: 'InfrastructureContainersPage.OperationGuidelines',
    }),
  ])

  return {
    title: headingData?.title?.trim() || t('title'),
    tabs: guidelines ? guidelines.map(toTab) : getBuiltInTabs(t),
  }
}

function toTab(guideline: OperationGuideline): GuidelineTab {
  const { slug, title, image, content, notes, labels, box } = guideline
  const text = box?.text?.trim() || ''
  const linkLabel = box?.linkLabel?.trim() || ''
  const linkUrl = box?.linkUrl?.trim() || ''

  return {
    slug,
    title,
    image: image && {
      url: getStrapiImageUrl(image.url),
      alt: image.alternativeText?.trim() || '',
      width: image.width,
      height: image.height,
    },
    content: content ?? [],
    notes: (notes ?? '')
      .split('\n')
      .map(line => line.trim())
      .filter(Boolean),
    labels: (labels ?? []).map(item => ({
      color: item.color ?? 'green',
      label: item.label?.trim() || '',
      text: item.text?.trim() || '',
    })),
    box:
      text || linkLabel || linkUrl
        ? { text, linkLabel: linkLabel || linkUrl, linkUrl }
        : null,
  }
}

const textNodes = (text: string): RichTextNode[] => [{ type: 'text', text }]

const heading = (text: string): RichTextNode => ({
  type: 'heading',
  level: 3,
  children: textNodes(text),
})

const paragraph = (text: string): RichTextNode => ({
  type: 'paragraph',
  children: textNodes(text),
})

const list = (items: string[]): RichTextNode => ({
  type: 'list',
  format: 'unordered',
  children: items.map(item => ({
    type: 'list-item',
    children: textNodes(item),
  })),
})

function getBuiltInTabs(t: (key: string) => string): GuidelineTab[] {
  const texts = (prefix: string, first: number, last: number) =>
    Array.from({ length: last - first + 1 }, (_, i) =>
      t(`${prefix}${first + i}`)
    )

  const tab = (
    slug: string,
    imageName: string,
    content: RichTextNode[],
    extra: Partial<GuidelineTab> = {}
  ): GuidelineTab => ({
    slug,
    title: t(`${slug}.title`),
    image: {
      url: `/infrastructure-containers/new/instrution-regarding-${imageName}.webp`,
      alt: '',
      width: 1440,
      height: 642,
    },
    content,
    notes: [],
    labels: [],
    box: null,
    ...extra,
  })

  const cfs = 'cfsLcl.CfsGoodsContent'
  const hazardous = 'hazardousGoods.HazardousGoodsContent'
  const permission = 'requestPermissionContact.RequestPermissionContactContent'
  const documents = 'documentSubmissionProcess.DocumentProcess'
  const booking = 'bookingProcess.BookingProcessContent'
  const billing = 'serviceCharge.ServiceProcess'

  return [
    tab('docking', '1', texts('docking.content', 1, 2).map(paragraph)),
    tab(
      'operatingHours',
      '2-2x',
      [list(texts('operatingHours.content', 1, 5))],
      { notes: texts('operatingHours.content', 6, 7) }
    ),
    tab('cfsLcl', '3', [
      heading(t(`${cfs}.title1`)),
      list(texts(`${cfs}.content1_`, 1, 3)),
      heading(t(`${cfs}.title2`)),
      list(texts(`${cfs}.content2_`, 1, 4)),
      heading(t(`${cfs}.title3`)),
      list(texts(`${cfs}.content3_`, 1, 1)),
    ]),
    tab('responsibilityScope', '1-4', [
      list(
        texts('responsibilityScope.ResponsibilityScopeContent.content', 1, 4)
      ),
    ]),
    tab('regulationsCargoShips', '4-2x', [
      list(
        texts(
          'regulationsCargoShips.RegulationsCargoShipsContent.content',
          1,
          9
        )
      ),
    ]),
    tab('safetyRegulations', '1-6-2x', [
      list(texts('safetyRegulations.SafetyRegulationsContent.content', 1, 10)),
    ]),
    tab('hazardousGoods', '5', [paragraph(t(`${hazardous}.content`))], {
      labels: (['red', 'yellow', 'green'] as const).map((color, index) => ({
        color,
        label: t(`${hazardous}.group${index + 1}.title`),
        text: t(`${hazardous}.group${index + 1}.content`),
      })),
      box: {
        text: t(`${hazardous}.link1`),
        linkLabel: t(`${hazardous}.link2`),
        linkUrl:
          'https://stt.sahathaiterminal.com/containerinquery/Default.aspx?type=DG',
      },
    }),
    tab(
      'requestPermissionContact',
      '6',
      [1, 2, 3, 4, 5, 6].flatMap(group => [
        heading(t(`${permission}.group${group}.title`)),
        paragraph(t(`${permission}.group${group}.content`)),
      ])
    ),
    tab('documentSubmissionProcess', '7', [
      heading(t(`${documents}.title1`)),
      paragraph(t(`${documents}.content1`)),
      heading(t(`${documents}.title2`)),
      list(texts(`${documents}.content2_`, 1, 4)),
    ]),
    tab('bookingProcess', '8', [
      heading(t(`${booking}.title`)),
      paragraph(t(`${booking}.content`)),
      list(texts(`${booking}.bullet`, 1, 10)),
      heading(t(`${booking}.title2`)),
      list(texts(`${booking}.bullet`, 11, 13)),
      heading(t(`${booking}.title3`)),
      list(texts(`${booking}.bullet`, 14, 16)),
    ]),
    tab('serviceCharge', '1-11', [paragraph(t(`${billing}.content1`))], {
      box: {
        text: t(`${billing}.content2`),
        linkLabel: t(`${billing}.tell`),
        linkUrl: '',
      },
    }),
  ]
}
