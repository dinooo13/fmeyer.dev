<script setup lang="ts">
import { useConceptEntry, useConceptSeo } from '../shared'

const entry = await useConceptEntry()

useConceptSeo(entry.value.title)
</script>

<template>
  <article>
    <div class="row top">
      <div>
        <NuxtLink :to="`/concepts/review/#${entry.kind === 'labs' ? 'labs' : 'talks'}`">
          {{ entry.kind === 'labs' ? 'All labs' : 'All talks' }}
        </NuxtLink>
        <h1>{{ entry.title }}</h1>
        <p class="serif lead">
          {{ entry.lead }}
        </p>
        <div class="body">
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
      </div>
      <div class="aside">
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
      </div>
    </div>
  </article>
</template>

<style scoped>
.top > * {
  padding-block: clamp(32px, 4vw, 56px) clamp(48px, 7vw, 104px);
}

h1 {
  max-width: 20em;
  margin-top: 20px;
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.015em;
}

.lead {
  max-width: 36em;
  margin-top: 24px;
  font-size: clamp(1.1875rem, 1.6vw, 1.4375rem);
  line-height: 1.55;
  text-wrap: pretty;
}

.top .aside ul {
  margin-bottom: 24px;
}

.top .aside a {
  display: block;
  margin-bottom: 8px;
  padding: 12px 16px;
  background: var(--paper);
  font-weight: 700;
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

.body {
  display: grid;
  gap: 36px;
  margin-top: clamp(36px, 4vw, 56px);
}

h2 {
  font-size: 1.5rem;
  font-weight: 600;
}

.body p,
.body ul {
  max-width: 68ch;
  margin-top: 10px;
  font-size: 1.125rem;
  line-height: 1.65;
}

.body ul {
  padding-left: 1.1em;
  list-style: disc;
}

.body li + li {
  margin-top: 6px;
}
</style>
