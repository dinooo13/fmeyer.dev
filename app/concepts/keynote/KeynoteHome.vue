<script setup lang="ts">
import { labLinks, slideLink, slugOf, talkDay, talkLinks, talkStem, useConceptData, useConceptSeo, useProfiles } from '../shared'
import { intro, labs as labCopy, opening, openingNotes, roles, slides, talks as talkCopy } from './copy'

const { data } = await useConceptData()
const { email } = useProfiles()

useConceptSeo('Keynote concept')

// Where a line was shown: "Slide 4, Agentic Conf Hamburg 2026".
const cite = (source: { talk: string, slide: number }) => {
  const talk = data.value?.talks.find(item => item.stem === talkStem(source.talk))
  const href = talk && slideLink(talk, source.slide)?.href
  return href ? { label: `Slide ${source.slide}, ${talk.event}`, href } : null
}
const openingCite = computed(() => cite(opening))
const citedSlides = computed(() => slides.map(slide => ({ ...slide, cite: cite(slide) })))

// In English, like the page.
const recorded = computed(() => data.value?.talks
  .filter(talk => talk.language === 'English')
  .flatMap(talk => talk.resources ?? [])
  .find(resource => resource.kind === 'recording'))

// Oldest role first, each set larger than the one before.
const career = computed(() => data.value?.page?.experience.items.slice().reverse() ?? [])
</script>

<template>
  <div v-if="data?.page">
    <section
      class="opening lead"
      aria-label="Introduction"
    >
      <div class="words">
        <blockquote class="line">
          {{ opening.line }}
        </blockquote>
        <p
          v-if="openingCite"
          class="cite"
        >
          <a :href="openingCite.href">{{ openingCite.label }}</a>
        </p>
      </div>
      <NuxtImg
        src="/profile/fabian-meyer-portrait.jpg"
        alt="Portrait of Fabian Meyer"
        width="1200"
        height="1105"
        sizes="sm:100vw md:100vw lg:50vw xl:50vw 2xl:50vw"
        densities="x1 x2"
        fit="cover"
        loading="eager"
        fetchpriority="high"
      />
    </section>

    <div class="notes who">
      <div>
        <h1>{{ data.page.hero.name }}</h1>
        <p>{{ data.page.hero.role }}, {{ data.page.hero.location }}</p>
      </div>
      <div>
        <p class="intro">
          {{ intro }}
        </p>
        <p class="actions">
          <a
            class="button"
            :href="`mailto:${email}`"
          >Invite me to speak</a>
          <a
            v-if="recorded?.url"
            :href="recorded.url"
          >Watch a recorded talk</a>
        </p>
        <p class="more">
          {{ openingNotes }}
        </p>
      </div>
    </div>

    <section
      v-for="slide in citedSlides"
      :key="slide.line"
      :aria-labelledby="`keynote-slide-${slide.slide}`"
    >
      <div
        class="slide"
        :class="slide.colour"
      >
        <h2
          :id="`keynote-slide-${slide.slide}`"
          class="line"
        >
          {{ slide.line }}
        </h2>
        <p v-if="slide.cite">
          <a :href="slide.cite.href">{{ slide.cite.label }}</a>
        </p>
      </div>
      <div class="notes spoken">
        <p
          v-for="note in slide.notes"
          :key="note"
        >
          {{ note }}
        </p>
      </div>
    </section>

    <section
      id="talks"
      class="notes"
      aria-labelledby="keynote-talks"
    >
      <h2
        id="keynote-talks"
        class="line title"
      >
        {{ talkCopy.title }}
      </h2>
      <ul class="talks">
        <li
          v-for="talk in data.talks"
          :key="talk.stem"
        >
          <h3 class="line">
            <NuxtLink :to="`/concepts/keynote${getTalkPath(talk)}`">{{ talk.title.split(': ')[0] }}<span class="sr-only">, {{ talk.event }}</span></NuxtLink>
          </h3>
          <div>
            <p><strong>{{ talk.event }}</strong>, {{ talkDay(talk) }}</p>
            <p>{{ talkCopy.items[slugOf(talk)] ?? talk.summary }}</p>
            <p
              v-if="talk.resources?.length"
              class="links"
            >
              <a
                v-for="link in talkLinks(talk)"
                :key="link.href"
                :href="link.href"
              >{{ link.label }}<span class="sr-only"> for {{ talk.title }}</span></a>
            </p>
          </div>
        </li>
      </ul>
    </section>

    <section
      id="labs"
      class="notes"
      aria-labelledby="keynote-labs"
    >
      <h2
        id="keynote-labs"
        class="line title"
      >
        {{ labCopy.title }}
      </h2>
      <ul class="labs">
        <li
          v-for="lab in data.labs"
          :key="lab.stem"
        >
          <h3 class="line">
            <NuxtLink :to="`/concepts/keynote${getLabPath(lab)}`">{{ lab.title }}</NuxtLink>
          </h3>
          <p>{{ labCopy.items[slugOf(lab)] ?? lab.description }}</p>
          <p class="links">
            <a
              v-for="link in labLinks(lab)"
              :key="link.href"
              :href="link.href"
            >{{ link.label }}<span class="sr-only"> for {{ lab.title }}</span></a>
          </p>
        </li>
      </ul>
    </section>

    <section
      id="career"
      class="notes"
      aria-labelledby="keynote-career"
    >
      <h2
        id="keynote-career"
        class="line title"
      >
        From apprentice to staff engineer
      </h2>
      <ol
        class="career"
        :style="{ '--steps': career.length - 1 }"
      >
        <li
          v-for="(role, index) in career"
          :key="`${role.title}-${role.period}`"
          :style="{ '--step': index }"
        >
          <h3 class="line">
            {{ roles[role.title] ?? role.title }}
          </h3>
          <p>{{ role.organization }}, {{ role.period.replace(' - ', ' to ') }}</p>
        </li>
      </ol>
    </section>
  </div>
</template>

<style scoped>
.opening {
  display: grid;
}

.words {
  padding: clamp(20px, 3vw, 48px) var(--gutter) 32px;
}

.opening .line {
  font-size: clamp(4rem, 18vw, 7.5rem);
}

.cite {
  margin-top: 28px;
}

.opening img {
  width: 100%;
  height: 100%;
  max-height: 110vw;
  object-fit: cover;
  object-position: 50% 0;
}

.who {
  display: grid;
  gap: 28px 64px;
}

h1 {
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1.2;
}

.intro {
  max-width: 34em;
  font-size: clamp(1.25rem, 1.9vw, 1.625rem);
  line-height: 1.45;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 28px;
  margin-top: 28px;
  font-weight: 600;
}

.keynote .button {
  padding: 14px 24px;
  background: var(--ink);
  color: var(--notes);
  text-decoration: none;
}

.button:hover {
  background: var(--soft);
}

.more {
  max-width: 46em;
  margin-top: 40px;
}

.spoken {
  display: grid;
  gap: 24px 64px;
  font-size: clamp(1.25rem, 1.9vw, 1.625rem);
  line-height: 1.45;
}

.spoken p:first-child {
  font-weight: 700;
  line-height: 1.25;
}

.spoken p {
  max-width: 34em;
}

.keynote .title {
  margin-bottom: 40px;
  font-size: clamp(3.25rem, 8.6vw, 9rem);
}

.talks li {
  display: grid;
  gap: 16px 64px;
  padding-block: 32px;
}

.talks li + li {
  border-top: 2px solid var(--rule);
}

.keynote h3.line {
  line-height: 0.84;
}

.keynote h3.line a {
  text-decoration: none;
}

.keynote h3.line a:hover {
  text-decoration: underline;
  text-decoration-thickness: 0.06em;
}

.talks h3 {
  font-size: clamp(2.75rem, 5.4vw, 5.25rem);
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 22px;
  margin-top: 6px;
  font-weight: 600;
}

.links a {
  padding-block: 6px;
}

.labs {
  display: grid;
  gap: 56px 48px;
}

.labs h3 {
  margin-bottom: 20px;
  font-size: clamp(3rem, 5.4vw, 5.25rem);
}

.labs p {
  max-width: 56ch;
}

.career {
  margin-top: 32px;
}

.career li {
  padding-block: 14px;
}

.career h3 {
  font-size: calc(1.75rem + (clamp(3.75rem, 10.6vw, 11rem) - 1.75rem) * var(--step) / var(--steps));
  line-height: 0.86;
}

.career p {
  margin-top: 8px;
  color: var(--soft);
}

@media (min-width: 760px) {
  .opening {
    grid-template-columns: 1.12fr 1fr;
    min-height: min(calc(100vh - 64px), 62vw);
  }

  .words {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding-right: 0;
  }

  .opening .line {
    font-size: clamp(4.25rem, 9.6vw, 12rem);
  }

  .opening img {
    max-height: none;
    object-position: 50% 20%;
  }

  .who {
    grid-template-columns: 1fr 2fr;
  }

  .spoken {
    grid-template-columns: 1fr 2fr;
  }

  .talks li {
    grid-template-columns: 1.5fr 1fr;
  }
}

@media (min-width: 900px) {
  .labs {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
