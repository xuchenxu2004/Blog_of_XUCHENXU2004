<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { copy, type Locale } from '../lib/site';
import PointerEffects from './PointerEffects.vue';

const props = defineProps<{ lang: Locale }>();
const t = copy[props.lang];
const enabled = ref(true);
const mounted = ref(false);
const reduced = ref(false);
const inView = ref(true);
const visible = ref(true);
const layer = ref<HTMLDivElement | null>(null);
const active = computed(() => mounted.value && enabled.value && !reduced.value);
const label = computed(() => reduced.value ? t.snowReduced : enabled.value ? t.snowOff : t.snowOn);
let observer: IntersectionObserver | undefined;
let media: MediaQueryList | undefined;

// A deterministic distribution avoids start-up flashes and makes SSR safe.
const flakes = Array.from({ length: 50 }, (_, i) => {
  const crystal = i % 9 === 0;
  const size = crystal ? 10 + (i % 5) : 2 + ((i * 7) % 12) / 3;
  return {
    crystal,
    style: {
      '--flake-left': `${(i * 37.3 + 4) % 100}%`,
      '--flake-size': `${size}px`,
      '--flake-duration': `${9 + (i * 3.7) % 9}s`,
      '--flake-delay': `${-((i * 2.29 + 1) % 18)}s`,
      '--flake-drift': `${(-1) ** i * (20 + (i * 13) % 70)}px`,
      '--flake-opacity': `${.4 + (i % 7) * .065}`,
    },
  };
});

function syncMotion() { reduced.value = media?.matches ?? false; }
function syncVisibility() { visible.value = !document.hidden; }
function toggle() {
  enabled.value = !enabled.value;
  try { localStorage.setItem('xu-home-snow', enabled.value ? 'on' : 'off'); } catch { /* optional preference */ }
}
onMounted(() => {
  try { enabled.value = localStorage.getItem('xu-home-snow') !== 'off'; } catch { /* optional preference */ }
  media = window.matchMedia('(prefers-reduced-motion: reduce)');
  syncMotion();
  media.addEventListener('change', syncMotion);
  syncVisibility();
  document.addEventListener('visibilitychange', syncVisibility);
  const hero = layer.value?.closest('.hero');
  if (hero && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => { inView.value = entries[0]?.isIntersecting ?? true; });
    observer.observe(hero);
  }
  mounted.value = true;
});
onBeforeUnmount(() => {
  observer?.disconnect();
  media?.removeEventListener('change', syncMotion);
  document.removeEventListener('visibilitychange', syncVisibility);
});
</script>

<template>
  <PointerEffects v-if="active" />
  <div ref="layer" class="snow-layer" :class="{ 'snow-paused': !inView || !visible }" aria-hidden="true">
    <template v-if="active">
      <span v-for="(flake, i) in flakes" :key="i" class="snowflake-track" :style="flake.style">
        <span v-if="flake.crystal" class="snowflake snowflake-crystal">❄</span>
        <span v-else class="snowflake snowflake-dot"></span>
      </span>
    </template>
  </div>
  <button class="snow-toggle" type="button" :aria-label="label" :title="label" :aria-pressed="active" :disabled="reduced" @click="toggle">
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7M9 4l3 3 3-3M9 20l3-3 3 3M3.6 10.5l4.1-1.1-1.1-4.1M20.4 13.5l-4.1 1.1 1.1 4.1M6.6 18.7l1.1-4.1-4.1-1.1M17.4 5.3l-1.1 4.1 4.1 1.1" />
    </svg>
    <span class="snow-indicator" aria-hidden="true"></span>
  </button>
</template>
