<script setup lang="ts">
import ConceptSwitcher from '../ConceptSwitcher.vue'
import ThemeToggle from '../ThemeToggle.vue'

const links = [
  { label: 'Talks', to: '/concepts/keynote/#talks' },
  { label: 'Labs', to: '/concepts/keynote/#labs' },
  { label: 'Career', to: '/concepts/keynote/#career' },
  { label: 'Contact', to: '/concepts/keynote/#contact' }
]
</script>

<template>
  <div class="keynote">
    <header role="banner">
      <NuxtLink
        to="/concepts/keynote/"
        class="home"
      >fmeyer.dev</NuxtLink>
      <nav aria-label="Primary">
        <ul>
          <li
            v-for="link in links"
            :key="link.to"
          >
            <NuxtLink :to="link.to">{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </nav>
      <ThemeToggle class="theme" />
    </header>
    <slot />
    <ConceptSwitcher />
  </div>
</template>

<style>
/* Shared by the layout and both pages of this concept, so it is not scoped;
   everything sits under .keynote. */
.keynote {
  --amber: #ffb224;
  --plum: #2d0f36;
  --rose: #f4c3cd;

  --notes: #ffffff;
  --ink: #2d0f36;
  --soft: #644a6b;
  --rule: #dccfe0;
  --lead-bg: var(--amber);
  --lead-ink: var(--plum);
  --gutter: clamp(20px, 4.4vw, 72px);

  position: relative;
  min-height: 100vh;
  background: var(--notes);
  color: var(--ink);
  font-family: 'Atkinson Hyperlegible Next', sans-serif;
  font-size: 1.125rem;
  line-height: 1.55;
}

.dark .keynote {
  --notes: #1d0924;
  --ink: #f8eaf0;
  --soft: #cdb3d2;
  --rule: #4c2c56;
  --lead-bg: #3a1546;
  --lead-ink: var(--amber);
}

.keynote ::selection {
  background: var(--rose);
  color: var(--plum);
}

.keynote :focus-visible {
  outline: 4px solid currentColor;
  outline-offset: 4px;
}

/* What the audience sees: one line, as large as the slide allows. */
.keynote .line {
  font-family: 'Darker Grotesque', sans-serif;
  font-weight: 900;
  line-height: 0.78;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.keynote .slide {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 40px;
  min-height: min(76vh, 50vw);
  padding: clamp(36px, 5vw, 80px) var(--gutter);
}

.keynote .slide .line {
  max-width: 7.5em;
  font-size: clamp(4.5rem, 14.5vw, 15rem);
}

.keynote .plum { background: var(--plum); color: var(--rose); }
.keynote .rose { background: var(--rose); color: var(--plum); }
.keynote .lead { background: var(--lead-bg); color: var(--lead-ink); }
.dark .keynote .plum { background: var(--amber); color: var(--plum); }

.keynote .notes {
  position: relative;
  padding: clamp(48px, 6vw, 96px) var(--gutter) clamp(72px, 9vw, 144px);
  background: var(--notes);
}

.keynote a {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.2em;
}

.keynote a:hover {
  text-decoration-thickness: 4px;
}

/* The slide stays up while its notes are read out over it. */
@media (min-width: 900px) and (prefers-reduced-motion: no-preference) {
  .keynote .slide {
    position: sticky;
    top: 0;
  }
}
</style>

<style scoped>
header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 28px;
  padding: 10px var(--gutter);
  background: var(--lead-bg);
  color: var(--lead-ink);
}

.home {
  margin-right: auto;
  padding-block: 10px;
  font-weight: 700;
  text-decoration: none;
}

nav ul {
  display: flex;
  gap: clamp(16px, 2.4vw, 32px);
}

nav a {
  display: block;
  padding-block: 10px;
  font-weight: 600;
  text-decoration: none;
}

.theme {
  margin-right: -12px;
}

@media (max-width: 560px) {
  nav {
    order: 3;
    width: 100%;
  }

  nav ul {
    justify-content: space-between;
  }
}
</style>
