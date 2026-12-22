<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { data } from '../catalog.data'
import { flatten } from '../catalog-client'

const all = computed(() => flatten(data))
const totalNotes = computed(() => all.value.filter(node => node.kind === 'article').length)
const subtopics = computed(() => all.value.filter(node => node.kind === 'topic').length - data.length)
const recent = computed(() => all.value.filter(node=>node.kind==='article'&&node.updated)
  .sort((a,b)=>b.updated!.localeCompare(a.updated!)).slice(0,5))
</script>

<template>
  <main class="knowledge-home">
    <header class="kb-hero">
      <div class="kb-hero-text">
        <h1>知识库</h1>
        <p>系统整理学习笔记、实践经验与跨主题知识。</p>
        <div class="kb-stat" aria-label="知识库目录统计">
          <span><strong>{{ data.length }}</strong> 个主题</span>
          <span><strong>{{ subtopics }}</strong> 个子目录</span>
          <span><strong>{{ totalNotes }}</strong> 篇文档</span>
        </div>
      </div>
      <a class="kb-guide" :href="withBase('/guide/')">
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h10l4 4v12H5zM15 4v5h4M9 13h6M9 17h6"/></svg>
        内容维护
      </a>
    </header>
    <section aria-labelledby="topic-heading">
      <div class="kb-section-title"><h2 id="topic-heading">知识目录</h2></div>
      <div class="kb-topic-grid">
        <article v-for="topic in data" :key="topic.url" class="kb-topic-card">
          <a class="kb-topic-heading" :href="withBase(topic.url)">
            <span class="kb-topic-symbol" aria-hidden="true"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M3 6h7l2 2h9v12H3zM3 6V4h7l2 2h7v2"/></svg></span>
            <h3>{{ topic.title }}</h3>
            <svg class="kb-chevron" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>
          </a>
          <p>{{ topic.description }}</p>
          <ul class="kb-topic-links">
            <li v-for="child in topic.children.filter(node => node.kind === 'topic')" :key="child.url"><a :href="withBase(child.url)">{{ child.title }}</a></li>
          </ul>
          <a v-if="topic.children.some(node=>node.kind==='article')" class="kb-extra-link" :href="withBase(topic.url)">查看主题文档 →</a>
          <footer class="kb-topic-footer">{{ topic.articleCount }} 篇文档</footer>
        </article>
      </div>
    </section>
    <section v-if="recent.length" class="kb-recent" aria-labelledby="recent-heading">
      <div class="kb-section-title"><h2 id="recent-heading">最近更新</h2></div>
      <div class="kb-note-list">
        <a v-for="note in recent" :key="note.url" :href="withBase(note.url)" class="kb-note-row">
          <div><strong>{{ note.title }}</strong><p v-if="note.description">{{ note.description }}</p></div>
          <time :datetime="note.updated!">{{ note.updated }}</time>
        </a>
      </div>
    </section>
  </main>
</template>
