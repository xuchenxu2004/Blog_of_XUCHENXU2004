<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { copy, type Locale, type ThemeMode } from '../lib/site';
const props = defineProps<{ lang: Locale }>();
const t = copy[props.lang];
const mode = ref<ThemeMode>('system');
const menu = ref<HTMLDetailsElement | null>(null);
const modes: ThemeMode[] = ['system', 'light', 'dark'];
function change(next: ThemeMode) {
  mode.value = next;
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('xu-home-theme', next); } catch { /* optional preference */ }
  if (menu.value) menu.value.open = false;
}
onMounted(() => {
  const initial = document.documentElement.dataset.theme;
  if (initial && modes.includes(initial as ThemeMode)) mode.value = initial as ThemeMode;
});
</script>
<template>
  <details ref="menu" class="theme-control" @keydown.esc="menu && (menu.open = false)">
    <summary class="icon-button" :aria-label="`${t.theme}: ${t[mode]}`" :title="`${t.theme}: ${t[mode]}`">
      <svg v-if="mode === 'light'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M19 5l-1.4 1.4M6.4 17.6 5 19"/></svg>
      <svg v-else-if="mode === 'dark'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 14.2A9 9 0 0 1 9.8 3.2 9 9 0 1 0 20.8 14.2Z"/></svg>
      <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></svg>
    </summary>
    <div class="theme-menu">
      <button v-for="item in modes" :key="item" type="button" :aria-label="t[item]" :aria-pressed="mode === item" @click="change(item)">
        <span>{{ t[item] }}</span><span v-if="mode === item" aria-hidden="true">✓</span>
      </button>
    </div>
  </details>
</template>
