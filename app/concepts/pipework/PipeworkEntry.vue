<script setup lang="ts">
import { useConceptEntry, useConceptSeo } from '../shared'

const entry = await useConceptEntry()

useConceptSeo(entry.value.title)

const colours = ['blue', 'green', 'yellow']
</script>

<template>
  <article>
    <header>
      <NuxtLink :to="`/concepts/pipework/#${entry.kind === 'labs' ? 'labs' : 'talks'}`">
        {{ entry.kind === 'labs' ? 'All labs' : 'All talks' }}
      </NuxtLink>
      <h1>{{ entry.title }}</h1>
      <p>{{ entry.lead }}</p>
    </header>
    <div class="content">
      <div class="line">
        <section
          v-for="(section, index) in entry.sections"
          :key="section.heading"
          :class="entry.kind === 'labs' ? colours[index % colours.length] : 'red'"
        >
          <span
            class="run upright"
            aria-hidden="true"
          />
          <div>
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
          </div>
        </section>
      </div>
      <aside aria-label="Details">
        <nav
          v-if="entry.links.length"
          aria-label="Links"
        >
          <ul class="links">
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
header {
  padding: clamp(24px, 3vw, 48px) var(--page) 48px;
}

h1 {
  max-width: 17em;
  margin-top: 16px;
  font-size: clamp(2.25rem, 4.9vw, 4.5rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.02em;
}

header p {
  max-width: 62ch;
  margin-top: 20px;
  font-size: 1.25rem;
}

.content {
  display: grid;
  gap: 48px 72px;
  padding: 0 var(--page) clamp(64px, 8vw, 120px);
}

section {
  position: relative;
  display: grid;
  grid-template-columns: 44px 1fr;
  gap: clamp(20px, 3vw, 44px);
}

section > div {
  padding-block: 28px 44px;
}

/* Flange at the start of each stretch. */
section::before {
  position: absolute;
  top: 0;
  left: -8px;
  width: 60px;
  height: 12px;
  border-radius: 2px;
  background: var(--ink);
  content: '';
}

.pipework h2 {
  font-size: 2rem;
}

section p,
section ul {
  max-width: 64ch;
  margin-top: 12px;
  font-size: 1.1875rem;
  line-height: 1.6;
}

section ul {
  padding-left: 1.1em;
  list-style: disc;
}

aside {
  align-self: start;
  padding: 28px;
  border: 5px solid var(--ink);
  border-radius: 36px;
  background: var(--panel);
}

.links {
  margin-bottom: 20px;
  font-size: 1.25rem;
  font-weight: 700;
}

.links a {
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
  line-height: 1.35;
}

@media (min-width: 900px) {
  .content {
    grid-template-columns: 1fr minmax(280px, 380px);
  }
}
</style>
