import { StockData } from '@/features/investorRelations/components/StockMarketInformation/interface'

const STOCK_API_URL = 'https://eodhd.com/api/eod/PORT.BK'
const REVALIDATE_SECONDS = 60 * 60 * 12 // free plan allows 20 calls/day

// Stock prices are supplementary, so failures return [] instead of breaking the page.
export async function getStockData(): Promise<StockData[]> {
  const token = process.env.EODHD_STOCK_TOKEN

  if (!token) {
    console.error('[stock] EODHD_STOCK_TOKEN is not set')
    return []
  }

  try {
    const response = await fetch(
      `${STOCK_API_URL}?api_token=${encodeURIComponent(token)}&fmt=json`,
      { next: { revalidate: REVALIDATE_SECONDS } }
    )

    if (!response.ok) {
      console.error(`[stock] API responded with ${response.status}`)
      return []
    }

    const data = await response.json()
    return Array.isArray(data) ? data : []
  } catch (error) {
    console.error('[stock] Failed to fetch stock data', error)
    return []
  }
}
