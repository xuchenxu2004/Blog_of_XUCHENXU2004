<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { copy, wallpapers, type Locale } from '../lib/site';
const props = defineProps<{ lang: Locale }>();
const t = copy[props.lang];
const index = ref(0);
const active = computed(() => wallpapers[index.value]!);
function apply() {
  const { id, src, position } = active.value;
  const root = document.documentElement;
  root.dataset.wallpaper = id;
  root.style.setProperty('--wallpaper-image', src ? `url("${src}")` : 'none');
  root.style.setProperty('--wallpaper-position', position);
  try { localStorage.setItem('xu-home-wallpaper', id); } catch { /* optional preference */ }
}
function step(by: number) {
  index.value = (index.value + by + wallpapers.length) % wallpapers.length;
  apply();
}
onMounted(() => {
  try {
    const stored = localStorage.getItem('xu-home-wallpaper');
    const found = wallpapers.findIndex(item => item.id === stored);
    if (found >= 0) index.value = found;
  } catch { /* optional preference */ }
  apply();
});
</script>
<template>
  <div class="wallpaper-control" :aria-label="t.wallpaper">
    <button class="wallpaper-arrow" type="button" :aria-label="t.prev" :title="t.prev" @click="step(-1)"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button>
    <div class="wallpaper-label" aria-live="polite"><strong>{{ active.title[lang] }}</strong><small>{{ active.note[lang] }}</small></div>
    <button class="wallpaper-arrow" type="button" :aria-label="t.next" :title="t.next" @click="step(1)"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>
  </div>
</template>
