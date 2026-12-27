// The text of the Review concept. Slide numbers refer to the published PDFs.

type Source = { talk: string, slide: number } | { lab: string }
export type Claim = { id: string, phrase: string, title: string, evidence: string, source: Source }

export const statement = 'Agents write more code than teams can review. I show teams how to onboard agents like new engineers and set a budget for every merge request. I also publish the skills that check my agents\' work, and run scheduled agents on a live app. Each highlighted claim has its evidence.'

export const claims: Claim[] = [
  {
    id: 'onboard',
    phrase: 'onboard agents like new engineers',
    title: 'Slide 7, Agentic Conf Hamburg 2026',
    evidence: 'At eventim, the agent started with what a new engineer got on day one: GitLab, Jira, deployment and process instructions, and a person to pair with.',
    source: { talk: 'onboarding-your-agent', slide: 7 }
  },
  {
    id: 'budget',
    phrase: 'set a budget for every merge request',
    title: 'Slide 9, code.talks 2026',
    evidence: '"We started from the end: how much code can we review at once?" The answer limits the lines and files in a merge request, and issues are cut to fit.',
    source: { talk: 'onboarding-your-agent-code-talks', slide: 9 }
  },
  {
    id: 'skills',
    phrase: 'publish the skills that check my agents\' work',
    title: 'Good Vibes Only',
    evidence: 'Fourteen open-source skills. The one called ship-it has an agent try its change in the real app and hand it to fresh reviewers before the pull request opens.',
    source: { lab: 'good-vibes-only' }
  },
  {
    id: 'app',
    phrase: 'run scheduled agents on a live app',
    title: 'Habit Tracker',
    evidence: 'Seven agents take each issue from plan to a reviewed and tested pull request. A person approves the plan and the merge.',
    source: { lab: 'habit-tracker' }
  }
]

// Based on slides 9, 10, 13 and 16, code.talks 2026. The checks are
// written for this page.
export const changes = {
  title: 'What I would change first in your team',
  intro: 'Four steps, and a test for each one.',
  margin: 'How to check that it worked',
  items: [
    {
      title: 'Agree on the shapes',
      text: 'Tickets, plans and merge requests get one format each. A ticket says when it is done. A merge request shows the problem, the solution, the evidence and the risk, including how hard it is to revert.',
      check: 'Open five recent merge requests at random. A reviewer can explain each change, and how to revert it, before reading the diff.'
    },
    {
      title: 'Enforce one convention',
      text: 'Take one thing that went wrong in your last review and turn it into a lint rule or a test.',
      check: 'Make the same mistake on a test branch. The pipeline stops it before a reviewer sees it.'
    },
    {
      title: 'Set a merge request budget',
      text: 'Decide how many changed lines and files one person can review at once, and cut issues to fit. Generated files don\'t count.',
      check: 'Look at your last ten merge requests. All of them are within the budget, and a reviewer got through each one in a single sitting.'
    },
    {
      title: 'Learn from mistakes',
      text: 'Before the next retro, one person goes through merge requests and reviews with the agent and collects what went wrong. The team decides what to change.',
      check: 'Compare two retros. What went wrong in the first has a check, a rule or a better skill by the second, and has stopped coming up in review.'
    }
  ]
}

export const talks: Record<string, string> = {
  'spec-driven-development-online-course': 'Loose prompting doesn\'t hold up in real projects. Writing a spec first and verifying the code against it does.',
  'onboarding-your-agent-code-talks': 'Better models made code review the new bottleneck. Checks the agent can run and a budget for each merge request keep review manageable.',
  'spec-code-verify': 'One day is enough to build a working spec, code and verify workflow in your own repository, and to try it on a real task.',
  'spec-driven-development-in-practice': 'Ready-made frameworks didn\'t fit the repositories and deployments at eventim, and our own first one was too rigid. A small set of shared skills worked.',
  'onboarding-your-agent': 'In large companies, writing code was never the bottleneck. An agent helps once it has access to the process around the code.'
}

export const labs: Record<string, { shows: string, open: string }> = {
  'pladder': {
    shows: 'Dictation can be fast without sending your voice anywhere. On an M1, text appears a median of 0.195 seconds after you let go of the key, and every change to that path ships with a benchmark.',
    open: 'The optional model that turns "wait, no, Friday" into "Friday" is still experimental.'
  },
  'habit-tracker': {
    shows: 'Agents can build and maintain an app on a schedule and keep up its engineering standards. The unit tests, browser tests and architecture decisions are all in the repository.',
    open: 'Other repositories can\'t run the same set of agents yet.'
  },
  'good-vibes-only': {
    shows: 'Good review habits can be written down once and reused in Claude Code, Codex and Antigravity. An evaluation suite tests whether agents pick the right skill and respect its limits.',
    open: 'Reviews by models from different providers need T3 Code, an app for running coding agents. Elsewhere, one provider does the review.'
  }
}

// By job title in content/index.yml.
export const history: Record<string, string> = {
  'Staff Agentic Engineer': 'I work on tooling and workflows that make it easier for teams to work with agents, in the Human Agentic Lab. I also work on ONLINE PLUS, the shop for trade professionals.',
  'Chapter Lead Vue | Sales & Settlement': 'I led the Vue chapter: standards, tooling and coaching, alongside product work.',
  'Software Development Expert': 'I built product features across the stack, was tech lead for the Tixx online shop from January 2026, and mentored teams in working with agents.',
  'Software Developer': 'I built software for clients, across the stack.',
  'Ausbildung Fachinformatiker für Anwendungsentwicklung': 'I trained as a software developer in a two-year apprenticeship.'
}

export const contact = {
  title: 'Which claim would you question?',
  text: 'Write to me and we\'ll go through it. I also give talks, workshops and internal sessions.'
}
