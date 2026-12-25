<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { data } from '../posts.data'

const { site } = useData()
const { posts, categories } = data
const selected = ref('全部')
const expanded = ref(false)
const pageSize = 6
const filtered = computed(() => selected.value === '全部'
  ? posts
  : posts.filter(post => post.category === selected.value)
)

function selectCategory(category: string) {
  selected.value = category
  expanded.value = false
}
</script>

<template>
  <main class="blog-home">
    <header class="banner">
      <div>
        <h1>XUCHENXU2004's Minecraft Blog</h1>
        <p>生存 · 科技模组 · 自动化 · 联机</p>
      </div>
      <img :src="withBase('/Enchanted_Book.gif')" alt="" width="108" height="108">
    </header>

    <div class="home-grid">
      <section aria-labelledby="recent-posts">
        <div class="feed-heading">
          <h2 id="recent-posts">{{ posts[0]?.updated ? '最近更新' : '文章列表' }}</h2>
          <div v-if="categories.length" class="filters" role="group" aria-label="按栏目筛选文章">
            <button
              v-for="category in ['全部', ...categories]" :key="category"
              type="button" :aria-pressed="selected === category"
              @click="selectCategory(category)"
            >{{ category }}</button>
          </div>
        </div>

        <div class="posts" aria-live="polite">
          <p v-if="!filtered.length" class="post-link">该栏目暂无攻略。</p>
          <article v-for="(post, index) in filtered" :key="post.url" v-show="expanded || index < pageSize">
            <a class="post-link" :href="withBase(post.url)">
              <div class="post-meta">
                <span>{{ post.category }}</span>
                <time v-if="post.updated" :datetime="post.updated">{{ post.updated.slice(0, 10) }} 更新</time>
              </div>
              <h3>{{ post.title }}</h3>
              <p v-if="post.summary">{{ post.summary }}</p>
            </a>
          </article>
          <button v-if="!expanded && filtered.length > pageSize" class="more" type="button" @click="expanded = true">
            查看其余 {{ filtered.length - pageSize }} 篇文章 ↓
          </button>
        </div>
      </section>

      <aside class="profile" aria-label="关于博主">
        <h2>
          <img :src="withBase('/web_logo.png')" alt="" width="32" height="32">
          {{ site.title }}
        </h2>
        <p>记录我的 Minecraft 生存、自动化设计与 IndustrialSurvival 整合包。</p>
        <a :href="withBase('/mc/pack/')">IndustrialSurvival <span aria-hidden="true">→</span></a>
        <a :href="withBase('/archive/')">旧站归档 <span aria-hidden="true">→</span></a>
      </aside>
    </div>
  </main>
</template>

<style scoped>
.blog-home {
  max-width: 1152px;
  margin: 0 auto;
  padding: 24px 32px 0;
  color: var(--vp-c-text-1);
}

.banner {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  overflow: hidden;
  padding: 18px 9% 18px 36px;
  border-radius: 16px;
  background: var(--vp-c-bg-soft);
}

.banner::before {
  position: absolute;
  right: 6%;
  width: 220px;
  height: 100%;
  background: var(--vp-home-hero-image-background-image);
  filter: blur(44px);
  opacity: 0.55;
  content: '';
}

/* 保持全屏飘雪，正文和交互控件在雪花前景。 */
.banner > *, .feed-heading, .post-link > *, .profile > *, .more {
  position: relative;
  z-index: 2;
}

h1 {
  font-size: clamp(24px, 3.2vw, 38px);
  line-height: 1.3;
  font-weight: 750;
  background: var(--vp-home-hero-name-background);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

.banner p {
  margin-top: 6px;
  color: var(--blog-detail-color);
  font-size: 17px;
}

.home-grid {
  display: grid;
  text-shadow: 0 0 2px var(--vp-c-bg), 0 0 5px var(--vp-c-bg);
  grid-template-columns: minmax(0, 1fr) 272px;
  align-items: start;
  gap: 24px;
  margin-top: 24px;
}

h2, h3 {
  font-size: 20px;
  font-weight: 650;
  line-height: 1.45;
  text-wrap: balance;
}

.feed-heading, .filters, .post-meta, .profile h2, .profile a {
  display: flex;
  align-items: center;
}

.feed-heading, .post-meta, .profile a {
  justify-content: space-between;
}

.feed-heading {
  gap: 12px;
  margin-bottom: 14px;
}

.feed-heading h2 {
  flex-shrink: 0;
}

.filters {
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 4px;
}

.filters button {
  border-radius: 8px;
  padding: 6px 8px;
  color: var(--blog-detail-color);
  font-size: 15px;
  font-weight: 500;
  white-space: nowrap;
}

.filters button[aria-pressed="true"] {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  font-weight: 650;
}

.posts {
  display: grid;
  gap: 14px;
}

.post-link, .profile, .more {
  display: block;
  padding: 19px 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg);
  box-shadow: 0 4px 16px rgb(0 0 0 / 4%);
}

.post-meta {
  margin-bottom: 6px;
  font-size: 14px;
  color: var(--blog-detail-color);
  font-variant-numeric: tabular-nums;
}

.post-meta span, .profile a, .more {
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.posts article:first-child h3 {
  font-size: 24px;
}

.post-link p, .profile p {
  margin-top: 6px;
  line-height: 1.7;
  color: var(--blog-detail-color);
}

.post-link:hover, .more:hover {
  border-color: var(--vp-c-brand-1);
}

.post-link:hover h3, .filters button:hover, .profile a:hover {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.more {
  padding-block: 12px;
}

.profile {
  background: var(--vp-c-bg-soft);
}

.profile h2 {
  gap: 10px;
  font-size: 18px;
}

.profile p {
  margin: 14px 0 20px;
  font-size: 15px;
}

.profile a {
  border-top: 1px solid var(--vp-c-divider);
  padding: 11px 0;
}

.profile a:last-child {
  padding-bottom: 0;
}

@media (max-width: 879px) {
  .home-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 639px) {
  .blog-home { padding: 12px 14px 0; }
  .banner { padding: 16px; }
  .banner::before { right: 0; width: 22%; filter: blur(24px); }
  .banner img { width: 17%; height: auto; }
  h1 { font-size: clamp(16px, 5.25vw, 29px); }
  .banner p { margin-top: 3px; font-size: 14px; }
  .home-grid { margin-top: 16px; }
  .feed-heading { display: block; margin-bottom: 10px; }
  .feed-heading h2 { font-size: 18px; margin: 0 0 6px 4px; }
  .filters { justify-content: space-between; flex-wrap: wrap; gap: 0; }
  .filters button { padding: 8px 1.6vw; font-size: 14px; }
  .post-link, .profile { padding: 14px 16px; }
  .posts { gap: 10px; }
  .posts article:first-child h3, h3 { font-size: 20px; }
  .post-link p { font-size: 15px; }
}
</style>
