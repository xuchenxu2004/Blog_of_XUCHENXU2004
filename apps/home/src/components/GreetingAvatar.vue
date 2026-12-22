<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import { copy, site, type Locale } from '../lib/site';

const props = defineProps<{ lang: Locale }>();
const t = copy[props.lang];
const sayHello = ref(false);
const initial = site.name.charAt(0).toUpperCase();
const rest = site.name.slice(1);
let timeout: ReturnType<typeof setTimeout> | undefined;

function greet() {
  if (timeout) clearTimeout(timeout);
  sayHello.value = true;
  timeout = setTimeout(() => { sayHello.value = false; }, 2100);
}

onBeforeUnmount(() => { if (timeout) clearTimeout(timeout); });
</script>

<template>
  <div class="avatar-greeting">
    <div class="greeting-live" role="status" aria-live="polite" :class="{ 'greeting-visible': sayHello }">{{ sayHello ? t.helloMessage : '' }}</div>
    <button class="avatar avatar-button" type="button" :title="t.helloAction" :aria-label="t.helloAction" @click="greet">
      <img v-if="site.avatar" :src="site.avatar" width="92" height="92" alt="" />
      <span v-else class="avatar-mark" aria-hidden="true"><span class="avatar-mark-initial">{{ initial }}</span><span class="avatar-mark-rest">{{ rest }}</span><span class="avatar-mark-dot">.</span></span>
    </button>
  </div>
</template>
