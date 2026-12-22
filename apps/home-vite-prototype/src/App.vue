<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { site } from './site.config.js'

const now = ref(new Date())
const mode = ref('system')
const systemDark = ref(false)
const dark = computed(() => mode.value === 'dark' || (mode.value === 'system' && systemDark.value))
const time = computed(() => new Intl.DateTimeFormat('zh-CN', {hour: '2-digit', minute: '2-digit', hour12: false}).format(now.value))
const date = computed(() => new Intl.DateTimeFormat('zh-CN', {month: 'long', day: 'numeric', weekday: 'long'}).format(now.value))
let ticker, query
function syncSystem() { systemDark.value = query.matches }
function toggleTheme() {
  mode.value = dark.value ? 'light' : 'dark'
  try { localStorage.setItem('personal-home-theme', mode.value) } catch {}
}
onMounted(() => {
  query = window.matchMedia('(prefers-color-scheme: dark)')
  syncSystem()
  query.addEventListener('change', syncSystem)
  try { const value = localStorage.getItem('personal-home-theme'); if (value === 'dark' || value === 'light') mode.value = value } catch {}
  ticker = window.setInterval(() => { now.value = new Date() }, 1000)
})
onUnmounted(() => { clearInterval(ticker); query?.removeEventListener('change', syncSystem) })
</script>

<template>
  <div class="site" :class="{ dark }">
    <header class="topbar wrap">
      <a class="wordmark" href="./" aria-label="返回个人主页">X<span>.</span></a>
      <nav aria-label="主导航">
        <a href="./" aria-current="page">主页</a>
        <a :href="site.knowledgeUrl">知识库 ↗</a>
        <a href="#about">关于</a>
      </nav>
      <button class="theme" type="button" :aria-label="dark ? '切换到浅色模式' : '切换到深色模式'" @click="toggleTheme">{{ dark ? '☀' : '☾' }}</button>
    </header>
    <main class="wrap">
      <section class="hero" id="about">
        <div class="hero-copy">
          <div class="identity"><img src="/avatar.png" alt="" width="54" height="54"/><span>你好，我是</span></div>
          <h1>{{ site.name }}<span>.</span></h1>
          <p class="subtitle">{{ site.subtitle }}</p>
          <p class="bio">{{ site.bio }}</p>
          <a :href="site.knowledgeUrl" class="primary">探索我的知识库 <span aria-hidden="true">↗</span></a>
        </div>
        <div class="time-panel" aria-label="本地时间">
          <div class="time-inner"><span>{{ date }}</span><time>{{ time }}</time></div>
          <div class="time-caption">LOCAL TIME <span aria-hidden="true">·</span> 本地时间</div>
        </div>
      </section>
      <div class="workspace-grid">
        <section class="knowledge panel" aria-labelledby="knowledge-title">
          <div class="entry-top"><span class="entry-icon" aria-hidden="true">▤</span><span class="entry-category">知识管理</span></div>
          <h2 id="knowledge-title">我的知识库</h2>
          <p>按知识主题整理学习笔记、技术实践与生活经验。</p>
          <a class="entry-main" :href="site.knowledgeUrl">进入知识库 <span aria-hidden="true">↗</span></a>
          <div v-if="site.knowledgeLinks.length" class="entry-links"><a v-for="item in site.knowledgeLinks" :key="item.name" :href="item.url">{{ item.name }} <span aria-hidden="true">↗</span></a></div>
        </section>
        <section class="links panel" aria-labelledby="links-title">
          <h2 id="links-title">其他据点</h2>
          <a v-for="item in site.links" :key="item.url" :href="item.url" class="link-row">
            <span class="link-icon" aria-hidden="true">{{ item.icon }}</span><span class="link-detail"><strong>{{ item.name }}</strong><small>{{ item.description }}</small></span><span class="arrow" aria-hidden="true">↗</span>
          </a>
        </section>
      </div>
    </main>
    <footer class="wrap footer"><span>© {{ now.getFullYear() }} {{ site.name }}</span><a href="https://github.com/xuchenxu2004/MyPersonalBlog">网站源码 ↗</a></footer>
  </div>
</template>
