<script setup lang="ts">
import { labLinks, talkDay, talkLinks, talkStem, useConceptData, useConceptSeo, useProfiles } from '../shared'

const { data } = await useConceptData()
const { email, profiles } = useProfiles()

useConceptSeo('Keynote concept')

// The lines on the slides are quoted from this talk's abstracts.
const codeTalks = computed(() => data.value?.talks.find(talk => talk.stem === talkStem('onboarding-your-agent-code-talks')))
const recorded = computed(() => data.value?.talks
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
          Code was never the main bottleneck.
        </blockquote>
        <p
          v-if="codeTalks"
          class="cite"
        >
          From <NuxtLink :to="`/concepts/keynote${getTalkPath(codeTalks)}`">my {{ codeTalks.format?.toLowerCase() }} at {{ codeTalks.event }}</NuxtLink>
        </p>
      </div>
      <NuxtImg
        src="/profile/fabian-meyer-portrait.jpg"
        alt="Portrait of Fabian Meyer"
        width="1200"
        height="1105"
        sizes="100vw md:50vw"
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
          {{ data.page.hero.intro }}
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
      </div>
    </div>

    <section aria-labelledby="keynote-focus">
      <div class="slide plum">
        <h2
          id="keynote-focus"
          class="line"
        >
          We onboarded our agent like a new engineer.
        </h2>
      </div>
      <div class="notes">
        <dl class="focus">
          <div
            v-for="item in data.page.focus.items"
            :key="item.title"
          >
            <dt>{{ item.title }}</dt>
            <dd>{{ item.description }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section
      id="talks"
      aria-label="Talks and workshops"
    >
      <div class="slide rose">
        <h2 class="line">
          Engineers review outcomes.
        </h2>
        <p>{{ data.talks.length }} talks and workshops on how teams get there</p>
      </div>
      <ul class="notes talks">
        <li
          v-for="talk in data.talks"
          :key="talk.stem"
        >
          <h3 class="line">
            <NuxtLink :to="`/concepts/keynote${getTalkPath(talk)}`">{{ talk.title.split(': ')[0] }}</NuxtLink>
          </h3>
          <div>
            <p><strong>{{ talk.event }}</strong>, {{ talkDay(talk) }}</p>
            <p v-if="talk.title.includes(': ')">
              {{ talk.title.slice(talk.title.indexOf(': ') + 2) }}
            </p>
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
      aria-label="Labs"
    >
      <div class="slide plum">
        <h2 class="line">
          Staying hands-on.
        </h2>
        <p>{{ data.labs.length }} projects I build outside day-to-day delivery</p>
      </div>
      <ul class="notes labs">
        <li
          v-for="lab in data.labs"
          :key="lab.stem"
        >
          <h3 class="line">
            <NuxtLink :to="`/concepts/keynote${getLabPath(lab)}`">{{ lab.title }}</NuxtLink>
          </h3>
          <p>{{ lab.description }}</p>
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
        class="career-title"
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
            {{ role.title }}
          </h3>
          <p>{{ role.organization }}, {{ role.period.replace(' - ', ' to ') }}</p>
        </li>
      </ol>
    </section>

    <footer
      id="contact"
      class="lead contact"
    >
      <h2 class="line">
        Let's talk.
      </h2>
      <div>
        <p>Tell me about your event, your team, or the session you have in mind.</p>
        <a
          class="mail"
          :href="`mailto:${email}`"
        >{{ email }}</a>
        <ul>
          <li
            v-for="profile in profiles"
            :key="profile.href"
          >
            <a :href="profile.href">{{ profile.label }}</a>
          </li>
        </ul>
      </div>
    </footer>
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
  font-size: clamp(4.75rem, 11.8vw, 13.5rem);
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

.slide > p {
  font-size: clamp(1.25rem, 1.9vw, 1.625rem);
}

.focus {
  display: grid;
  gap: 40px 72px;
}

dt {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.25;
}

dd {
  max-width: 52ch;
  margin-top: 8px;
  color: var(--soft);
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

.career-title {
  font-size: 1.75rem;
  font-weight: 700;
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
    font-size: clamp(4.5rem, 10.8vw, 13.25rem);
  }

  .opening img {
    max-height: none;
    object-position: 50% 20%;
  }

  .who {
    grid-template-columns: 1fr 2fr;
  }

  .focus {
    grid-template-columns: 1fr 1fr;
  }

  .talks li {
    grid-template-columns: 1.5fr 1fr;
  }
}

@media (min-width: 900px) {
  .labs {
    grid-template-columns: repeat(3, 1fr);
  }

  .contact {
    grid-template-columns: auto 1fr;
  }
}
</style>
