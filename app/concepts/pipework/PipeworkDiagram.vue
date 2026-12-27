<script setup lang="ts">
import type { Point } from './geometry'
import { isVerticalAt, pipePath, routeAfter, shareOfRoute } from './geometry'

type Valve = { at: Point, label: Point, anchor: 'start' | 'middle' | 'end' }
type End = { at: Point, anchor: 'start' | 'end' }
type Plan = {
  width: number
  height: number
  route: Point[]
  sections: Point[][]
  valves: Valve[]
  ticket: End
  review: End
}

const props = defineProps<{
  plan: Plan
  names: string[]
  // Index of the first shut valve, or -1.
  shutAt: number
  shut: boolean[]
  // Changes whenever a new ticket is sent.
  run: number
}>()

const emit = defineEmits<{ toggle: [index: number] }>()

const radius = 40
const layers = [
  { name: 'base', width: 44, offset: 0 },
  { name: 'shade', width: 9, offset: 17.5 },
  { name: 'shine', width: 6, offset: -10 }
]

const colours = ['blue', 'green', 'yellow', 'red']

const joints = computed(() => props.plan.sections.map(section => section[0]!))
const dryRoute = computed(() => props.shutAt < 0 ? null : routeAfter(props.plan.route, props.plan.valves[props.shutAt]!.at))

const stop = computed(() => props.shutAt < 0
  ? 0.965
  : shareOfRoute(props.plan.route, props.plan.valves[props.shutAt]!.at, radius) - 0.035)

const share = (value: number, total: number) => `${(value / total) * 100}%`
</script>

<template>
  <div
    class="diagram"
    :style="{ aspectRatio: `${plan.width} / ${plan.height}` }"
  >
    <svg
      :viewBox="`0 0 ${plan.width} ${plan.height}`"
      aria-hidden="true"
    >
      <g
        v-for="(section, index) in plan.sections"
        :key="colours[index]"
        :class="colours[index]"
      >
        <path
          v-for="layer in layers"
          :key="layer.name"
          :class="layer.name"
          :d="pipePath(section, radius, layer.offset)"
          :stroke-width="layer.width"
        />
      </g>
      <g
        v-if="dryRoute"
        class="dry"
      >
        <path
          v-for="layer in layers"
          :key="layer.name"
          :class="layer.name"
          :d="pipePath(dryRoute, radius, layer.offset)"
          :stroke-width="layer.width"
        />
      </g>

      <g
        v-for="joint in joints"
        :key="joint.join()"
        :transform="`translate(${joint.join()}) rotate(${isVerticalAt(plan.route, joint) ? 90 : 0})`"
      >
        <rect
          class="flange"
          x="-13"
          y="-30"
          width="11"
          height="60"
          rx="2"
        />
        <rect
          class="flange"
          x="2"
          y="-30"
          width="11"
          height="60"
          rx="2"
        />
      </g>

      <g
        :key="run"
        class="capsule"
        :style="{ 'offsetPath': `path('${pipePath(plan.route, radius)}')`, '--stop': `${stop * 100}%` }"
      >
        <rect
          x="-32"
          y="-15"
          width="64"
          height="30"
          rx="15"
        />
        <path d="M-12 -4H12M-12 5H5" />
      </g>

      <g
        v-for="(valve, index) in plan.valves"
        :key="names[index]"
        :transform="`translate(${valve.at.join()})`"
      >
        <rect
          v-if="shut[index]"
          class="gate"
          :transform="`rotate(${isVerticalAt(plan.route, valve.at) ? 90 : 0})`"
          x="-7"
          y="-44"
          width="14"
          height="88"
          rx="3"
        />
        <g
          class="wheel"
          :class="{ shut: shut[index] }"
        >
          <circle r="34" />
          <path d="M0 -34V34M-29.4 -17L29.4 17M-29.4 17L29.4 -17" />
          <circle
            class="hub"
            r="9"
          />
        </g>
        <text
          :x="valve.label[0]"
          :y="valve.label[1]"
          :text-anchor="valve.anchor"
        >
          <tspan class="name">{{ names[index] }}</tspan>
          <tspan
            :x="valve.label[0]"
            dy="25"
          >{{ shut[index] ? 'Shut' : 'Open' }}</tspan>
        </text>
      </g>

      <text
        :x="plan.ticket.at[0]"
        :y="plan.ticket.at[1]"
        :text-anchor="plan.ticket.anchor"
      >Ticket in</text>
      <text
        :x="plan.review.at[0]"
        :y="plan.review.at[1]"
        :text-anchor="plan.review.anchor"
      >To review</text>
    </svg>

    <button
      v-for="(valve, index) in plan.valves"
      :key="names[index]"
      type="button"
      role="switch"
      :aria-checked="!shut[index]"
      :aria-label="`${names[index]} valve open`"
      :style="{ left: share(valve.at[0], plan.width), top: share(valve.at[1], plan.height), width: share(96, plan.width) }"
      @click="emit('toggle', index)"
    />
  </div>
</template>

<style scoped>
.diagram {
  position: relative;
}

svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

svg path {
  fill: none;
}

.base { stroke: var(--c); }
.shade { stroke: var(--c-dark); }
.shine { stroke: var(--c-light); }

.flange {
  fill: var(--ink);
}

.capsule {
  offset-distance: var(--stop);
  animation: travel 3.6s cubic-bezier(0.45, 0, 0.3, 1);
}

.capsule rect {
  fill: #fff;
  stroke: #10222c;
  stroke-width: 4;
}

.capsule path {
  stroke: #10222c;
  stroke-width: 4;
  stroke-linecap: round;
}

@keyframes travel {
  from { offset-distance: 0%; }
  to { offset-distance: var(--stop); }
}

.wheel {
  transition: transform 0.5s cubic-bezier(0.3, 0, 0.2, 1);
}

.wheel.shut {
  transform: rotate(150deg);
}

.wheel circle {
  fill: var(--wall);
  stroke: var(--ink);
  stroke-width: 10;
}

.wheel path {
  stroke: var(--ink);
  stroke-width: 6;
}

.wheel .hub {
  stroke-width: 6;
}

.gate {
  fill: var(--ink);
  stroke: var(--wall);
  stroke-width: 3;
}

text {
  fill: var(--ink);
  font-size: 21px;
}

.name {
  font-size: 25px;
  font-weight: 700;
}

button {
  position: absolute;
  aspect-ratio: 1;
  min-width: 48px;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  cursor: pointer;
}
</style>
