<!-- .vitepress/theme/MyLayout.vue -->

<script setup lang="ts">
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { computed, nextTick, onMounted, onUnmounted, provide, ref } from 'vue'
import HomeSnow from './confetti.vue'
import MouseClick from "./MouseClick.vue";
import MouseFollower from "./MouseFollower.vue";
import backtotop from "./backtotop.vue"
import bsz from "./bsz.vue"

const { isDark, frontmatter } = useData()
const effectsKey = 'blog:home-effects'
const effectsEnabled = ref(true)
const reducedMotion = ref(true)
const showEffects = computed(() =>
  frontmatter.value.layout === 'home' && effectsEnabled.value && !reducedMotion.value
)

let motionQuery: MediaQueryList
function syncMotion() {
  reducedMotion.value = motionQuery.matches
}

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  syncMotion()
  motionQuery.addEventListener('change', syncMotion)
  try {
    effectsEnabled.value = localStorage.getItem(effectsKey) !== 'off'
  } catch {
    // 浏览器禁用本地存储时，开关仍在本次访问中生效。
  }
})

onUnmounted(() => motionQuery.removeEventListener('change', syncMotion))

function toggleEffects() {
  effectsEnabled.value = !effectsEnabled.value
  try {
    localStorage.setItem(effectsKey, effectsEnabled.value ? 'on' : 'off')
  } catch {
    // 保留当前页面的选择。
  }
}

const enableTransitions = () =>
  'startViewTransition' in document &&
  window.matchMedia('(prefers-reduced-motion: no-preference)').matches

provide('toggle-appearance', async ({ clientX: x, clientY: y }: MouseEvent) => {
  if (!enableTransitions()) {
    isDark.value = !isDark.value
    return
  }

  const clipPath = [
    `circle(0px at ${x}px ${y}px)`,
    `circle(${Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y)
    )}px at ${x}px ${y}px)`
  ]

  await document.startViewTransition(async () => {
    isDark.value = !isDark.value
    await nextTick()
  }).ready

  document.documentElement.animate(
    { clipPath: isDark.value ? clipPath.reverse() : clipPath },
    {
      duration: 300,
      easing: 'ease-in',
      fill: 'forwards',
      pseudoElement: `::view-transition-${isDark.value ? 'old' : 'new'}(root)`
    }
  )
})
</script>

<template>
  <DefaultTheme.Layout v-bind="$attrs">
    <template #nav-bar-content-after>
      <button
        v-if="frontmatter.layout === 'home'"
        class="snow-toggle"
        type="button"
        role="switch"
        aria-label="雪花和鼠标动效"
        :aria-checked="showEffects"
        :disabled="reducedMotion"
        :title="reducedMotion ? '系统已开启减少动态效果' : (showEffects ? '关闭雪花和鼠标动效' : '开启雪花和鼠标动效')"
        @click="toggleEffects"
      >
        <span aria-hidden="true">❄︎</span>
        <span class="snow-track"></span>
      </button>
    </template>
    <template #doc-footer-before>
      <backtotop />
    </template>
    <template #layout-top>
      <template v-if="showEffects">
        <HomeSnow />
        <MouseFollower class="home-particles" aria-hidden="true" />
        <MouseClick class="home-particles" aria-hidden="true" />
      </template>
    </template>
    <template #layout-bottom>
      <bsz />
    </template>
  </DefaultTheme.Layout>
</template>

<style scoped>
.home-particles {
  opacity: 0.35;
}

.snow-toggle {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-left: 20px;
  min-height: 40px;
  color: var(--vp-c-text-1);
  font-size: 18px;
}

.snow-toggle:hover:not(:disabled) {
  color: var(--vp-c-brand-1);
}

.snow-toggle:disabled {
  opacity: 0.65;
  cursor: default;
}

.snow-track {
  width: 32px;
  padding: 3px;
  border-radius: 10px;
  background: var(--vp-c-text-3);
}

.snow-track::before {
  content: '';
  display: block;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: white;
}

.snow-toggle[aria-checked="true"] .snow-track {
  background: var(--vp-c-brand-3);
}

.snow-toggle[aria-checked="true"] .snow-track::before {
  transform: translateX(12px);
}

@media (max-width: 959px) {
  .snow-toggle { margin-left: 14px; }
}

@media (max-width: 767px) {
  .snow-toggle { margin-left: 0; }
}
</style>

<style>
::view-transition-old(root),
::view-transition-new(root) {
  animation: none;
  mix-blend-mode: normal;
}

::view-transition-old(root),
.dark::view-transition-new(root) {
  z-index: 1;
}

::view-transition-new(root),
.dark::view-transition-old(root) {
  z-index: 9999;
}

.VPSwitchAppearance .check {
  transform: none !important;
}

/* 修正因视图过渡导致的月牙图标偏移 */
.VPSwitchAppearance .check .icon {
  top: -2px;
}
</style>
