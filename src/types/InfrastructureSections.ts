import { RichTextNode } from './DescriptionType'
import { GuidelineLabelColor } from './OperationGuideline'

// The sections as the page uses them, whether they come from the CMS or are
// built in

export type SectionImage = {
  url: string
  alt: string
  width: number
  height: number
}

export type InnovationBandKey = 'process' | 'service' | 'safety'

export type InnovationEntry = {
  text: string
  iconUrl: string | null
}

export type InnovationSection = {
  title: string
  bands: { key: InnovationBandKey; title: string; subtitle: string }[]
  groups: {
    name: string
    iconUrl: string | null
    items: Record<InnovationBandKey, InnovationEntry[]>
  }[]
}

export type GuidelineTab = {
  slug: string
  title: string
  image: SectionImage | null
  content: RichTextNode[]
  notes: string[]
  labels: { color: GuidelineLabelColor; label: string; text: string }[]
  box: { text: string; linkLabel: string; linkUrl: string } | null
}

export type GuidelineSection = {
  title: string
  tabs: GuidelineTab[]
}
