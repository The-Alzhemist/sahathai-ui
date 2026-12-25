'use client'

import { FaExclamation } from 'react-icons/fa'

import { ShippingIcon } from '@/components/icons/ShippingIcon'
import { LocaleEnum } from '@/enums/LocaleEnum'
import { toLanguageTag } from '@/libs/intl/languageTag'
import cn from '../../messages/common/cn.json'
import en from '../../messages/common/en.json'
import th from '../../messages/common/th.json'

const MESSAGES: Record<string, typeof th> = { th, en, cn }

// Same look as ErrorState. Next.js 14 does not load imported CSS for this file,
// so Tailwind classes would have no effect here.
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Prompt:wght@300;400&display=swap');
body { margin: 0; background: #fff; color: #666; font: 300 14px/1.5 'Prompt', sans-serif; }
main { box-sizing: border-box; min-height: 100vh; padding: 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.icon { position: relative; width: 144px; height: 144px; margin-bottom: 24px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: #e0f6ff; }
.badge { position: absolute; right: 0; bottom: 0; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; border: 4px solid #fff; border-radius: 50%; background: linear-gradient(to bottom, #0194d3, #e54c3c); color: #fff; }
h1 { margin: 0; font-size: 20px; font-weight: 400; color: #015a99; }
p { margin: 8px 0 24px; }
button, a { min-height: 44px; padding: 0 24px; display: inline-flex; align-items: center; border: 0; border-radius: 22px; font: 400 14px 'Prompt', sans-serif; cursor: pointer; }
button { background: #015a99; color: #fff; }
button:hover { background: #0194d3; }
a { margin-top: 8px; color: #015a99; text-decoration: none; }
a:hover { text-decoration: underline; }
button:focus-visible, a:focus-visible { outline: 2px solid #0194d3; outline-offset: 2px; }
`

// Shown when the layout itself fails. It replaces the layout, so there is no
// header, footer or next-intl provider to rely on.
export default function GlobalError() {
  const segment =
    typeof window === 'undefined' ? '' : window.location.pathname.split('/')[1]
  const locale = segment in MESSAGES ? segment : LocaleEnum.TH
  const { error, back } = MESSAGES[locale].common

  return (
    <html lang={toLanguageTag(locale)}>
      <head>
        <title>{error.title}</title>
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      </head>
      <body>
        <main>
          <div className='icon' aria-hidden>
            <ShippingIcon width='68' height='68' />
            <span className='badge'>
              <FaExclamation size={15} />
            </span>
          </div>
          <h1>{error.title}</h1>
          <p>{error.description}</p>
          <button type='button' onClick={() => window.location.reload()}>
            {error.retry}
          </button>
          <a href={`/${locale}`}>{back}</a>
        </main>
      </body>
    </html>
  )
}
