import { getTranslations } from 'next-intl/server'

import { InvestorInformationEnum } from '@/enums/investorRelations/InvestorInformationEnum'
import { toStrapiLocale } from '@/libs/strapi/fetchStrapi'
import { getInvestorVideo } from '@/libs/strapi/investorVideo'
import { getYoutubeVideoId } from '@/libs/youtube'
import { InvestorVideoItem } from '@/types/InvestorVideo'

// Shown while the CMS has no entry or cannot be reached
const BUILT_IN_VIDEO_IDS = { intro: 'N7I7cp5Erdg', advertise: 'OTesRI1fvWI' }

// The videos of the investor page. A video whose link is blank in the CMS is
// left out.
export async function getInvestorVideoItems(
  locale: string
): Promise<InvestorVideoItem[]> {
  const [t, cms] = await Promise.all([
    getTranslations({ locale, namespace: 'InvestorInformationPage' }),
    getInvestorVideo(locale),
  ])

  // The links are shared by all languages, but Thai titles must not show up on
  // the EN/CN pages
  const titles = cms?.locale === toStrapiLocale(locale) ? cms : null

  const items = [
    {
      id: InvestorInformationEnum.CompanyIntroductionVideo,
      title: titles?.introTitle?.trim() || t('CompanyIntroductionVideo.title'),
      videoId: cms ? getYoutubeVideoId(cms.introUrl) : BUILT_IN_VIDEO_IDS.intro,
    },
    {
      id: InvestorInformationEnum.CompanyAdvertiseVideo,
      title: titles?.advertiseTitle?.trim() || t('CompanyAdvertiseVideo.title'),
      videoId: cms
        ? getYoutubeVideoId(cms.advertiseUrl)
        : BUILT_IN_VIDEO_IDS.advertise,
    },
  ]

  return items.flatMap(({ videoId, ...item }) =>
    videoId ? [{ ...item, videoId }] : []
  )
}
