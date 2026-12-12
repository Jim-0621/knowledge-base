import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import TopicIcon from './TopicIcon.vue'
import NoteList from './NoteList.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('TopicIcon', TopicIcon)
    app.component('NoteList', NoteList)
  },
} satisfies Theme
