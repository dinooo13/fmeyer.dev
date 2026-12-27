// The text of the Pipework concept.

export const hero = {
  title: 'Coding was never the bottleneck. Review is now.',
  text: 'Agents write code fast, but tickets still wait for specs, pipelines and deployments. I connect agents to those steps, and show teams how to size each change so that reviewers can keep up.'
}

// The four building blocks come from "Onboarding Your Agent". What happens
// without each one is written for this concept.
export const blocks = [
  { name: 'Specification', missing: 'The ticket leaves questions open, and without a spec the agent could only guess the answers.' },
  { name: 'Implementation', missing: 'The spec is ready, and an engineer still writes every line by hand.' },
  { name: 'Tools', missing: 'The code is written, but the agent can\'t open a merge request or deploy it. You do that.' },
  { name: 'Verification', missing: 'The code is there, but nobody has checked that it works. It isn\'t ready for a reviewer.' }
]

export const allOpen = {
  title: 'A verified change arrives for review.',
  text: 'All four valves are open. Shut one to see where the ticket gets stuck.'
}

// Slides 4 and 11 to 14, Agentic Conf Hamburg 2026.
export const process = {
  title: 'Where a ticket gets stuck',
  intro: 'Six steps an engineer does by hand, and what the agent does once it has your tools and knows your process. This is how we set it up at eventim.',
  steps: [
    { before: 'You turn the ticket into a plan.', after: 'The agent reads the ticket and the code, asks about what is unclear and writes a spec for you to check.' },
    { before: 'You test the code yourself.', after: 'The agent writes a failing test first, then code until it passes, and commits each task.' },
    { before: 'You open a merge request and assign reviewers.', after: 'The agent opens a draft, compares it with the spec and has a fresh agent review it.' },
    { before: 'You babysit the pipeline.', after: 'The agent watches the pipeline, fixes what fails and pushes again until it passes. Then it marks the merge request ready for you.' },
    { before: 'You deploy the change for QA.', after: 'The agent asks where to deploy, starts the deployment and looks into it if it fails.' },
    { before: 'You click through the feature.', after: 'The agent runs the scenarios in a browser and adds screenshots to the ticket.' }
  ],
  people: 'People still review the code and do the final QA.'
}

// Slides 8, 9 and 11, code.talks 2026.
export const review = {
  title: 'Then the bottleneck moved to review',
  wide: 'What agents write',
  narrow: 'What people can review',
  why: 'Once agents take over the steps around the code, changes arrive faster than people can read them. Skipping the review saves time today, but your team loses track of how its own system works.',
  budget: 'So I start at the narrow end, with a merge request budget: how many changed lines and files can one person review at once? Generated files don\'t count. Issues are cut to fit before an agent writes any code.'
}

export const labs: { title: string, items: Record<string, string> } = {
  title: 'Three blockages I cleared for myself',
  items: {
    'pladder': 'Typing long prompts is slow. With Pladder I hold a key and speak, and the text is there a median of 0.195 seconds after I let go, measured on an M1.',
    'habit-tracker': 'Someone has to pass an issue on from step to step. Here seven scheduled agents do it, and wait for a person to approve the plan and the merge.',
    'good-vibes-only': 'After the code is written, someone has to look after the pull request until it is live. Fourteen skills let the agent do that: try it out, get it reviewed, watch the pipeline, merge, deploy and check it live.'
  }
}

export const talks: Record<string, string> = {
  'spec-driven-development-online-course': 'A spec, code and verify workflow in four hours, connected to Jira, GitLab and GitHub.',
  'onboarding-your-agent-code-talks': 'Checks an agent can run, merge request budgets and retros, for teams whose reviewers can\'t keep up.',
  'spec-code-verify': 'Build your own workflow in a day and run a real task through it.',
  'spec-driven-development-in-practice': 'Why our first spec workflow at eventim was too rigid, and the shared skills we replaced it with.',
  'onboarding-your-agent': 'The first version of this pipe: how we connected an agent to Jira, GitLab and staging at eventim.'
}

// By job title in content/index.yml.
export const experience: Record<string, string> = {
  'Staff Agentic Engineer': 'In the Human Agentic Lab, I shape how teams work with agents. I also work on the ONLINE PLUS shop.',
  'Chapter Lead Vue | Sales & Settlement': 'I looked after standards, tooling and developer experience for the Vue chapter while working on the product.',
  'Software Development Expert': 'I built features across the stack, led the Tixx online shop technically from January 2026 and helped teams bring agents into their delivery work.',
  'Software Developer': 'I worked on client projects after finishing my apprenticeship.',
  'Ausbildung Fachinformatiker für Anwendungsentwicklung': 'I trained as a software developer through practical application development.'
}

export const contact = {
  title: 'Where do your tickets get stuck?',
  text: 'Write to me about a talk, a workshop or an internal session for your team.'
}
