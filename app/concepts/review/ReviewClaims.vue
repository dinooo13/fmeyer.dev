<script setup lang="ts">
import type { IndexCollectionItem, LabsCollectionItem, TalksCollectionItem } from '@nuxt/content'
import type { Claim } from './copy'
import { labLinks, labStem, slideLink, talkStem } from '../shared'
import { claims, statement } from './copy'

const props = defineProps<{
  page: IndexCollectionItem
  labs: LabsCollectionItem[]
  talks: TalksCollectionItem[]
}>()

// The statement, cut into plain text and claims.
const parts = (() => {
  const result: { text: string, claim?: Claim }[] = []
  let rest = statement
  for (const claim of claims) {
    const start = rest.indexOf(claim.phrase)
    if (start < 0) continue
    result.push({ text: rest.slice(0, start) }, { text: claim.phrase, claim })
    rest = rest.slice(start + claim.phrase.length)
  }
  return [...result, { text: rest }]
})()

const evidence = computed(() => claims.map((claim) => {
  const { source } = claim
  if ('lab' in source) {
    const lab = props.labs.find(item => item.stem === labStem(source.lab))
    return { ...claim, links: lab ? labLinks(lab) : [] }
  }
  const talk = props.talks.find(item => item.stem === talkStem(source.talk))
  const slide = talk && slideLink(talk, source.slide)
  return { ...claim, links: slide ? [slide] : [] }
}))

const active = ref(claims[0]?.id)
const checked = ref<string[]>([])

const status = computed(() => {
  const total = claims.length
  if (!checked.value.length) return `${total} claims, each with its evidence`
  if (checked.value.length === total) return `All ${total} claims checked. Your verdict?`
  return `${checked.value.length} of ${total} claims checked`
})

// A line from the active claim to its evidence, as a reviewer would draw it.
const root = useTemplateRef<HTMLElement>('root')
const line = ref('')

const draw = () => {
  line.value = ''
  const origin = root.value?.getBoundingClientRect()
  const from = root.value?.querySelector(`[data-claim="${active.value}"]`)?.getClientRects()
  const to = root.value?.querySelector(`#evidence-${active.value}`)?.getBoundingClientRect()
  const last = from?.[from.length - 1]
  if (!origin || !last || !to || to.left < last.right) return

  const startX = last.right - origin.left
  // The underside of the highlighter stroke, which ends at 86% of the line.
  const startY = last.top + last.height * 0.86 - origin.top
  const endX = to.left - origin.left
  const endY = to.top - origin.top + 30
  const turn = root.value!.querySelector('.aside')!.getBoundingClientRect().left - origin.left
  line.value = `M${startX} ${startY}H${turn - 14}L${turn} ${endY}H${endX}`
}

let observer: ResizeObserver | undefined
onMounted(() => {
  observer = new ResizeObserver(draw)
  observer.observe(root.value!)
  document.fonts.ready.then(draw)
})
onBeforeUnmount(() => observer?.disconnect())
watch(active, draw, { flush: 'post' })
</script>

<template>
  <section
    ref="root"
    class="row claims"
    aria-label="Introduction"
  >
    <div class="statement">
      <div class="author">
        <NuxtImg
          src="/profile/fabian-meyer-portrait.jpg"
          alt=""
          width="72"
          height="72"
          sizes="72px"
          densities="x1 x2"
          fit="cover"
          loading="eager"
          fetchpriority="high"
        />
        <div>
          <h1>{{ page.hero.name }}</h1>
          <p>{{ page.hero.role }}, {{ page.hero.location }}</p>
        </div>
      </div>

      <p class="serif intro">
        <template
          v-for="(part, index) in parts"
          :key="index"
        >
          <a
            v-if="part.claim"
            :href="`#evidence-${part.claim.id}`"
            :data-claim="part.claim.id"
            :class="{ active: active === part.claim.id, checked: checked.includes(part.claim.id) }"
            @click="active = part.claim.id"
            @focus="active = part.claim.id"
            @pointerenter="active = part.claim.id"
          >{{ part.text }}</a>
          <template v-else>
            {{ part.text }}
          </template>
        </template>
      </p>
    </div>

    <div class="aside">
      <p
        class="status"
        role="status"
      >
        {{ status }}
      </p>
      <ul aria-label="Evidence">
        <li
          v-for="claim in evidence"
          :id="`evidence-${claim.id}`"
          :key="claim.id"
          :class="{ active: active === claim.id }"
          @pointerenter="active = claim.id"
          @focusin="active = claim.id"
        >
          <h2><span class="sr-only">Evidence for “{{ claim.phrase }}”: </span>{{ claim.title }}</h2>
          <label>
            <input
              v-model="checked"
              type="checkbox"
              :value="claim.id"
            >
            Checked<span class="sr-only">: {{ claim.phrase }}</span>
          </label>
          <p>{{ claim.evidence }}</p>
          <p class="links">
            <a
              v-for="link in claim.links"
              :key="link.href"
              :href="link.href"
            >{{ link.label }}<span class="sr-only"> as evidence for “{{ claim.phrase }}”</span></a>
          </p>
        </li>
      </ul>
    </div>

    <svg
      v-if="line"
      class="line"
      aria-hidden="true"
    >
      <path :d="line" />
    </svg>
  </section>
</template>

<style scoped>
.claims {
  position: relative;
}

.statement {
  padding-block: clamp(36px, 5vw, 72px) clamp(48px, 6vw, 88px);
}

.author {
  display: flex;
  align-items: center;
  gap: 18px;
}

.author img {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  object-fit: cover;
}

.author h1 {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.2;
}

.author p {
  color: var(--soft);
}

.intro {
  max-width: 24em;
  margin-top: clamp(32px, 4vw, 56px);
  font-size: clamp(1.625rem, 3vw, 2.75rem);
  font-weight: 500;
  line-height: 1.42;
  letter-spacing: -0.01em;
  text-wrap: pretty;
}

.intro a {
  --stroke: var(--mark);

  padding-inline: 0.12em;
  margin-inline: -0.12em;
  /* Narrower than the line box, so a stroke never covers the line above. */
  background: linear-gradient(transparent 20%, var(--stroke) 20% 86%, transparent 86%);
  text-decoration: none;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}

.intro a.active {
  --stroke: var(--mark-strong);
}

.intro a.checked {
  --stroke: var(--checked);
}

.aside {
  padding-block: clamp(28px, 3.4vw, 48px);
}

.status {
  font-weight: 600;
}

.aside ul {
  display: grid;
  gap: 10px;
  margin-top: 16px;
}

.aside li {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 4px 16px;
  scroll-margin-top: 24px;
  padding: 14px 18px 10px;
  border: 1.5px solid transparent;
  background: var(--paper);
}

.aside li.active {
  border-color: var(--line);
}

.aside h2 {
  font-family: inherit;
  font-weight: 700;
  line-height: 1.3;
}

.aside li p {
  grid-column: 1 / -1;
  font-size: 1rem;
  line-height: 1.45;
  color: var(--soft);
}

.aside li .links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 18px;
  color: var(--ink);
}

.links a {
  padding-block: 6px;
}

.aside label {
  display: inline-flex;
  align-items: center;
  align-self: start;
  gap: 8px;
  min-height: 24px;
  font-size: 1rem;
  line-height: 1.3;
  cursor: pointer;
}

.aside input {
  width: 18px;
  height: 18px;
  accent-color: #0d7a48;
}

.claims > .line {
  position: absolute;
  inset: 0;
  display: none;
  width: 100%;
  height: 100%;
  padding: 0;
  overflow: visible;
  pointer-events: none;
}

.line path {
  fill: none;
  stroke: var(--line);
  stroke-width: 2;
}

@media (min-width: 960px) {
  .claims > .line {
    display: block;
  }
}
</style>
