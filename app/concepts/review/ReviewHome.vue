<script setup lang="ts">
import { labLinks, labStatusLabels, labStem, talkDay, talkLinks, talkStem, useConceptData, useConceptSeo, useProfiles } from '../shared'
import ReviewClaims from './ReviewClaims.vue'

const { data } = await useConceptData()
const { email, profiles } = useProfiles()

useConceptSeo('Review concept')

// The labs and talks that back up each focus area, by its title in index.yml.
const backing: Record<string, string[]> = {
  'Agentic engineering transformation': [talkStem('onboarding-your-agent-code-talks'), talkStem('onboarding-your-agent')],
  'Agent-ready tooling and workflows': [labStem('habit-tracker'), labStem('good-vibes-only')],
  'Enablement and coaching': [talkStem('spec-code-verify'), talkStem('spec-driven-development-online-course')]
}

const focus = computed(() => data.value?.page?.focus.items.map((item) => {
  const stems = backing[item.title] ?? []
  const talks = data.value!.talks.filter(talk => stems.includes(talk.stem))
    .map(talk => ({ title: talk.title.split(': ')[0]!, detail: `${talk.format}, ${talk.event}`, to: `/concepts/review${getTalkPath(talk)}` }))
  const labs = data.value!.labs.filter(lab => stems.includes(lab.stem))
    .map(lab => ({ title: lab.title, detail: lab.tags.join(', '), to: `/concepts/review${getLabPath(lab)}` }))
  return { ...item, sources: [...talks, ...labs] }
}) ?? [])

const events = computed(() => [...new Set(data.value?.talks.map(talk => talk.event))])
</script>

<template>
  <div v-if="data?.page">
    <ReviewClaims
      :page="data.page"
      :labs="data.labs"
      :talks="data.talks"
    />

    <section
      class="block"
      aria-labelledby="review-focus"
    >
      <div class="row head">
        <h2 id="review-focus">
          {{ data.page.focus.description }}
        </h2>
        <div class="aside" />
      </div>
      <ul>
        <li
          v-for="item in focus"
          :key="item.title"
          class="row item"
        >
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </div>
          <div class="aside">
            <ul
              v-if="item.sources.length"
              class="sources"
            >
              <li
                v-for="source in item.sources"
                :key="source.to"
              >
                <NuxtLink
                  :to="source.to"
                  class="source"
                >{{ source.title }}</NuxtLink>
                <p>{{ source.detail }}</p>
              </li>
            </ul>
            <template v-else-if="item.title === 'Speaking and sharing'">
              <p class="source">
                Where I have spoken so far
              </p>
              <p>{{ events.join(', ') }}</p>
            </template>
          </div>
        </li>
      </ul>
    </section>

    <section
      id="talks"
      class="block"
      aria-labelledby="review-talks"
    >
      <div class="row head">
        <h2 id="review-talks">
          Talks and workshops
        </h2>
        <div class="aside" />
      </div>
      <ul>
        <li
          v-for="talk in data.talks"
          :key="talk.stem"
          class="row item"
        >
          <div>
            <h3>
              <NuxtLink :to="`/concepts/review${getTalkPath(talk)}`">{{ talk.title }}</NuxtLink>
            </h3>
            <p>{{ talk.summary }}</p>
          </div>
          <div class="aside">
            <p class="source">
              {{ talk.event }}
            </p>
            <p>{{ talk.format }}, {{ talkDay(talk) }}</p>
            <p
              v-if="talk.resources?.length"
              class="links"
            >
              <a
                v-for="link in talkLinks(talk)"
                :key="link.href"
                :href="link.href"
              >{{ link.label }}<span class="sr-only"> for {{ talk.title }}</span></a>
            </p>
          </div>
        </li>
      </ul>
    </section>

    <section
      id="labs"
      class="block"
      aria-labelledby="review-labs"
    >
      <div class="row head">
        <h2 id="review-labs">
          Labs
        </h2>
        <div class="aside" />
      </div>
      <ul>
        <li
          v-for="lab in data.labs"
          :key="lab.stem"
          class="row item"
        >
          <div>
            <h3>
              <NuxtLink :to="`/concepts/review${getLabPath(lab)}`">{{ lab.title }}</NuxtLink>
            </h3>
            <p>{{ lab.description }}</p>
          </div>
          <div class="aside">
            <p class="source">
              {{ labStatusLabels[lab.status] }}
            </p>
            <p>{{ lab.tags.join(', ') }}</p>
            <p class="links">
              <a
                v-for="link in labLinks(lab)"
                :key="link.href"
                :href="link.href"
              >{{ link.label }}<span class="sr-only"> for {{ lab.title }}</span></a>
            </p>
          </div>
        </li>
      </ul>
    </section>

    <section
      id="history"
      class="block"
      aria-labelledby="review-history"
    >
      <div class="row head">
        <h2 id="review-history">
          Work history
        </h2>
        <div class="aside" />
      </div>
      <ol>
        <li
          v-for="role in data.page.experience.items"
          :key="`${role.title}-${role.period}`"
          class="row item"
        >
          <div>
            <h3>{{ role.title }}</h3>
            <ul class="highlights">
              <li
                v-for="highlight in role.highlights"
                :key="highlight"
              >
                {{ highlight }}
              </li>
            </ul>
          </div>
          <div class="aside">
            <p class="source">
              {{ role.organization }}
            </p>
            <p>{{ role.period.replace(' - ', ' to ') }}</p>
          </div>
        </li>
      </ol>
    </section>

    <footer
      id="contact"
      class="row contact"
    >
      <div>
        <h2>Found a claim you want to question?</h2>
        <p>Write to me about a talk, a workshop, or an internal session.</p>
        <a
          class="serif mail"
          :href="`mailto:${email}`"
        >{{ email }}</a>
      </div>
      <div class="aside">
        <nav aria-label="Profiles">
          <ul>
            <li
              v-for="profile in profiles"
              :key="profile.href"
            >
              <a :href="profile.href">{{ profile.label }}</a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.block {
  border-top: 1px solid var(--rule);
}

.head > * {
  padding-block: clamp(48px, 6vw, 80px) 12px;
}

.head h2 {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 700;
  line-height: 1.15;
}

.item > * {
  padding-block: 26px;
}

.item h3 {
  max-width: 28em;
  font-size: 1.375rem;
  font-weight: 600;
  line-height: 1.3;
}

.item > div:first-child > p,
.highlights {
  max-width: 68ch;
  margin-top: 8px;
  color: var(--soft);
}

.highlights {
  padding-left: 1.1em;
  list-style: disc;
}

.item:last-child > * {
  padding-bottom: clamp(48px, 6vw, 80px);
}

.source {
  font-weight: 700;
}

.sources {
  display: grid;
  gap: 12px;
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 18px;
}

.links a {
  padding-block: 6px;
}

.contact {
  border-top: 1px solid var(--rule);
}

.contact > * {
  padding-block: clamp(56px, 7vw, 104px);
}

.contact h2 {
  max-width: 16em;
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 700;
  line-height: 1.15;
}

.contact p {
  margin-top: 12px;
  color: var(--soft);
}

.mail {
  display: inline-block;
  margin-top: 28px;
  padding: 0.1em 0.25em;
  background: var(--mark);
  font-size: clamp(1.5rem, 3.4vw, 2.75rem);
  font-weight: 600;
}

.contact nav a {
  display: inline-block;
  padding-block: 6px;
}

@media (max-width: 959px) {
  .head > .aside {
    display: none;
  }

  .item > .aside {
    padding-block: 16px;
  }

  .item > div:first-child {
    padding-bottom: 18px;
  }
}
</style>
