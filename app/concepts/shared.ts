import type { LabsCollectionItem, TalksCollectionItem } from '@nuxt/content'

export type ConceptSlug = 'review' | 'pipework' | 'keynote'

export const concepts: { slug: ConceptSlug, name: string, idea: string, leads: string, suits: string }[] = [
  {
    slug: 'review',
    name: 'Review',
    idea: 'The site is a document under review. Four claims in the introduction are highlighted, and the margin holds the evidence for each. Visitors tick claims off as they check them.',
    leads: 'Your argument that engineers should review outcomes.',
    suits: 'Engineering leaders deciding whether your approach holds up.'
  },
  {
    slug: 'pipework',
    name: 'Pipework',
    idea: 'The delivery process is on the outside of the building, like the coloured pipes on the Centre Pompidou. A ticket travels through your four building blocks, and closing a valve shows what fails without it.',
    leads: 'Your argument that the friction sits in the process.',
    suits: 'Teams who want to understand what you build.'
  },
  {
    slug: 'keynote',
    name: 'Keynote',
    idea: 'The site is your talk. Lines from your talk abstracts and your introduction fill the slides, with the details below as speaker notes and your portrait up front.',
    leads: 'You, as the person who brings others along.',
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

export type ConceptLink = { label: string, href: string }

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

export const toLabEntry = (lab: LabsCollectionItem): ConceptEntry => ({
  kind: 'labs',
  title: lab.title,
  lead: lab.description,
  sections: [
    { heading: 'Challenge', text: lab.challenge },
    { heading: 'Approach', text: lab.approach },
    { heading: 'Next steps', items: lab.nextSteps }
  ],
  facts: withoutEmpty([
    { label: 'Status', value: labStatusLabels[lab.status] },
    { label: 'Date', value: formatDay(lab.date) },
    { label: 'Topics', value: lab.tags.join(', ') },
    { label: 'Note', value: lab.note }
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
