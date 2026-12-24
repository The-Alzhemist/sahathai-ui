import Image from 'next/image'

import { ServiceNameProps } from './interface'

// "Name | logo logo". Meant for a flex container, so the logos wrap or stay
// beside the name on their own.
export function ServiceName({
  name,
  logos,
  logoHeight,
  logoMaxWidth,
}: ServiceNameProps) {
  return (
    <>
      <span className='min-w-0 max-w-full break-words'>
        {name}
        {logos.length > 0 && <>&nbsp;|&nbsp;</>}
      </span>
      {logos.map(({ url, alt, width, height }, index) => {
        const ratio = width && height ? width / height : logoMaxWidth / logoHeight
        const logoWidth = Math.min(logoHeight * ratio, logoMaxWidth)

        return (
          <Image
            key={index}
            className='shrink-0 mr-0.5'
            src={url}
            width={Math.round(logoWidth)}
            height={Math.round(logoWidth / ratio)}
            alt={alt}
          />
        )
      })}
    </>
  )
}
