import { getBannerPopup } from '@/libs/strapi/bannerPopup'
import BannerPopupContent from '@/components/BannerPopup/component/BannerPopupContent'

export const BannerPopup = async ({ locale }: { locale: string }) => {
  // The popup is in the layout, so an error here would take down every page
  const response = await getBannerPopup(locale).catch(error => {
    console.error('getBannerPopup failed', error)
    return null
  })

  if (!response) return null

  return <BannerPopupContent data={response.data[0]} />
}
