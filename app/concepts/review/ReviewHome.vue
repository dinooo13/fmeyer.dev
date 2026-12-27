<script setup lang="ts">
import { labLinks, labStatusLabels, talkDay, talkLinks, useConceptData, useConceptSeo, useProfiles } from '../shared'
import ReviewClaims from './ReviewClaims.vue'

const { data } = await useConceptData()
const { email, profiles } = useProfiles()

useConceptSeo('Review concept')
</script>

<template>
  <div v-if="data?.page">
    <ReviewClaims
      :page="data.page"
      :labs="data.labs"
      :talks="data.talks"
    />

    <section
      class="block"
      aria-labelledby="review-focus"
    >
      <div class="row head">
        <h2 id="review-focus">
          {{ data.page.focus.description }}
        </h2>
        <div class="aside" />
      </div>
      <div class="row">
        <dl class="focus">
          <div
            v-for="item in data.page.focus.items"
            :key="item.title"
          >
            <dt class="serif">
              {{ item.title }}
            </dt>
            <dd>{{ item.description }}</dd>
          </div>
        </dl>
        <div class="aside" />
      </div>
    </section>

    <section
      id="talks"
      class="block"
      aria-labelledby="review-talks"
    >
      <div class="row head">
        <h2 id="review-talks">
          Talks and workshops
        </h2>
        <div class="aside" />
      </div>
      <ul>
        <li
          v-for="talk in data.talks"
          :key="talk.stem"
          class="row item"
        >
          <div>
            <h3>
              <NuxtLink :to="`/concepts/review${getTalkPath(talk)}`">{{ talk.title }}</NuxtLink>
            </h3>
            <p>{{ talk.summary }}</p>
          </div>
          <div class="aside">
            <p class="source">
              {{ talk.event }}
            </p>
            <p>{{ talk.format }}, {{ talkDay(talk) }}</p>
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
      class="block"
      aria-labelledby="review-labs"
    >
      <div class="row head">
        <h2 id="review-labs">
          Labs
        </h2>
        <div class="aside" />
      </div>
      <ul>
        <li
          v-for="lab in data.labs"
          :key="lab.stem"
          class="row item"
        >
          <div>
            <h3>
              <NuxtLink :to="`/concepts/review${getLabPath(lab)}`">{{ lab.title }}</NuxtLink>
            </h3>
            <p>{{ lab.description }}</p>
          </div>
          <div class="aside">
            <p class="source">
              {{ labStatusLabels[lab.status] }}
            </p>
            <p>{{ lab.tags.join(', ') }}</p>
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
      id="history"
      class="block"
      aria-labelledby="review-history"
    >
      <div class="row head">
        <h2 id="review-history">
          Work history
        </h2>
        <div class="aside" />
      </div>
      <ol>
        <li
          v-for="role in data.page.experience.items"
          :key="`${role.title}-${role.period}`"
          class="row item"
        >
          <div>
            <h3>{{ role.title }}</h3>
            <ul class="highlights">
              <li
                v-for="highlight in role.highlights"
                :key="highlight"
              >
                {{ highlight }}
              </li>
            </ul>
          </div>
          <div class="aside">
            <p class="source">
              {{ role.organization }}
            </p>
            <p>{{ role.period.replace(' - ', ' to ') }}</p>
          </div>
        </li>
      </ol>
    </section>

    <footer
      id="contact"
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
  </div>
</template>

<style scoped>
.block {
  border-top: 1px solid var(--rule);
}

.head > * {
  padding-block: clamp(48px, 6vw, 80px) 12px;
}

.head h2 {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 700;
  line-height: 1.15;
}

.focus {
  display: grid;
  gap: 32px 48px;
  padding-block: 20px clamp(48px, 6vw, 80px);
}

.focus dt {
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;
}

.focus dd {
  max-width: 48ch;
  margin-top: 8px;
  color: var(--soft);
}

.item > * {
  padding-block: 26px;
}

.item h3 {
  max-width: 28em;
  font-size: 1.375rem;
  font-weight: 600;
  line-height: 1.3;
}

.item > div:first-child > p,
.highlights {
  max-width: 68ch;
  margin-top: 8px;
  color: var(--soft);
}

.highlights {
  padding-left: 1.1em;
  list-style: disc;
}

.item:last-child > * {
  padding-bottom: clamp(48px, 6vw, 80px);
}

.source {
  font-weight: 700;
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 18px;
}

.links a {
  padding-block: 6px;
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

@media (min-width: 700px) {
  .focus {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 959px) {
  .head > .aside,
  .focus + .aside {
    display: none;
  }

  .item > .aside {
    padding-block: 16px;
  }

  .item > div:first-child {
    padding-bottom: 18px;
  }
}
</style>
