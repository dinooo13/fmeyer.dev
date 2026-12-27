<script setup lang="ts">
import { concepts, useConceptSeo } from './shared'

useConceptSeo('Redesign concepts')
</script>

<template>
  <div class="overview">
    <h1>Three directions for fmeyer.dev</h1>
    <p class="intro">
      Each one makes its own argument from your talks and labs, and works in light and dark. Use the bar at the bottom to see the same page in another design.
    </p>
    <ul>
      <li
        v-for="concept in concepts"
        :key="concept.slug"
      >
        <h2>
          <NuxtLink :to="`/concepts/${concept.slug}/`">{{ concept.name }}</NuxtLink>
        </h2>
        <div>
          <p>{{ concept.idea }}</p>
          <p><strong>Opens with:</strong> {{ concept.leads }}</p>
          <p><strong>Speaks to:</strong> {{ concept.suits }}</p>
        </div>
      </li>
    </ul>
    <p><NuxtLink to="/">Back to the current site</NuxtLink></p>
  </div>
</template>

<style scoped>
.overview {
  min-height: 100vh;
  padding: 72px max(20px, calc(50vw - 460px));
  font: 400 18px/1.55 system-ui, sans-serif;
}

h1 {
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 650;
  line-height: 1.1;
}

.intro {
  max-width: 56ch;
  margin-top: 16px;
}

ul {
  margin: 48px 0;
}

li {
  display: grid;
  gap: 12px 40px;
  padding: 28px 0;
  border-top: 1px solid var(--ui-border-accented);
}

li p + p {
  margin-top: 8px;
}

h2 {
  font-size: 1.75rem;
  font-weight: 650;
  line-height: 1.2;
}

a {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

@media (min-width: 760px) {
  li {
    grid-template-columns: 220px 1fr;
  }
}
</style>
