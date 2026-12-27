<script setup lang="ts">
import { useConceptEntry, useConceptSeo } from '../shared'

const entry = await useConceptEntry()

useConceptSeo(entry.value.title)

// The part before the colon is the line on the slide; the rest supports it.
const [headline = '', ...subtitle] = entry.value.title.split(': ')
</script>

<template>
  <article>
    <header
      class="slide"
      :class="entry.kind === 'labs' ? 'plum' : 'rose'"
    >
      <NuxtLink :to="`/concepts/keynote/#${entry.kind === 'labs' ? 'labs' : 'talks'}`">
        {{ entry.kind === 'labs' ? 'All labs' : 'All talks' }}
      </NuxtLink>
      <h1>
        <span class="line">{{ headline }}<span
          v-if="subtitle.length"
          class="sr-only"
        >: </span></span>
        <span
          v-if="subtitle.length"
          class="subtitle"
        >{{ subtitle.join(': ') }}</span>
      </h1>
    </header>
    <div class="notes">
      <div class="body">
        <p class="summary">
          {{ entry.lead }}
        </p>
        <section
          v-for="section in entry.sections"
          :key="section.heading"
        >
          <h2>{{ section.heading }}</h2>
          <p v-if="section.text">
            {{ section.text }}
          </p>
          <ul v-if="section.items">
            <li
              v-for="item in section.items"
              :key="item"
            >
              {{ item }}
            </li>
          </ul>
        </section>
      </div>
      <aside aria-label="Details">
        <nav
          v-if="entry.links.length"
          aria-label="Links"
        >
          <ul>
            <li
              v-for="link in entry.links"
              :key="link.href"
            >
              <a :href="link.href">{{ link.label }}</a>
            </li>
          </ul>
        </nav>
        <dl>
          <div
            v-for="fact in entry.facts"
            :key="fact.label"
          >
            <dt>{{ fact.label }}</dt>
            <dd>{{ fact.value }}</dd>
          </div>
        </dl>
      </aside>
    </div>
  </article>
</template>

<style scoped>
.keynote .slide {
  min-height: min(68vh, 48vw);
  padding-top: 28px;
}

.slide > a {
  align-self: flex-start;
}

h1 .line {
  display: block;
}

.keynote .slide .line {
  max-width: 9em;
  font-size: clamp(3.5rem, 11vw, 11.5rem);
}

.subtitle {
  display: block;
  max-width: 28em;
  margin-top: 32px;
  font-size: clamp(1.25rem, 2vw, 1.75rem);
  line-height: 1.35;
}

.notes {
  display: grid;
  gap: 48px 80px;
}

.body {
  display: grid;
  gap: 36px;
  align-content: start;
}

.body p,
.body ul {
  max-width: 64ch;
}

.summary {
  font-size: clamp(1.25rem, 1.7vw, 1.5rem);
  line-height: 1.5;
}

h2 {
  margin-bottom: 8px;
  font-size: 1.5rem;
  font-weight: 700;
}

.body ul {
  padding-left: 1.1em;
  list-style: disc;
}

aside ul {
  margin-bottom: 24px;
  font-size: 1.25rem;
  font-weight: 700;
}

aside li a {
  display: inline-block;
  padding-block: 6px;
}

dl {
  display: grid;
  gap: 12px;
}

dt {
  color: var(--soft);
}

dd {
  font-weight: 600;
}

@media (min-width: 900px) {
  .notes {
    grid-template-columns: 1fr minmax(260px, 340px);
  }
}
</style>
