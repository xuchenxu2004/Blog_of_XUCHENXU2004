<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { data } from '../catalog.data'
import { trailFor } from '../catalog-client'
const { page } = useData()
const current = computed(() => trailFor(data, page.value.relativePath).at(-1))
const sections = computed(() => (current.value?.children ?? []).filter(node => node.kind === 'topic'))
const articles = computed(() => (current.value?.children ?? []).filter(node => node.kind === 'article'))
</script>

<template>
  <div v-if="current" class="kb-directory vp-raw">
    <section v-if="sections.length">
      <h2 class="kb-directory-title">子目录</h2>
      <div class="kb-subtopic-grid">
        <a v-for="section in sections" :key="section.url" :href="withBase(section.url)" class="kb-subtopic-card">
          <div class="kb-subtopic-head"><strong>{{ section.title }}</strong><span aria-hidden="true">›</span></div>
          <p v-if="section.description">{{ section.description }}</p>
          <span class="kb-subtopic-count">{{ section.articleCount }} 篇文档</span>
        </a>
      </div>
    </section>
    <section v-if="articles.length">
      <h2 class="kb-directory-title">文档</h2>
      <div class="kb-note-list">
        <a v-for="note in articles" :key="note.url" :href="withBase(note.url)" class="kb-note-row">
          <div><strong>{{ note.title }}</strong><p v-if="note.description">{{ note.description }}</p><div v-if="note.tags.length" class="kb-note-tags"><span v-for="tag in note.tags" :key="tag">{{ tag }}</span></div></div>
          <time v-if="note.updated" :datetime="note.updated">{{ note.updated }}</time>
        </a>
      </div>
    </section>
    <div v-if="!sections.length && !articles.length" class="kb-empty">暂未收录文档。</div>
  </div>
</template>
