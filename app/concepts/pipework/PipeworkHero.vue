<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'
import type { Point } from './geometry'
import PipeworkDiagram from './PipeworkDiagram.vue'

const props = defineProps<{ page: IndexCollectionItem }>()

// The four building blocks come from "Onboarding Your Agent". What fails without
// each one is written for this concept, not taken from the talk.
const blocks = [
  { name: 'Specification', missing: 'The agent has a ticket but no spec to follow, so it guesses.' },
  { name: 'Implementation', missing: 'The spec is ready, and no agent is set up to build it.' },
  { name: 'Tools', missing: 'The agent can write code, but it can\'t run a pipeline or open a merge request.' },
  { name: 'Verification', missing: 'The code exists, but nobody can tell whether it works.' }
]
const names = blocks.map(block => block.name)

const route = (sections: Point[][]) => {
  const points = sections.flat()
  // Joints sit on straight runs; the route only needs its ends and elbows.
  return points.filter((point, index) => {
    const before = points[index - 1]
    const after = points[index + 1]
    if (!before || !after) return true
    return !(before[0] === point[0] && point[0] === after[0]) && !(before[1] === point[1] && point[1] === after[1])
  })
}

const wideSections: Point[][] = [
  [[-900, 424], [300, 424]],
  [[300, 424], [440, 424], [440, 524], [700, 524]],
  [[700, 524], [830, 524], [830, 110], [950, 110]],
  [[950, 110], [1110, 110], [1110, 620]]
]
const wide = {
  width: 1280,
  height: 620,
  route: route(wideSections),
  sections: wideSections,
  valves: [
    { at: [190, 424] as Point, label: [0, 72] as Point, anchor: 'middle' as const },
    { at: [580, 524] as Point, label: [0, -84] as Point, anchor: 'middle' as const },
    { at: [830, 310] as Point, label: [56, -4] as Point, anchor: 'start' as const },
    { at: [1110, 380] as Point, label: [-56, -4] as Point, anchor: 'end' as const }
  ],
  ticket: [54, 386] as Point
}

const tallSections: Point[][] = [
  [[60, 22], [60, 170]],
  [[60, 170], [60, 250], [250, 250]],
  [[250, 250], [310, 250], [310, 440]],
  [[310, 440], [310, 510], [60, 510], [60, 640]]
]
const tall = {
  width: 370,
  height: 640,
  route: route(tallSections),
  sections: tallSections,
  valves: [
    { at: [60, 100] as Point, label: [54, -2] as Point, anchor: 'start' as const },
    { at: [168, 250] as Point, label: [-54, -78] as Point, anchor: 'start' as const },
    { at: [310, 350] as Point, label: [-54, -2] as Point, anchor: 'end' as const },
    { at: [185, 510] as Point, label: [0, 68] as Point, anchor: 'middle' as const }
  ],
  ticket: [96, 30] as Point
}

const shut = ref(blocks.map(() => false))
const shutAt = computed(() => shut.value.indexOf(true))
const run = ref(0)

const toggle = (index: number) => {
  shut.value[index] = !shut.value[index]
  run.value++
}

const outcome = computed(() => shutAt.value < 0
  ? { title: 'The result arrives, ready for an engineer to review.', text: 'All four building blocks are open. Shut a valve to see what fails without it.' }
  : { title: `Stuck at the ${blocks[shutAt.value]!.name} valve.`, text: blocks[shutAt.value]!.missing })

const lead = computed(() => props.page.hero.intro.match(/^.+?[.!?](?=\s|$)/)?.[0] ?? props.page.hero.intro)
const rest = computed(() => props.page.hero.intro.slice(lead.value.length).trim())
</script>

<template>
  <section
    class="hero"
    aria-label="Introduction"
  >
    <div class="stage">
      <div class="text">
        <h1>{{ page.hero.name }}</h1>
        <p class="role">
          {{ page.hero.role }}, {{ page.hero.location }}
        </p>
        <p class="lead">
          {{ lead }}
        </p>
      </div>
      <div
        role="group"
        aria-label="How a ticket becomes a reviewed result"
      >
        <PipeworkDiagram
          class="wide"
          :plan="wide"
          :names
          :shut
          :shut-at="shutAt"
          :run
          @toggle="toggle"
        />
        <PipeworkDiagram
          class="tall"
          :plan="tall"
          :names
          :shut
          :shut-at="shutAt"
          :run
          @toggle="toggle"
        />
      </div>
    </div>
    <div class="outcome">
      <div role="status">
        <p class="title">
          {{ outcome.title }}
        </p>
        <p>{{ outcome.text }}</p>
      </div>
      <p class="rest">
        {{ rest }}
      </p>
    </div>
  </section>
</template>

<style scoped>
/* The first pipe runs in from beyond the left edge on any screen width. */
.hero {
  overflow: clip;
}

.stage {
  position: relative;
  max-width: 1440px;
  margin-inline: auto;
}

.text {
  padding: 28px var(--gutter) 24px;
}

h1 {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.2;
}

.role {
  font-size: 1.125rem;
}

.lead {
  max-width: 13em;
  margin-top: 28px;
  font-size: clamp(2.5rem, 4.9vw, 4.5rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.02em;
  text-wrap: balance;
}

.wide {
  display: none;
}

.tall {
  max-width: 460px;
}

.outcome {
  position: relative;
  display: grid;
  gap: 20px 64px;
  padding: 32px max(var(--gutter), calc(50vw - 720px + var(--gutter)));
  border-top: 8px solid var(--ink);
  background: var(--panel);
}

.title {
  max-width: 22em;
  font-size: clamp(1.5rem, 2.4vw, 2rem);
  font-weight: 700;
  line-height: 1.15;
}

.title + p {
  max-width: 48ch;
  margin-top: 8px;
}

.rest {
  max-width: 56ch;
}

@media (min-width: 900px) {
  .text {
    position: absolute;
    z-index: 1;
    top: 0;
    left: 0;
    width: 62%;
    padding-top: clamp(20px, 3vw, 48px);
    pointer-events: none;
  }

  .text > * {
    pointer-events: auto;
  }

  .wide {
    display: block;
  }

  .tall {
    display: none;
  }

  .outcome {
    grid-template-columns: 1.1fr 1fr;
    padding-block: 40px;
  }
}
</style>
