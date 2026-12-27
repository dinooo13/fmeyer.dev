<script setup lang="ts">
import { concepts } from './shared'

// Review tooling, not part of any design: jumps to the same page in another
// concept, or to its counterpart on the current site.
const route = useRoute()

const rest = computed(() => route.path.replace(/^\/concepts\/[^/]+\/?/, ''))
const withSlash = (path: string) => path.endsWith('/') ? path : `${path}/`
</script>

<template>
  <nav
    class="switcher"
    aria-label="Compare designs"
  >
    <ul>
      <li
        v-for="concept in concepts"
        :key="concept.slug"
      >
        <NuxtLink
          :to="withSlash(`/concepts/${concept.slug}/${rest}`)"
          :aria-current="route.path.startsWith(`/concepts/${concept.slug}`) ? 'true' : undefined"
        >{{ concept.name }}</NuxtLink>
      </li>
      <li>
        <NuxtLink :to="withSlash(`/${rest}`)">Current</NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.switcher {
  position: fixed;
  bottom: 12px;
  left: 50%;
  z-index: 50;
  transform: translateX(-50%);
  font: 500 14px/1 system-ui, sans-serif;
}

.switcher ul {
  display: flex;
  gap: 2px;
  padding: 4px;
  border-radius: 10px;
  background: #26262a;
  box-shadow: 0 0 0 1px #ffffff40;
}

.switcher a {
  display: block;
  padding: 9px 12px;
  border-radius: 7px;
  color: #fff;
  text-decoration: none;
}

.switcher a:hover {
  background: #48484f;
}

.switcher a[aria-current] {
  background: #fff;
  color: #26262a;
}

.switcher a:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}
</style>
