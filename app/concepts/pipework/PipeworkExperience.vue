<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'
import { experience as experienceCopy } from './copy'

const props = defineProps<{ experience: IndexCollectionItem['experience'] }>()

const now = useNow()

const colours = ['red', 'yellow', 'green', 'blue']
const organizations = computed(() => [...new Set(props.experience.items.map(item => item.organization))])
const colourOf = (organization: string) => colours[organizations.value.indexOf(organization) % colours.length]

const monthOf = (label: string) => {
  const date = /present/i.test(label) ? new Date(now.value) : new Date(`1 ${label} UTC`)
  return date.getUTCFullYear() * 12 + date.getUTCMonth()
}

// Roles on a shared time scale. A role that starts before an earlier one ends
// runs on its own lane beside it.
const runs = computed(() => {
  const roles = props.experience.items.map((item) => {
    const [from = '', to = ''] = item.period.split(' - ')
    return { item, start: monthOf(from), end: monthOf(to) }
  }).sort((left, right) => left.start - right.start)

  const laneEnds: number[] = []
  return roles.map((role) => {
    const free = laneEnds.findIndex(end => end <= role.start)
    const lane = free < 0 ? laneEnds.length : free
    laneEnds[lane] = role.end
    return { ...role, lane }
  })
})

const first = computed(() => runs.value[0]!.start)
const last = computed(() => Math.max(...runs.value.map(run => run.end)) + 1)
const place = (month: number) => `${((month - first.value) / (last.value - first.value)) * 100}%`

// A year that has only just begun has no room for its label yet.
const years = computed(() => {
  const from = Math.ceil(first.value / 12)
  const to = Math.floor((last.value - 1) / 12)
  return Array.from({ length: to - from + 1 }, (_, index) => from + index)
    .filter(year => last.value - year * 12 >= (last.value - first.value) * 0.1)
})
const lanes = computed(() => Math.max(...runs.value.map(run => run.lane)) + 1)
</script>

<template>
  <div>
    <div
      class="chart"
      aria-hidden="true"
      :style="{ '--lanes': lanes }"
    >
      <span
        v-for="year in years"
        :key="year"
        class="year"
        :style="{ left: place(year * 12) }"
      >{{ year }}</span>
      <span
        v-for="run in runs"
        :key="`${run.item.title}-${run.item.period}`"
        class="run length"
        :class="colourOf(run.item.organization)"
        :style="{ 'left': place(run.start), 'width': `calc(${place(run.end + (run.end === last - 1 ? 1 : 0))} - ${place(run.start)})`, '--lane': run.lane }"
      />
    </div>
    <ol>
      <li
        v-for="item in experience.items"
        :key="`${item.title}-${item.period}`"
      >
        <span
          class="run key"
          :class="colourOf(item.organization)"
          aria-hidden="true"
        />
        <div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.organization }}</p>
          <p>{{ item.period.replace(' - ', ' to ') }}</p>
        </div>
        <p class="summary">
          {{ experienceCopy[item.title] ?? item.summary }}
        </p>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.chart {
  position: relative;
  height: calc(var(--lanes) * 60px + 40px);
  margin-top: 40px;
}

.year {
  position: absolute;
  top: 0;
  bottom: 0;
  padding-left: 6px;
  border-left: 2px solid color-mix(in srgb, var(--ink) 30%, transparent);
  font-size: 1rem;
  line-height: 1;
}

.length {
  position: absolute;
  top: calc(36px + var(--lane) * 60px);
  height: 44px;
}

/* Flanges where one role hands over to the next. */
.length::before {
  position: absolute;
  top: -7px;
  bottom: -7px;
  left: 0;
  width: 7px;
  border-radius: 2px;
  background: var(--ink);
  content: '';
}

ol {
  margin-top: 24px;
}

li {
  display: grid;
  grid-template-columns: 12px 1fr;
  gap: 8px 20px;
  padding-block: 20px;
}

.key {
  grid-row: span 2;
  --to: to left;
}

h3 {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.2;
}

.summary {
  max-width: 56ch;
  color: var(--soft);
}

@media (min-width: 900px) {
  li {
    grid-template-columns: 12px 1fr 1fr;
    gap: 24px;
  }

  .key {
    grid-row: auto;
  }
}
</style>
