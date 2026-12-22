<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import DocBreadcrumb from './components/DocBreadcrumb.vue'
</script>
<template>
  <DefaultTheme.Layout>
    <template #doc-before><DocBreadcrumb/></template>
  </DefaultTheme.Layout>
</template>
