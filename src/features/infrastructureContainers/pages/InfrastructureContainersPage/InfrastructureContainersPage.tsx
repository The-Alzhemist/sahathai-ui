import { Menu } from '@/components/Menu'
import { OperationGuidelines } from '../../components/OperationGuidelines'
import { MachineryEquipment } from '../../components/MachineryEquipment'
import { LogisticInnovation } from '../../components/LogisticInnovation'
import ContactUs from '@/components/ContactUs/ContactUs'

import SwiperVertical from '@/components/Header/components/SwiperVertical'
import { AnimatePresence } from 'framer-motion'
import { Animation } from '@/components/Animation'
import { useNavigationTick } from '@/context/NavigationTickContext'
import { InfrastructureContainersPageProps } from './interface'

export function InfrastructureContainersPage({
  machineryData,
  innovation,
  guidelines,
  contactFormInfo,
}: InfrastructureContainersPageProps) {
  const { tick } = useNavigationTick()

  return (
    <main>
      <AnimatePresence mode='wait'>
        <Animation key={tick}>
          <Menu />

          <SwiperVertical />
          <MachineryEquipment data={machineryData} />
          <LogisticInnovation innovation={innovation} />
          {/*<FreeTradeZone />*/}
          <OperationGuidelines guidelines={guidelines} />
          <ContactUs className='my-[80px]' contactFormInfo={contactFormInfo} />
        </Animation>
      </AnimatePresence>
    </main>
  )
}
