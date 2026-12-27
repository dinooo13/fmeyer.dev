<script setup lang="ts">
import ConceptSwitcher from '../ConceptSwitcher.vue'
import ThemeToggle from '../ThemeToggle.vue'

const links = [
  { label: 'Talks', to: '/concepts/review/#talks' },
  { label: 'Labs', to: '/concepts/review/#labs' },
  { label: 'History', to: '/concepts/review/#history' },
  { label: 'Contact', to: '/concepts/review/#contact' }
]
</script>

<template>
  <div class="review">
    <header role="banner">
      <NuxtLink
        to="/concepts/review/"
        class="home"
      >Fabian Meyer</NuxtLink>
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
   everything sits under .review. */
.review {
  --paper: #ffffff;
  --margin: #e3eddc;
  --ink: #14301f;
  --soft: #45604f;
  --rule: #b7c9b4;
  --mark: #ffb5d4;
  --mark-strong: #ff86b9;
  --checked: #a5e3bd;
  --line: #c2185f;
  --gutter: clamp(20px, 5vw, 72px);
  --split: minmax(0, 1.75fr) minmax(300px, 1fr);

  position: relative;
  min-height: 100vh;
  padding-bottom: 72px;
  background: var(--paper);
  color: var(--ink);
  font-family: 'Schibsted Grotesk', sans-serif;
  font-size: 1.0625rem;
  line-height: 1.55;
}

.dark .review {
  --paper: #0f2318;
  --margin: #1a3425;
  --ink: #e8f1e3;
  --soft: #aec4b2;
  --rule: #3b5a47;
  --mark: #7d2350;
  --mark-strong: #a93170;
  --checked: #1f6a44;
  --line: #ff8dbd;
}

.review ::selection {
  background: var(--mark-strong);
  color: var(--ink);
}

.review :focus-visible {
  outline: 3px solid var(--line);
  outline-offset: 3px;
}

.review h1,
.review h2,
.review h3,
.review .serif {
  font-family: 'Besley', serif;
  text-wrap: balance;
}

.review a {
  text-decoration: underline;
  text-decoration-thickness: 1.5px;
  text-underline-offset: 0.2em;
}

.review a:hover {
  text-decoration-thickness: 3px;
}

/* One row of the document: the statement left, what backs it up right. */
.review .row {
  display: grid;
}

.review .row > * {
  padding-inline: var(--gutter);
}

.review .row > .aside {
  background: var(--margin);
}

@media (min-width: 960px) {
  .review .row {
    grid-template-columns: var(--split);
  }

  .review .row > .aside {
    padding-inline: clamp(24px, 2.6vw, 40px);
  }
}
</style>

<style scoped>
header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 28px;
  padding: 12px var(--gutter);
  border-bottom: 1px solid var(--rule);
}

.home {
  margin-right: auto;
  padding-block: 10px;
  font-family: 'Besley', serif;
  font-weight: 600;
  text-decoration: none;
}

nav ul {
  display: flex;
  gap: clamp(16px, 2.4vw, 32px);
}

nav a {
  display: block;
  padding-block: 10px;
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
