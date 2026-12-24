export type InvestorVideo = {
  id: number
  documentId: string
  locale: string
  introTitle: string | null
  introUrl: string | null
  advertiseTitle: string | null
  advertiseUrl: string | null
}

// A video as the page shows it
export type InvestorVideoItem = {
  // Used as the #anchor of the heading
  id: string
  title: string
  videoId: string
}
