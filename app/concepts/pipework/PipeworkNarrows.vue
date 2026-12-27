<script setup lang="ts">
import { review } from './copy'

// Half the height of the pipe before and after it narrows.
const wide = 84
const narrow = 24

// A band along the pipe between two shares of its height, from -1 (top edge)
// to 1 (bottom edge).
const band = (top: number, bottom: number) =>
  `M-240 ${top * wide}H660L780 ${top * narrow}H1680V${bottom * narrow}H780L660 ${bottom * wide}H-240Z`

const capsules = [[330, -46], [430, 2], [350, 48], [520, -40], [590, 24], [500, 50], [240, 4], [130, -34], [150, 44], [-40, 40], [-90, -20], [30, 0], [890, 0]]
</script>

<template>
  <figure class="red">
    <svg
      viewBox="-240 -100 1920 200"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="A wide pipe full of changes narrows to a thin one that lets through one at a time."
    >
      <path
        class="base"
        :d="band(-1, 1)"
      />
      <path
        class="shine"
        :d="band(-0.62, -0.38)"
      />
      <path
        class="shade"
        :d="band(0.6, 1)"
      />
      <rect
        class="flange"
        x="640"
        :y="-wide - 10"
        width="16"
        :height="(wide + 10) * 2"
        rx="2"
      />
      <rect
        class="flange"
        x="784"
        :y="-narrow - 10"
        width="16"
        :height="(narrow + 10) * 2"
        rx="2"
      />
      <g
        v-for="[x, y] in capsules"
        :key="`${x}-${y}`"
        class="capsule"
        :transform="`translate(${x} ${y})`"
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
    </svg>
    <figcaption>
      <span>{{ review.wide }}<span class="sr-only">, compared with</span></span>
      <span>{{ review.narrow }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
svg {
  display: block;
  width: 100%;
  height: max(130px, min(14vw, 230px), 10.5vw);
}

.base { fill: var(--c); }
.shine { fill: var(--c-light); }
.shade { fill: var(--c-dark); }
.flange { fill: var(--ink); }

.capsule rect {
  fill: #fff;
  stroke: #10222c;
  stroke-width: 5;
}

.capsule path {
  fill: none;
  stroke: #10222c;
  stroke-width: 4;
  stroke-linecap: round;
}

figcaption {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  padding: 14px var(--page) 0;
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.25;
}

figcaption span:last-child {
  text-align: right;
}
</style>
