import { CSSProperties } from 'react'
import Image from 'next/image'

import { Animation } from '@/components/Animation'
import { cn } from '@/libs/util'
import {
  InnovationBandKey,
  InnovationEntry,
  InnovationSection,
} from '@/types/InfrastructureSections'

const BAND_CLASSES: Record<InnovationBandKey, { bg: string; text: string }> = {
  process: { bg: 'bg-[#FBEAE8]', text: 'text-red-400' },
  service: { bg: 'bg-blue-600', text: 'text-blue-400' },
  safety: { bg: 'bg-white-1', text: 'text-black-6' },
}

// One column per business group, so that the items of every band line up under
// their group whatever the number of groups. Two columns at most on mobile.
const GRID_CLASSES =
  'grid grid-cols-[repeat(var(--mobile-columns),minmax(0,1fr))] md:grid-cols-[repeat(var(--columns),minmax(0,1fr))]'

const getGridStyle = (groupCount: number) =>
  ({
    '--columns': groupCount,
    '--mobile-columns': Math.min(groupCount, 2),
  }) as CSSProperties

function BandSection({
  title,
  subtitle,
  columns,
  classes,
}: {
  title: string
  subtitle: string
  columns: InnovationEntry[][]
  classes: { bg: string; text: string }
}) {
  return (
    <div className={cn('rounded-[8px] px-4 md:px-8 py-6', classes.bg)}>
      <div className='text-center mb-6'>
        <p className={cn('headline-6 font-semibold', classes.text)}>{title}</p>
        <p className={cn('body-2', classes.text)}>{subtitle}</p>
      </div>

      <div
        className={cn(GRID_CLASSES, 'gap-6')}
        style={getGridStyle(columns.length)}
      >
        {columns.map((column, columnIndex) => (
          <div key={columnIndex} className='flex flex-col items-center gap-4'>
            {column.map((item, itemIndex) => (
              <div
                key={itemIndex}
                className='flex flex-col items-center gap-2 text-center max-w-full'
              >
                {item.iconUrl && (
                  <Image
                    src={item.iconUrl}
                    width={60}
                    height={60}
                    className='w-[60px] h-[60px] object-contain'
                    alt=''
                  />
                )}
                <p
                  className={cn(
                    'caption-1 whitespace-pre-wrap max-w-full break-words',
                    classes.text
                  )}
                >
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function LogisticInnovation({
  innovation: { title, bands, groups },
}: {
  innovation: InnovationSection
}) {
  // A band without any item is left out
  const visibleBands = bands.filter(({ key }) =>
    groups.some(group => group.items[key].length > 0)
  )

  return (
    <Animation className='mt-[100px] max-w-[1080px] w-full mx-auto px-5'>
      <div
        id='logistic-innovation'
        className='mb-10 shadow-6 bg-white p-[20px] rounded-[14px]'
      >
        <h2 className='headline-2 text-primary-1 text-center !font-[500]'>
          {title}
        </h2>

        <div
          className={cn(GRID_CLASSES, 'mt-8 gap-4')}
          style={getGridStyle(groups.length)}
        >
          {groups.map((group, index) => (
            <div
              key={index}
              className='flex flex-col items-center gap-3 text-center'
            >
              {group.iconUrl && (
                <Image
                  src={group.iconUrl}
                  width={80}
                  height={80}
                  className='w-[80px] h-[80px] object-contain'
                  alt=''
                />
              )}
              <p className='body-2 font-semibold max-w-full break-words'>
                {group.name}
              </p>
            </div>
          ))}
        </div>

        <div className='mt-10 space-y-6'>
          {visibleBands.map(band => (
            <BandSection
              key={band.key}
              title={band.title}
              subtitle={band.subtitle}
              columns={groups.map(group => group.items[band.key])}
              classes={BAND_CLASSES[band.key]}
            />
          ))}
        </div>
      </div>
    </Animation>
  )
}
