import Image from 'next/image'

import { StrapiBlocks } from '@/components/StrapiBlocks'
import { cn } from '@/libs/util'
import { GuidelineTab } from '@/types/InfrastructureSections'
import { GuidelineLabelColor } from '@/types/OperationGuideline'

const LABEL_CLASSES: Record<GuidelineLabelColor, string> = {
  red: 'bg-red-200',
  yellow: 'bg-yellow-200',
  green: 'bg-green-200',
}

// The panel uses smaller headings and wider gaps than StrapiBlocks does
const CONTENT_CLASSES = cn(
  'space-y-5 text-sm text-gray-600 break-words',
  '[&_:is(h1,h2,h3,h4,h5,h6)]:text-sm [&_:is(h1,h2,h3,h4,h5,h6)]:font-[500]',
  '[&_:is(h1,h2,h3,h4,h5,h6)]:text-gray-800 [&_:is(h1,h2,h3,h4,h5,h6)]:underline',
  '[&_:is(h1,h2,h3,h4,h5,h6)+*]:!mt-2',
  '[&_li+li]:!mt-5'
)

export function GuidelinePanel({ tab }: { tab: GuidelineTab }) {
  const { image, content, notes, labels, box } = tab

  return (
    <section className='space-y-5'>
      {image && (
        <Image
          className='rounded-md'
          src={image.url}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes='(max-width: 768px) 100vw, 720px'
        />
      )}

      {content.length > 0 && (
        <StrapiBlocks className={CONTENT_CLASSES} body={content} />
      )}

      {notes.length > 0 && (
        <ul className='list-disc pl-6 space-y-5 text-sm text-red-600'>
          {notes.map((note, index) => (
            <li key={index}>{note}</li>
          ))}
        </ul>
      )}

      {labels.length > 0 && (
        <ul className='space-y-5 text-sm text-gray-800'>
          {labels.map(({ color, label, text }, index) => (
            <li key={index} className='flex items-center gap-2'>
              {label && (
                <span
                  className={cn(
                    'rounded-xl px-3 py-1 whitespace-nowrap',
                    LABEL_CLASSES[color]
                  )}
                >
                  {label}
                </span>
              )}
              <span className='whitespace-pre-line'>{text}</span>
            </li>
          ))}
        </ul>
      )}

      {box && (
        <div className='flex flex-wrap items-center gap-2 border rounded-md px-3 py-2'>
          {box.text && (
            <span className='text-sm text-gray-600 whitespace-pre-line'>
              {box.text}
            </span>
          )}
          {box.linkUrl ? (
            <a
              className='text-primary-1 break-all'
              href={box.linkUrl}
              rel='noopener noreferrer'
              target='_blank'
            >
              {box.linkLabel}
            </a>
          ) : (
            <span className='text-primary-1'>{box.linkLabel}</span>
          )}
        </div>
      )}
    </section>
  )
}
