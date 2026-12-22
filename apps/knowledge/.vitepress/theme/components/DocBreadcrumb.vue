<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { data } from '../catalog.data'
import { trailFor } from '../catalog-client'
const { page } = useData()
const trail = computed(() => trailFor(data, page.value.relativePath))
const current = computed(() => trail.value.at(-1))
</script>
<template>
  <div v-if="trail.length" class="kb-doc-context">
    <nav aria-label="所在知识目录" class="kb-breadcrumb">
      <a :href="withBase('/')">知识目录</a>
      <template v-for="(node, index) in trail" :key="node.url">
        <span aria-hidden="true" class="kb-breadcrumb-divider">/</span>
        <span v-if="index === trail.length - 1" aria-current="page">{{ node.title }}</span>
        <a v-else :href="withBase(node.url)">{{ node.title }}</a>
      </template>
    </nav>
    <div v-if="current?.kind==='article' && (current.created || current.updated || current.tags.length)" class="kb-doc-meta">
      <time v-if="current.created" :datetime="current.created">创建于 {{ current.created }}</time>
      <time v-if="current.updated" :datetime="current.updated">更新于 {{ current.updated }}</time>
      <div class="kb-note-tags" v-if="current.tags.length"><a v-for="tag in current.tags" :key="tag" :href="withBase('/tags/')+'?tag='+encodeURIComponent(tag)">{{ tag }}</a></div>
    </div>
  </div>
</template>
