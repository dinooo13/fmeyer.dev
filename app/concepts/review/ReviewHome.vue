<script setup lang="ts">
import { labLinks, labStatusLabels, labTags, slugOf, talkDay, talkLinks, useConceptData, useConceptSeo } from '../shared'
import { changes, history, labs as labCopy, talks as talkCopy } from './copy'
import ReviewClaims from './ReviewClaims.vue'

const { data } = await useConceptData()

useConceptSeo('Review concept')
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
      aria-labelledby="review-changes"
    >
      <div class="row head">
        <div>
          <h2 id="review-changes">
            {{ changes.title }}
          </h2>
          <p>{{ changes.intro }}</p>
        </div>
        <div class="aside bottom">
          <p>{{ changes.margin }}</p>
        </div>
      </div>
      <ol>
        <li
          v-for="change in changes.items"
          :key="change.title"
          class="row item"
        >
          <div>
            <h3>{{ change.title }}</h3>
            <p>{{ change.text }}</p>
          </div>
          <div class="aside">
            <p><strong class="check">{{ changes.margin }}: </strong>{{ change.check }}</p>
          </div>
        </li>
      </ol>
    </section>

    <section
      id="talks"
      class="block"
      aria-labelledby="review-talks"
    >
      <div class="row head">
        <h2 id="review-talks">
          What I claim in my talks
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
            <p>{{ talkCopy[slugOf(talk)] ?? talk.summary }}</p>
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
          What my labs show, and what is still open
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
            <p>{{ labCopy[slugOf(lab)]?.shows ?? lab.description }}</p>
            <p v-if="labCopy[slugOf(lab)]">
              <strong>Still open:</strong> {{ labCopy[slugOf(lab)]!.open }}
            </p>
          </div>
          <div class="aside">
            <p class="source">
              {{ labStatusLabels[lab.status] }}
            </p>
            <p>{{ labTags(lab).join(', ') }}</p>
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
            <p>{{ history[role.title] ?? role.summary }}</p>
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

.head > .bottom {
  align-content: end;
}

.head > .bottom p {
  color: inherit;
  font-weight: 700;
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

.head p,
.item > div:first-child > p {
  max-width: 68ch;
  margin-top: 8px;
  color: var(--soft);
}

.item:last-child > * {
  padding-bottom: clamp(48px, 6vw, 80px);
}

.source {
  font-weight: 700;
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 18px;
}

.links a {
  padding-block: 6px;
}

/* The column heading says it once; every note still carries it for screen readers. */
@media (min-width: 960px) {
  .check {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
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
