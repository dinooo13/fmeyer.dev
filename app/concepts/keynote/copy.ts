// The text of the Keynote concept. Every slide line is copied word for word
// from the slide named with it.

export type Slide = {
  line: string
  talk: string
  slide: number
  colour: 'plum' | 'rose' | 'lead'
  notes: string[]
}

export const opening = {
  line: 'The agent writes code. You do everything else.',
  talk: 'onboarding-your-agent',
  slide: 4
}

export const intro = 'I give talks and workshops about coding agents in large companies, in English or German. They run from a 20-minute keynote to a full day of building a workflow in your own repository.'

export const openingNotes = 'At eventim, agents gave us faster code and little impact. An engineer still read the ticket, opened the merge request, babysat the pipeline and deployed for QA. So we onboarded the agent like a new colleague: access to our tools, and our process written down.'

export const slides: Slide[] = [
  {
    line: 'What you leave open, the agent fills in.',
    talk: 'onboarding-your-agent-code-talks',
    slide: 7,
    colour: 'plum',
    notes: [
      'Clear writing matters more with agents.',
      'I settle decisions early and write them down, in the ticket, the plan or the prompt. If I say exactly what I mean, I get just that. If I stay vague, I get a guess.'
    ]
  },
  {
    line: 'If it isn\'t enforced, it\'s just a suggestion.',
    talk: 'onboarding-your-agent-code-talks',
    slide: 6,
    colour: 'rose',
    notes: [
      'If a rule matters, a machine should check it.',
      'A layer rule becomes an architecture test, a convention a lint rule, a user flow a UI test. For everything else, let the agent open the app and try it out.'
    ]
  },
  {
    line: 'Code review is the new bottleneck.',
    talk: 'onboarding-your-agent-code-talks',
    slide: 8,
    colour: 'plum',
    notes: [
      'Agents multiply the code. Understanding it is still brain work.',
      'So we started from the end, with a merge request budget. How much code can one person review at once? That decides how big an issue can be.'
    ]
  },
  {
    line: 'You own the verification and the understanding.',
    talk: 'onboarding-your-agent-code-talks',
    slide: 17,
    colour: 'lead',
    notes: [
      'An agent wrote it. You still answer for it.',
      'Let the agent prove that a change works, and then read it anyway. That is how you keep a feel for how everything fits together. Skip it, and sooner or later you lose control.'
    ]
  }
]

export const talks: { title: string, items: Record<string, string> } = {
  title: 'Talks and workshops',
  items: {
    'spec-driven-development-online-course': 'Four-hour online course, in German. Classic prompting against a structured workflow, with live demos of both.',
    'onboarding-your-agent-code-talks': '20-minute keynote, in English. How to keep review manageable when agents write most of the code.',
    'spec-code-verify': 'Full-day online workshop, in German. Everyone builds a workflow in their own repository and tries it on a real task.',
    'spec-driven-development-in-practice': '45-minute online talk, in German. How we worked with specs at eventim, including what went wrong.',
    'onboarding-your-agent': '25-minute talk, in English. How we onboarded an agent at eventim, from reading the Jira ticket to QA.'
  }
}

export const labs: { title: string, items: Record<string, string> } = {
  title: 'Where I try this out',
  items: {
    'pladder': 'Dictation for the Mac, made for talking to coding agents. Your voice never leaves the machine.',
    'habit-tracker': 'An app built by seven agents that run on a schedule. They stop for my approval before they start coding and before anything is merged.',
    'good-vibes-only': 'Fourteen skills that take an agent\'s work from "done, I think" to merged, deployed and checked live.'
  }
}

// The German job title in content/index.yml, for an English-speaking audience.
export const roles: Record<string, string> = {
  'Ausbildung Fachinformatiker für Anwendungsentwicklung': 'Apprentice software developer'
}

export const contact = {
  title: 'Let\'s talk.',
  text: 'Tell me the date, the audience, and whether you want a talk or a workshop.'
}
