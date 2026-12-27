<script setup lang="ts">
const colorMode = useColorMode()
const next = computed(() => colorMode.value === 'dark' ? 'light' : 'dark')
</script>

<template>
  <ClientOnly>
    <button
      type="button"
      class="theme-toggle"
      :aria-label="`Switch to ${next} mode`"
      @click="colorMode.preference = next"
    >
      <UIcon :name="next === 'dark' ? 'i-lucide-moon' : 'i-lucide-sun'" />
    </button>
    <template #fallback>
      <span class="theme-toggle" />
    </template>
  </ClientOnly>
</template>

<style scoped>
.theme-toggle {
  display: inline-grid;
  place-items: center;
  width: 44px;
  height: 44px;
  font-size: 20px;
  cursor: pointer;
}
</style>
