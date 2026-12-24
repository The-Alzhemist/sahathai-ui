'use client'
import { useState, useEffect, useRef } from 'react'

import { Animation } from '@/components/Animation'
import { Tabs } from '../Tabs'
import { Tab } from '../Tabs/Tab'
import { GuidelinePanel } from './GuidelinePanel'
import { GuidelineSection } from '@/types/InfrastructureSections'

export function OperationGuidelines({
  guidelines: { title, tabs },
}: {
  guidelines: GuidelineSection
}) {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeSlug, setActiveSlug] = useState(tabs[0]?.slug)
  // The open tab can disappear when an editor removes it
  const activeTab = tabs.find(({ slug }) => slug === activeSlug) ?? tabs[0]

  useEffect(() => {
    // The browser restores the scroll position from before a refresh, which
    // races with (and usually wins against) our own scrollIntoView below —
    // that's why the anchor scroll would silently fail specifically on
    // reload. Take manual control so our hash-based scroll is authoritative.
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    // Content above this section (e.g. the machinery-equipment carousel)
    // renders many times taller than its final size until its slider
    // library initializes client-side, so this section keeps moving for a
    // while after mount. Rather than guess a fixed delay, keep re-aligning
    // (with an instant, non-animated scroll so it doesn't fight a moving
    // target) until the section's position stops shifting. `cancelled` lets
    // the effect's cleanup stop this loop — without it, React Strict Mode's
    // dev-only double-invoke runs two competing loops that fight each other.
    let cancelled = false
    let timeoutId: ReturnType<typeof setTimeout> | undefined

    const scrollToSection = () => {
      let lastTop: number | null = null
      let stableCount = 0
      let attempts = 0
      const maxAttempts = 60 // ~12s at 200ms
      const requiredStableChecks = 5 // ~1s of no movement before trusting it

      const check = () => {
        if (cancelled) return
        attempts += 1
        const el = sectionRef.current
        if (!el) return

        el.scrollIntoView({ behavior: 'auto' })

        const top = el.getBoundingClientRect().top
        if (lastTop !== null && Math.abs(top - lastTop) < 2) {
          stableCount += 1
        } else {
          stableCount = 0
        }
        lastTop = top

        if (stableCount < requiredStableChecks && attempts < maxAttempts) {
          timeoutId = setTimeout(check, 200)
        }
      }

      check()
    }

    const handleHash = () => {
      const hash = window.location.hash.replace('#', '')
      if (hash === 'operation-guidelines') {
        scrollToSection()
        return
      }

      if (tabs.some(({ slug }) => slug === hash)) {
        setActiveSlug(hash)
        scrollToSection()
      }
    }

    handleHash()
    window.addEventListener('hashchange', handleHash)
    // The browser re-asserts its own previous-scroll-position restoration
    // around the `load` event on this image-heavy page, overriding whatever
    // we scrolled to earlier — re-run our correction once more after that.
    window.addEventListener('load', handleHash)
    return () => {
      cancelled = true
      window.removeEventListener('load', handleHash)
      if (timeoutId) clearTimeout(timeoutId)
      window.removeEventListener('hashchange', handleHash)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function onTabChange(slug: string) {
    setActiveSlug(slug)
    window.location.hash = slug
  }

  return (
    <section
      ref={sectionRef}
      className='relative py-10 min-h-[1200px]'
      id='operation-guidelines'
    >
      {/* background */}
      <div className="absolute opacity-100 inset-0 bottom-0 z-0 bg-[url('/infrastructure-containers/new/structure-bg-bottom-3x.webp')] bg-center bg-no-repeat bg-cover" />

      {/* content */}
      <Animation className='relative  max-w-[1040px] my-[90px] w-full mx-auto px-5'>
        <h1 className='headline-2 text-center text-navy'>{title}</h1>
        <section className='w-full flex flex-col md:flex-row gap-5  p-5 mt-[20px] shadow-2 rounded-[20px] bg-[#eeeeee]'>
          <Tabs className='flex overflow-auto md:block w-full md:w-[200px] shrink-0 gap-2'>
            {tabs.map(tab => (
              <Tab
                key={tab.slug}
                isActive={tab === activeTab}
                onClick={() => onTabChange(tab.slug)}
              >
                {tab.title}
              </Tab>
            ))}
          </Tabs>

          <div className='md:flex-1 min-w-0 p-5 bg-white rounded-[10px] h-[800px] overflow-y-auto'>
            {activeTab && (
              <GuidelinePanel key={activeTab.slug} tab={activeTab} />
            )}
          </div>
        </section>
      </Animation>
    </section>
  )
}
