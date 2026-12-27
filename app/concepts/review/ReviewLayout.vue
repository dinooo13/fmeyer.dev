<script setup lang="ts">
import ConceptSwitcher from '../ConceptSwitcher.vue'
import ThemeToggle from '../ThemeToggle.vue'
import { useProfiles } from '../shared'

const { email, profiles } = useProfiles()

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
            <!-- The router ignores hashes and would mark every section as current. -->
            <NuxtLink
              :to="link.to"
              :aria-current="undefined"
            >{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </nav>
      <ThemeToggle class="theme" />
    </header>
    <slot />
    <footer
      id="contact"
      role="contentinfo"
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

.review h3 {
  overflow-wrap: anywhere;
}

/* The footer follows a short page directly, so the margin column never breaks. */
.review main {
  min-height: 0;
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

header nav ul {
  display: flex;
  gap: clamp(16px, 2.4vw, 32px);
}

header nav a {
  display: block;
  padding-block: 10px;
  text-decoration: none;
}

.theme {
  margin-right: -12px;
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

@media (max-width: 560px) {
  header nav {
    order: 3;
    width: 100%;
  }

  header nav ul {
    justify-content: space-between;
  }
}
</style>
