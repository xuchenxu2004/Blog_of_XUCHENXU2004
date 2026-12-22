<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue';
import { copy, type Locale } from '../lib/site';

const props = defineProps<{ lang: Locale; target?: string }>();
const t = copy[props.lang];
const visible = ref(false);
function syncVisibility() {
  visible.value = window.scrollY > Math.max(window.innerHeight * 0.7, 420);
}
onMounted(() => {
  syncVisibility();
  window.addEventListener('scroll', syncVisibility, { passive: true });
  window.addEventListener('resize', syncVisibility, { passive: true });
});
onBeforeUnmount(() => {
  window.removeEventListener('scroll', syncVisibility);
  window.removeEventListener('resize', syncVisibility);
});
</script>

<template>
  <a v-if="visible" :href="props.target || '#home'" class="back-to-top" :title="t.top" :aria-label="t.top">
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5h14M6 14l6-6 6 6M12 8v12"/></svg>
  </a>
</template>
