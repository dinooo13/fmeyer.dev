import type { LabsCollectionItem, TalksCollectionItem } from '@nuxt/content'

export type ConceptSlug = 'review' | 'pipework' | 'keynote'

export const concepts: { slug: ConceptSlug, name: string, idea: string, leads: string, suits: string }[] = [
  {
    slug: 'review',
    name: 'Review',
    idea: 'The site is a document under review. Four claims are highlighted in the opening statement, and the margin holds the evidence for each. Visitors tick claims off as they check them.',
    leads: '“Agents write more code than teams can review.”',
    suits: 'Engineering leaders who want proof before they trust a new way of working.'
  },
  {
    slug: 'pipework',
    name: 'Pipework',
    idea: 'A ticket travels through coloured pipes, like the ones outside the Centre Pompidou. Shut a valve to see what happens without that step, then follow the pipe to where it narrows: review.',
    leads: '“Coding was never the bottleneck. Review is now.”',
    suits: 'Teams who want to know what you would change in their process.'
  },
  {
    slug: 'keynote',
    name: 'Keynote',
    idea: 'The site is your talk. Five lines from your slides fill the screen in the order of an argument, with short speaker notes under each and your portrait up front.',
    leads: '“The agent writes code. You do everything else.”',
    suits: 'Event organisers and companies booking a talk or workshop.'
  }
]

// One request for everything a concept page shows.
export const useConceptData = () => useAsyncData('concepts', async () => {
  const [page, labs, talks] = await Promise.all([
    queryCollection('index').first(),
    queryCollection('labs').all(),
    queryCollection('talks').all()
  ])
  return { page, labs: sortLabs(labs), talks: sortTalks(talks) }
})

type ConceptLink = { label: string, href: string }

export type ConceptEntry = {
  kind: 'labs' | 'speaking'
  title: string
  lead: string
  sections: { heading: string, text?: string, items?: string[] }[]
  facts: { label: string, value: string }[]
  links: ConceptLink[]
}

const withoutEmpty = (facts: { label: string, value?: string }[]) =>
  facts.filter((fact): fact is { label: string, value: string } => Boolean(fact.value))

const resourceLabels: Record<TalkResourceKind, string> = {
  recording: 'Watch the recording',
  slides: 'Open the slides',
  handout: 'Open the handout',
  link: 'Open the link'
}

export const talkLinks = (talk: TalksCollectionItem): ConceptLink[] =>
  resolveTalkResources(talk.resources).map(resource => ({
    label: resource.kind === 'link' ? resource.title : resourceLabels[resource.kind],
    href: resource.href
  }))

// Browsers open the PDF at the given page.
export const slideLink = (talk: TalksCollectionItem, slide: number): ConceptLink | null => {
  const slides = resolveTalkResources(talk.resources).find(resource => resource.kind === 'slides')
  return slides ? { label: `Open slide ${slide}`, href: `${slides.href}#page=${slide}` } : null
}

export const labLinks = (lab: LabsCollectionItem): ConceptLink[] => [
  ...(lab.url ? [{ label: 'Open the project', href: lab.url }] : []),
  ...(lab.repoUrl ? [{ label: 'Read the code', href: lab.repoUrl }] : [])
]

export const labStatusLabels: Record<LabStatus, string> = {
  wip: 'In progress',
  prototype: 'Prototype',
  paused: 'Paused'
}

// In UTC, like the live lab page, so the server and every browser agree.
const formatDay = (value: string | Date) =>
  new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(value))

// content/labs/good-vibes-only.yml still describes the first plugin,
// usage-limits. This follows the project's current README.
const currentLabText: Record<string, Pick<ConceptEntry, 'lead' | 'sections'> & { tags: string[] }> = {
  'good-vibes-only': {
    tags: ['Claude Code', 'Codex', 'Antigravity', 'Agent skills'],
    lead: 'Fourteen workflow skills for Claude Code, Codex and Antigravity. They take an agent\'s work from "done, I think" to merged, deployed and checked live.',
    sections: [
      { heading: 'Challenge', text: 'An agent says it is done long before a change is in production. Someone still has to try it out, get it reviewed, watch the pipeline, merge it and check that the deployment worked.' },
      { heading: 'Approach', text: 'Some skills do one job, others combine them. The verify skill proves a change in the browser, a simulator or the real app. The review-loop skill hands it to fresh reviewers until they approve. The ship-it skill runs both, looks after the pull request, merges, deploys and checks the result live. The fan-out skill does this for several issues at once, after you approve the plans.' },
      { heading: 'What it won\'t do', items: ['It merges only if you ask for it.', 'It shows you comments as drafts before other people see them.'] },
      { heading: 'Limits', items: ['Reviews by models from different providers need T3 Code, an app for running coding agents. Elsewhere, one provider does the review.'] }
    ]
  }
}

export const labTags = (lab: LabsCollectionItem) => currentLabText[slugOf(lab)]?.tags ?? lab.tags

export const toLabEntry = (lab: LabsCollectionItem): ConceptEntry => ({
  kind: 'labs',
  title: lab.title,
  lead: currentLabText[slugOf(lab)]?.lead ?? lab.description,
  sections: currentLabText[slugOf(lab)]?.sections ?? [
    { heading: 'Challenge', text: lab.challenge },
    { heading: 'Approach', text: lab.approach },
    { heading: 'Next steps', items: lab.nextSteps }
  ],
  facts: withoutEmpty([
    { label: 'Status', value: labStatusLabels[lab.status] },
    { label: 'Date', value: formatDay(lab.date) },
    { label: 'Topics', value: labTags(lab).join(', ') },
    { label: 'Note', value: currentLabText[slugOf(lab)] ? undefined : lab.note }
  ]),
  links: labLinks(lab)
})

export const toTalkEntry = (talk: TalksCollectionItem): ConceptEntry => ({
  kind: 'speaking',
  title: talk.title,
  lead: talk.summary,
  sections: [{ heading: talk.format === 'Workshop' || talk.format === 'Online Course' ? 'What you learn' : 'What it covers', text: talk.description }],
  facts: withoutEmpty([
    { label: 'Event', value: talk.event },
    { label: 'Date', value: talkDay(talk) },
    { label: 'Time', value: talk.time },
    { label: 'Place', value: talk.location },
    { label: 'Room', value: talk.room },
    { label: 'Length', value: talk.duration },
    { label: 'Format', value: talk.format },
    { label: 'Level', value: talk.level },
    { label: 'Language', value: talk.language }
  ]),
  links: [
    ...talkLinks(talk),
    ...(talk.url ? [{ label: 'Session page', href: talk.url }] : [])
  ]
})

// "November 5, 2026 · 15:15" carries the time as well; the day is enough in lists.
export const talkDay = (talk: Pick<TalksCollectionItem, 'dateLabel'>) => talk.dateLabel.split(' · ')[0]!

// The last part of a stem, which the copy files use as key.
export const slugOf = (entry: { stem: string }) => entry.stem.split('/').at(-1)!

export const labStem = (slug: string) => `labs/${slug}`
export const talkStem = (slug: string) => `speaking/${slug}`

// Resolves the entry behind /concepts/<concept>/<kind>/<slug>/.
export const useConceptEntry = async () => {
  const route = useRoute()
  const kind = String(route.params.kind)
  const slug = String(route.params.slug)
  const { data } = await useConceptData()

  const entry = computed<ConceptEntry | null>(() => {
    if (kind === 'labs') {
      const lab = data.value?.labs.find(item => item.stem === labStem(slug))
      return lab ? toLabEntry(lab) : null
    }
    const talk = data.value?.talks.find(item => item.stem === talkStem(slug))
    return talk ? toTalkEntry(talk) : null
  })

  if (!entry.value) {
    throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
  }

  return entry as ComputedRef<ConceptEntry>
}

export const useConceptSeo = (title: string) => {
  useSeoMeta({ title, robots: 'noindex, nofollow' })
}

// "Fabian Meyer" profile links without the mail link, which each concept
// presents on its own.
export const useProfiles = () => {
  const { footer, global } = useAppConfig()
  return {
    email: global.email,
    profiles: footer.links
      .filter(link => !link.to.startsWith('mailto:'))
      .map(link => ({ href: link.to, label: link.to.includes('github') ? 'GitHub' : 'LinkedIn' }))
  }
}
