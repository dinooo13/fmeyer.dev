<script setup lang="ts">
import ConceptSwitcher from '../ConceptSwitcher.vue'
import ThemeToggle from '../ThemeToggle.vue'
import { useProfiles } from '../shared'
import { contact } from './copy'

const { email, profiles } = useProfiles()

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
      class="lead contact"
    >
      <h2 class="line">
        {{ contact.title }}
      </h2>
      <div>
        <p>{{ contact.text }}</p>
        <a
          class="mail"
          :href="`mailto:${email}`"
        >{{ email }}</a>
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
  max-width: 8.5em;
  font-size: clamp(2.5rem, 12.4vw, 12.5rem);
}

/* On a phone each line fills the width; the closing one has the longest word. */
@media (max-width: 759px) {
  .keynote .slide .line {
    font-size: 15.5vw;
  }

  .keynote .slide.lead .line {
    font-size: 13vw;
  }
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

/* The slide stays up while its notes are read out over it, if all of it fits. */
@media (min-width: 900px) and (min-height: 760px) and (prefers-reduced-motion: no-preference) {
  .keynote section > .slide {
    position: sticky;
    top: 0;
  }

  /* Its link stays visible when the keyboard reaches it under the notes. */
  .keynote section > .slide:has(:focus-visible) {
    z-index: 1;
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

header nav ul {
  display: flex;
  gap: clamp(16px, 2.4vw, 32px);
}

header nav a {
  display: block;
  padding-block: 10px;
  font-weight: 600;
  text-decoration: none;
}

.theme {
  margin-right: -12px;
}

.contact {
  position: relative;
  display: grid;
  gap: 32px 64px;
  align-items: end;
  padding: clamp(48px, 6vw, 96px) var(--gutter) calc(clamp(48px, 6vw, 96px) + 64px);
}

.contact .line {
  font-size: clamp(5.5rem, 18vw, 19rem);
}

.mail {
  display: inline-block;
  margin-top: 16px;
  font-size: clamp(1.5rem, 2.8vw, 2.5rem);
  font-weight: 700;
}

.contact ul {
  display: flex;
  gap: 24px;
  margin-top: 12px;
}

.contact li a {
  display: block;
  padding-block: 10px;
}

@media (min-width: 900px) {
  .contact {
    grid-template-columns: auto 1fr;
  }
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
