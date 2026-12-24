import Image from 'next/image'
import { OurSubsidiariesCardProps } from './interface'

export function OurSubsidiariesCard({
  imageUrl,
  alt,
}: OurSubsidiariesCardProps) {
  return (
    <div className='w-[160px] h-[170px] flex justify-center items-center border-background border-t-[10px] bg-white'>
      <Image
        className='w-[110px] h-[62px] object-contain'
        src={imageUrl}
        width={110}
        height={62}
        alt={alt}
      />
    </div>
  )
}
