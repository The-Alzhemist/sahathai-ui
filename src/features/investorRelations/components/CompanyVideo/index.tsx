import { Animation } from '@/components/Animation'
import { InvestorVideoItem } from '@/types/InvestorVideo'

export function CompanyVideo({ video }: { video: InvestorVideoItem }) {
  return (
    <Animation>
      <div className='max-w-[980px] mx-auto flex items-center justify-center mb-5'>
        <h2 className='headline-2 text-white text-center' id={video.id}>
          {video.title}
        </h2>
      </div>

      <div className='mt-[32px] w-full max-w-[980px] mx-auto flex justify-center mb-5 border-8 md:border-[20px] rounded-[20px] border-white overflow-hidden bg-white'>
        <iframe
          src={`https://www.youtube.com/embed/${video.videoId}`}
          title={video.title}
          allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
          allowFullScreen
          className='max-w-[980px] rounded-[20px] aspect-video'
        ></iframe>
      </div>
    </Animation>
  )
}
