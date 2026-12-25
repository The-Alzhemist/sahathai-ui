import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { ArticleEnum } from '@/enums/ArticleEnum'
import { StrapiRevalidateTag } from '@/enums/StrapiCacheEnum'
import { ARTICLE_REVALIDATE_TAG } from '@/libs/strapi/article'

// Strapi webhook payload shape (confirmed from Strapi's source, not docs):
// {
//   event: 'entry.publish',
//   createdAt: '2026-09-30T10:00:00.000Z',
//   model: 'article',
//   uid: 'api::article.article',
//   entry: { id: 4, slug: 'my-article', locale: 'th', type: 'press_release', ... }
// }
//
// Content-types with draft/publish go live on entry.publish/entry.unpublish.
// Deleting a published entry only sends entry.delete, without entry.unpublish
// (checked in the source of Strapi 5.55), so they must listen to it too.
//
// Content-types with draftAndPublish: false (e.g. popup-banner) have no publish
// event at all — entry.create/entry.update/entry.delete are what matter there.

const DRAFT_PUBLISH_EVENTS = ['entry.publish', 'entry.unpublish', 'entry.delete']
const NO_DRAFT_PUBLISH_EVENTS = ['entry.create', 'entry.update', 'entry.delete']

// Removed or edited content must be gone on the next request. The 'max' profile
// would serve the old copy once more while it refreshes in the background.
function expireTag(tag: string) {
  revalidateTag(tag, { expire: 0 })
}

export async function POST(req: NextRequest) {
  const secret = req.headers.get('x-webhook-secret')

  if (secret !== process.env.STRAPI_WEBHOOK_SECRET) {
    console.warn('------ Strapi webhook: secret mismatch ------', {
      headerPresent: secret !== null,
    })
    return NextResponse.json(
      { ok: false, message: 'Invalid secret' },
      { status: 401 }
    )
  }

  let body
  try {
    body = await req.json()
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid JSON body' },
      { status: 400 }
    )
  }

  const event: string | undefined = body.event
  const uid: string | undefined = body.uid
  const entry = body.entry

  // Log identifiers only: webhooks fire for every content-type and the
  // entries can contain personal data.
  console.log('Strapi webhook:', { event, uid, id: entry?.id, locale: entry?.locale })

  if (uid === 'api::person.person') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(`------ Revalidate tag: ${StrapiRevalidateTag.Person} ------`)
    expireTag(StrapiRevalidateTag.Person)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::committee.committee') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.Committee} ------`
    )
    expireTag(StrapiRevalidateTag.Committee)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::popup-banner.popup-banner') {
    if (!event || !NO_DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.PopupBanner} ------`
    )
    expireTag(StrapiRevalidateTag.PopupBanner)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::e-service.e-service') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(`------ Revalidate tag: ${StrapiRevalidateTag.EService} ------`)
    expireTag(StrapiRevalidateTag.EService)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::shareholder-meeting.shareholder-meeting') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.ShareHolderMeeting} ------`
    )
    expireTag(StrapiRevalidateTag.ShareHolderMeeting)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::sustainability.sustainability') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.Sustainability} ------`
    )
    expireTag(StrapiRevalidateTag.Sustainability)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::governance-structure.governance-structure') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.GovernanceStructure} ------`
    )
    expireTag(StrapiRevalidateTag.GovernanceStructure)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::shareholding-structure.shareholding-structure') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.ShareholdingStructure} ------`
    )
    expireTag(StrapiRevalidateTag.ShareholdingStructure)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::company-history.company-history') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.CompanyHistory} ------`
    )
    expireTag(StrapiRevalidateTag.CompanyHistory)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::quality-achievement.quality-achievement') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.QualityAchievement} ------`
    )
    expireTag(StrapiRevalidateTag.QualityAchievement)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::service.service') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(`------ Revalidate tag: ${StrapiRevalidateTag.Service} ------`)
    expireTag(StrapiRevalidateTag.Service)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::vision-mission.vision-mission') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.VisionMission} ------`
    )
    expireTag(StrapiRevalidateTag.VisionMission)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::contact-form-info.contact-form-info') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.ContactFormInfo} ------`
    )
    expireTag(StrapiRevalidateTag.ContactFormInfo)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::home-intro.home-intro') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(`------ Revalidate tag: ${StrapiRevalidateTag.HomeIntro} ------`)
    expireTag(StrapiRevalidateTag.HomeIntro)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::home-highlight.home-highlight') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.HomeHighlight} ------`
    )
    expireTag(StrapiRevalidateTag.HomeHighlight)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::home-subsidiary.home-subsidiary') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.HomeSubsidiary} ------`
    )
    expireTag(StrapiRevalidateTag.HomeSubsidiary)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::services-heading.services-heading') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.ServicesHeading} ------`
    )
    expireTag(StrapiRevalidateTag.ServicesHeading)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::service-item.service-item') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.ServiceItem} ------`
    )
    expireTag(StrapiRevalidateTag.ServiceItem)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::logistic-innovation.logistic-innovation') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.LogisticInnovation} ------`
    )
    expireTag(StrapiRevalidateTag.LogisticInnovation)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::guideline-heading.guideline-heading') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.GuidelineHeading} ------`
    )
    expireTag(StrapiRevalidateTag.GuidelineHeading)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::operation-guideline.operation-guideline') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.OperationGuideline} ------`
    )
    expireTag(StrapiRevalidateTag.OperationGuideline)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::investor-video.investor-video') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.InvestorVideo} ------`
    )
    expireTag(StrapiRevalidateTag.InvestorVideo)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::machinery.machinery') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(`------ Revalidate tag: ${StrapiRevalidateTag.Machinery} ------`)
    expireTag(StrapiRevalidateTag.Machinery)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::investor-activity.investor-activity') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.InvestorActivity} ------`
    )
    expireTag(StrapiRevalidateTag.InvestorActivity)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::set-announcement.set-announcement') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.SetAnnouncement} ------`
    )
    expireTag(StrapiRevalidateTag.SetAnnouncement)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::policy.policy') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(`------ Revalidate tag: ${StrapiRevalidateTag.Policy} ------`)
    expireTag(StrapiRevalidateTag.Policy)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::corporate-governance.corporate-governance') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.CorporateGovernance} ------`
    )
    expireTag(StrapiRevalidateTag.CorporateGovernance)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::published-document.published-document') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.PublishedDocument} ------`
    )
    expireTag(StrapiRevalidateTag.PublishedDocument)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::operating-result.operating-result') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.OperatingResult} ------`
    )
    expireTag(StrapiRevalidateTag.OperatingResult)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::annual-report.annual-report') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.AnnualReport} ------`
    )
    expireTag(StrapiRevalidateTag.AnnualReport)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::financial-info.financial-info') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    console.log(
      `------ Revalidate tag: ${StrapiRevalidateTag.FinancialInfo} ------`
    )
    expireTag(StrapiRevalidateTag.FinancialInfo)

    return NextResponse.json({ ok: true, uid, event, dateResponse: new Date() })
  }

  if (uid === 'api::article.article') {
    if (!event || !DRAFT_PUBLISH_EVENTS.includes(event)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    const type: ArticleEnum | undefined = entry?.type
    const slug: string | undefined = entry?.slug

    // An unfinished draft can be deleted before it has a type or slug
    if (event === 'entry.delete' && (!type || !slug)) {
      return NextResponse.json({ ok: true, skipped: true })
    }

    if (!type || !slug) {
      console.log('Missing entry.type or entry.slug in request body')
      return NextResponse.json(
        { ok: false, message: 'Missing entry.type or entry.slug' },
        { status: 400 }
      )
    }

    if (!ARTICLE_REVALIDATE_TAG[type]) {
      console.warn('Ignoring unknown article type:', type)
      return NextResponse.json({ ok: true, skipped: true })
    }

    // The payload only carries the new type. If an editor moved the article to
    // another category, the old category's list is stale too, so refresh all.
    const tags = Object.values(ARTICLE_REVALIDATE_TAG)
    console.log(`------ Revalidate tags: ${tags.join(', ')} ------`)
    tags.forEach(articleTag => expireTag(articleTag))
    expireTag(`article:${slug}`)

    return NextResponse.json({
      ok: true,
      uid,
      event,
      slug,
      type,
      dateResponse: new Date(),
    })
  }

  // Strapi webhooks fire for every content-type, so anything we don't
  // handle must be acknowledged with a 2xx, never an error.
  console.log('Ignoring unhandled uid:', uid)
  return NextResponse.json({ ok: true, skipped: true })
}
