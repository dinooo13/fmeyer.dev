<script setup lang="ts">
import { labLinks, talkDay, talkLinks, useConceptData, useConceptSeo } from '../shared'
import PipeworkExperience from './PipeworkExperience.vue'
import PipeworkHero from './PipeworkHero.vue'

const { data } = await useConceptData()

useConceptSeo('Pipework concept')
</script>

<template>
  <div v-if="data?.page">
    <PipeworkHero :page="data.page" />

    <section
      id="focus"
      class="block focus blue"
      aria-labelledby="pipework-focus"
    >
      <h2 id="pipework-focus">
        {{ data.page.focus.description }}
      </h2>
      <dl>
        <div
          v-for="item in data.page.focus.items"
          :key="item.title"
        >
          <dt>{{ item.title }}</dt>
          <dd>{{ item.description }}</dd>
        </div>
      </dl>
    </section>

    <section
      id="labs"
      class="block"
      aria-labelledby="pipework-labs"
    >
      <h2 id="pipework-labs">
        Labs
      </h2>
      <p class="intro">
        {{ data.page.labs.description }}
      </p>
      <ul class="manifold yellow">
        <li
          v-for="lab in data.labs"
          :key="lab.stem"
        >
          <span
            class="run upright drop"
            aria-hidden="true"
          />
          <div class="vessel">
            <h3>
              <NuxtLink :to="`/concepts/pipework${getLabPath(lab)}`">{{ lab.title }}</NuxtLink>
            </h3>
            <p>{{ lab.description }}</p>
            <p class="links">
              <a
                v-for="link in labLinks(lab)"
                :key="link.href"
                :href="link.href"
              >{{ link.label }}<span class="sr-only"> for {{ lab.title }}</span></a>
            </p>
          </div>
        </li>
      </ul>
    </section>

    <section
      id="talks"
      aria-labelledby="pipework-talks"
      class="block talks"
    >
      <h2 id="pipework-talks">
        Talks and workshops
      </h2>
      <ul>
        <li
          v-for="talk in data.talks"
          :key="talk.stem"
        >
          <p class="when">
            <strong>{{ talk.event }}</strong><br>
            {{ talkDay(talk) }}
          </p>
          <div>
            <h3>
              <NuxtLink :to="`/concepts/pipework${getTalkPath(talk)}`">{{ talk.title }}</NuxtLink>
            </h3>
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
      id="experience"
      class="block"
      aria-labelledby="pipework-experience"
    >
      <h2 id="pipework-experience">
        Experience
      </h2>
      <PipeworkExperience :experience="data.page.experience" />
    </section>
  </div>
</template>

<style scoped>
.block {
  padding: clamp(56px, 7vw, 104px) var(--page);
}

.focus {
  background: var(--c);
  color: #fff;
}

.focus dl {
  display: grid;
  gap: 32px 64px;
  margin-top: 40px;
}

dt {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.2;
}

dd {
  max-width: 52ch;
  margin-top: 8px;
}

.intro {
  max-width: 48ch;
  margin-top: 14px;
}

.manifold {
  position: relative;
  display: grid;
  gap: 0;
  margin-top: 32px;
}

.manifold li {
  display: flex;
  flex-direction: column;
}

.drop {
  width: 34px;
  height: 44px;
  margin-left: 48px;
}

.vessel {
  position: relative;
  flex: 1;
  padding: 28px;
  border: 5px solid var(--ink);
  border-radius: 36px;
  background: var(--panel);
}

/* The flange that couples each vessel to its pipe. */
.vessel::before {
  position: absolute;
  top: -14px;
  left: 33px;
  width: 54px;
  height: 14px;
  border-radius: 2px;
  background: var(--ink);
  content: '';
}

h3 {
  font-size: 1.625rem;
  font-weight: 700;
  line-height: 1.15;
}

.vessel p {
  margin-top: 12px;
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 20px;
  font-weight: 600;
}

.links a {
  padding-block: 6px;
}

.talks {
  background: var(--panel);
}

.talks ul {
  margin-top: 24px;
}

.talks li {
  display: grid;
  gap: 4px 40px;
  padding-block: 20px;
}

.talks li + li {
  border-top: 2px solid var(--wall);
}

.when {
  color: var(--soft);
}

@media (min-width: 700px) {
  .focus dl {
    grid-template-columns: 1fr 1fr;
  }
}

/* Stacked vessels feed each other; the first one has nothing above it. */
@media (max-width: 899px) {
  .manifold li:first-child .drop,
  .manifold li:first-child .vessel::before {
    display: none;
  }
}

@media (min-width: 900px) {
  .talks li {
    grid-template-columns: 1fr 2fr;
  }

  .manifold {
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
    padding-top: 34px;
  }

  /* One header pipe feeds all three vessels. */
  .manifold::before {
    position: absolute;
    top: 0;
    right: 0;
    left: calc(-1 * var(--page));
    height: 34px;
    background: linear-gradient(to bottom, var(--c) 0 20%, var(--c-light) 20% 34%, var(--c) 34% 78%, var(--c-dark) 78%);
    border-right: 10px solid var(--ink);
    content: '';
  }
}
</style>
