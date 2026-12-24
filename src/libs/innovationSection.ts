import { getTranslations } from 'next-intl/server'

import { getLogisticInnovation } from '@/libs/strapi/logisticInnovation'
import { getStrapiImageUrl } from '@/libs/util'
import {
  InnovationBandKey,
  InnovationEntry,
  InnovationSection,
} from '@/types/InfrastructureSections'
import { InnovationGroup, InnovationItem } from '@/types/LogisticInnovation'
import { MediaType } from '@/types/MediaType'

const BAND_KEYS: InnovationBandKey[] = ['process', 'service', 'safety']

// Each heading falls back on its own. The groups are either all from the CMS or
// all built in, never a mix.
export async function getInnovationSection(
  locale: string
): Promise<InnovationSection> {
  const [data, t] = await Promise.all([
    getLogisticInnovation(locale),
    getTranslations({
      locale,
      namespace: 'InfrastructureContainersPage.LogisticInnovation',
    }),
  ])

  return {
    title: data?.title?.trim() || t('title'),
    bands: BAND_KEYS.map(key => ({
      key,
      title: data?.[`${key}Title`]?.trim() || t(`${key}.title`),
      subtitle: data?.[`${key}Subtitle`]?.trim() || t(`${key}.subtitle`),
    })),
    groups: data?.groups?.length
      ? data.groups.map(toGroup)
      : getBuiltInGroups(key => t.raw(key)),
  }
}

function toGroup(group: InnovationGroup): InnovationSection['groups'][number] {
  return {
    name: group.name,
    iconUrl: toIconUrl(group.icon),
    items: {
      process: toEntries(group.processItems),
      service: toEntries(group.serviceItems),
      safety: toEntries(group.safetyItems),
    },
  }
}

function toEntries(items: InnovationItem[] | null): InnovationEntry[] {
  return (items ?? []).map(({ text, icon }) => ({
    text,
    iconUrl: toIconUrl(icon),
  }))
}

function toIconUrl(icon: MediaType | null): string | null {
  return icon ? getStrapiImageUrl(icon.url) : null
}

const GROUP_ICONS = ['shipping', 'road', 'store', 'customer-support']

// By band, then by group, in the order of the texts in the message files
const ITEM_ICONS: Record<InnovationBandKey, string[][]> = {
  process: [
    ['truck-queue', 'e-tally', 'tos'],
    ['tms'],
    ['wms'],
    ['forward-software'],
  ],
  service: [
    ['tracking-online', 'line-notify', 'e-payment'],
    [],
    ['automation', 'warehouse'],
    [],
  ],
  safety: [['ocr', 'e-matching', 'mobile-x-ray-system'], [], [], []],
}

const builtInIcon = (name: string) => `/infrastructure-containers/${name}.png`

function getBuiltInGroups(
  raw: (key: string) => unknown
): InnovationSection['groups'] {
  const names = raw('businessGroups') as string[]

  const entries = (band: InnovationBandKey, groupIndex: number) =>
    (raw(`${band}.columns`) as string[][])[groupIndex].map((text, index) => ({
      text,
      iconUrl: builtInIcon(ITEM_ICONS[band][groupIndex][index]),
    }))

  return names.map((name, index) => ({
    name,
    iconUrl: builtInIcon(GROUP_ICONS[index]),
    items: {
      process: entries('process', index),
      service: entries('service', index),
      safety: entries('safety', index),
    },
  }))
}
