<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { data } from '../posts.data'

const props = defineProps<{ category?: string; archive?: boolean }>()
const groups = computed(() => {
  const items = props.archive ? data.archive : data.posts.filter(post => post.category === props.category)
  return [...new Set(items.map(post => post.category))].map(category => ({
    category, items: items.filter(post => post.category === category)
  }))
})
</script>

<template>
  <div class="collection">
    <p v-if="!groups.length">该栏目暂无攻略。</p>
    <section v-for="group in groups" :key="group.category">
      <h2 v-if="archive">{{ group.category }}</h2>
      <ul>
        <li v-for="post in group.items" :key="post.url">
          <a :href="withBase(post.url)">{{ post.title }}</a>
          <p v-if="post.summary">{{ post.summary }}</p>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.collection li { margin-bottom: 12px; }
.collection li p { margin: 2px 0; color: var(--vp-c-text-2); font-size: 14px; }
</style>
