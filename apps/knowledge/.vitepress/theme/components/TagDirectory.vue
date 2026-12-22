<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { data } from '../catalog.data'
import { flatten, trailFor } from '../catalog-client'

const notes = computed(() => flatten(data).filter(node => node.kind === 'article' && node.tags.length))
const tags = computed(() => {
  const counts = new Map<string, number>()
  for (const note of notes.value) for (const tag of new Set(note.tags)) counts.set(tag, (counts.get(tag) ?? 0) + 1)
  return [...counts].map(([label, count])=>({label,count})).sort((a,b)=>b.count-a.count||a.label.localeCompare(b.label,'zh-CN'))
})
const active = ref('')
const query = ref('')
const results = computed(() => notes.value.filter(note => (!active.value || note.tags.includes(active.value)) && [note.title,note.description,...note.tags].join(' ').toLowerCase().includes(query.value.trim().toLowerCase())).sort((a,b)=>(b.updated||'').localeCompare(a.updated||'')||a.title.localeCompare(b.title,'zh-CN')))
const locationLabel = (relativePath:string) => trailFor(data, relativePath).slice(0,-1).map(topic=>topic.title).join(' / ')
onMounted(() => {
  const requested = new URLSearchParams(window.location.search).get('tag')
  if(requested && tags.value.some(tag=>tag.label===requested)) active.value=requested
})
function selectTag(tag:string) {
  active.value=tag
  const url=new URL(window.location.href)
  if(tag)url.searchParams.set('tag',tag); else url.searchParams.delete('tag')
  window.history.replaceState(window.history.state,'',url)
}
</script>

<template>
  <main class="knowledge-home kb-tag-page">
    <header class="kb-hero"><div class="kb-hero-text"><h1>标签索引</h1><p>跨主题查找相关知识笔记。</p><div class="kb-stat"><span><strong>{{ tags.length }}</strong> 个标签</span><span><strong>{{ notes.length }}</strong> 篇带标签文档</span></div></div><a class="kb-guide" :href="withBase('/')">返回知识目录</a></header>
    <template v-if="tags.length">
      <div class="kb-tag-controls"><label for="kb-tag-search">搜索知识<input id="kb-tag-search" v-model="query" type="search" placeholder="标题、摘要或标签"></label><label for="kb-tag-select">按标签筛选<select id="kb-tag-select" :value="active" @change="selectTag(($event.target as HTMLSelectElement).value)"><option value="">全部标签</option><option v-for="tag in tags" :key="tag.label" :value="tag.label">{{ tag.label }}（{{ tag.count }}）</option></select></label></div>
      <p class="kb-tag-count" role="status">{{ results.length }} 篇文档</p>
      <div v-if="results.length" class="kb-note-list"><a v-for="note in results" :key="note.url" :href="withBase(note.url)" class="kb-note-row"><div><small class="kb-tag-location">{{ locationLabel(note.relativePath) }}</small><strong>{{ note.title }}</strong><p v-if="note.description">{{ note.description }}</p><div class="kb-note-tags"><span v-for="tag in note.tags" :key="tag">{{ tag }}</span></div></div><time v-if="note.updated" :datetime="note.updated">{{ note.updated }}</time></a></div>
      <div v-else class="kb-empty">没有符合当前筛选条件的文档。</div>
    </template>
    <div v-else class="kb-empty">暂未收录带标签的知识笔记。</div>
  </main>
</template>
