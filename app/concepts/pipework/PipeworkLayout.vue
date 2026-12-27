<script setup lang="ts">
import ConceptSwitcher from '../ConceptSwitcher.vue'
import ThemeToggle from '../ThemeToggle.vue'
import { useProfiles } from '../shared'

const { email, profiles } = useProfiles()

const links = [
  { label: 'Focus', to: '/concepts/pipework/#focus' },
  { label: 'Labs', to: '/concepts/pipework/#labs' },
  { label: 'Talks', to: '/concepts/pipework/#talks' },
  { label: 'Experience', to: '/concepts/pipework/#experience' }
]
</script>

<template>
  <div class="pipework">
    <header role="banner">
      <NuxtLink
        to="/concepts/pipework/"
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
      role="contentinfo"
      class="green"
    >
      <div class="porthole">
        <NuxtImg
          src="/profile/fabian-meyer-portrait.jpg"
          alt="Portrait of Fabian Meyer"
          width="320"
          height="320"
          sizes="240px md:320px"
          densities="x1 x2"
          fit="cover"
          loading="lazy"
        />
      </div>
      <div>
        <h2>Is your process the bottleneck?</h2>
        <p>Write to me about a talk, a workshop, or an internal session.</p>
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
   everything sits under .pipework. */
.pipework {
  --wall: #d9e6eb;
  --panel: #ffffff;
  --ink: #10222c;
  --soft: #3c525e;
  --gutter: clamp(20px, 4vw, 56px);
  --page: max(var(--gutter), calc(50vw - 720px + var(--gutter)));

  min-height: 100vh;
  background: var(--wall);
  color: var(--ink);
  font-family: 'Barlow', sans-serif;
  font-size: 1.125rem;
  line-height: 1.5;
}

.dark .pipework {
  --wall: #14252e;
  --panel: #203641;
  --ink: #edf4f6;
  --soft: #b9cad2;
}

/* The Pompidou code: blue for air, green for water, yellow for power, red for people. */
.pipework .blue { --c: #1660c4; --c-dark: #0e4694; --c-light: #6ba4f0; }
.pipework .green { --c: #137a43; --c-dark: #0c5a30; --c-light: #58bd84; }
.pipework .yellow { --c: #f7bd17; --c-dark: #cf9500; --c-light: #ffe28a; }
.pipework .red { --c: #d72b2b; --c-dark: #a31a1f; --c-light: #f58780; }
.pipework .dry { --c: #b4c4cb; --c-dark: #93a7b0; --c-light: #dbe5e9; }
.dark .pipework .dry { --c: #4b626d; --c-dark: #384d57; --c-light: #6d8591; }

/* A straight run, shaded like the ones in the diagram. */
.pipework .run {
  background: linear-gradient(var(--to, to bottom), var(--c) 0 20%, var(--c-light) 20% 34%, var(--c) 34% 78%, var(--c-dark) 78%);
}

.pipework .run.upright {
  --to: to left;
}

.pipework ::selection {
  background: #f7bd17;
  color: #10222c;
}

.pipework :focus-visible {
  outline: 4px solid var(--ink);
  outline-offset: 3px;
}

.pipework h1,
.pipework h2,
.pipework h3 {
  text-wrap: balance;
}

.pipework h2 {
  font-size: clamp(2.25rem, 4vw, 3.5rem);
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.015em;
}

.pipework h3 {
  overflow-wrap: anywhere;
}

.pipework a {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.2em;
}

.pipework a:hover {
  text-decoration-thickness: 4px;
}
</style>

<style scoped>
header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 28px;
  padding: 10px var(--page);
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
  font-weight: 500;
  text-decoration: none;
}

.theme {
  margin-right: -12px;
}

footer {
  display: grid;
  gap: 36px 72px;
  align-items: center;
  padding: clamp(56px, 7vw, 104px) var(--page) calc(clamp(56px, 7vw, 104px) + 56px);
  background: var(--c);
  color: #fff;
}

footer :focus-visible {
  outline-color: #fff;
}

.porthole {
  width: clamp(200px, 26vw, 320px);
  aspect-ratio: 1;
  border: 18px solid #10222c;
  border-radius: 50%;
  outline: 5px solid var(--c-light);
  outline-offset: -11px;
  overflow: hidden;
}

.porthole img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

footer p {
  margin-top: 14px;
  font-size: 1.25rem;
}

.mail {
  display: inline-block;
  margin-top: 24px;
  font-size: clamp(1.75rem, 3.6vw, 3rem);
  font-weight: 600;
  line-height: 1.2;
}

footer ul {
  display: flex;
  gap: 24px;
  margin-top: 16px;
}

footer li a {
  display: block;
  padding-block: 10px;
}

@media (min-width: 760px) {
  footer {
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
