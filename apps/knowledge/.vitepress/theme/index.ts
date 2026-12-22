import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import KnowledgeLayout from './KnowledgeLayout.vue'
import KnowledgeHome from './components/KnowledgeHome.vue'
import TopicDirectory from './components/TopicDirectory.vue'
import TagDirectory from './components/TagDirectory.vue'
import './style.css'

const theme: Theme = {
  extends: DefaultTheme,
  Layout: KnowledgeLayout,
  enhanceApp({ app }) {
    app.component('KnowledgeHome', KnowledgeHome)
    app.component('TopicDirectory', TopicDirectory)
    app.component('TagDirectory', TagDirectory)
  }
}

export default theme
