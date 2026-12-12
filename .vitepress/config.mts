import { defineConfig } from 'vitepress'
import { fileURLToPath } from 'node:url'
import { sidebar, topics } from './catalog'

export default defineConfig({
  title: "Jim's Notes",
  description: '欢迎来到我的知识库！沉淀 Java、Python、C# 与系统架构的学习笔记与实战经验。',
  lang: 'zh-CN',
  base: '/knowledge-base/', // 注意前后都有斜杠
  lastUpdated: true,
  cleanUrls: false,

  // 网页图标 / 站点元信息
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/knowledge-base/favicon.svg' }],
    ['link', { rel: 'apple-touch-icon', href: '/knowledge-base/favicon.svg' }],
    ['link', { rel: 'mask-icon', href: '/knowledge-base/favicon.svg', color: '#00866b' }],
    ['meta', { name: 'theme-color', content: '#00866b' }],
    ['meta', { name: 'author', content: 'Jim' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: "Jim's Notes | 个人技术知识库" }],
    ['meta', { property: 'og:description', content: '沉淀 Java、Python、C# 与系统架构的学习笔记与实战经验。' }],
  ],

  vite: {
    resolve: {
      // 桌面与手机共用 VitePress 的标题树和锚点，只替换目录项渲染。
      alias: { './VPDocOutlineItem.vue': fileURLToPath(new URL('./theme/NoteOutline.vue', import.meta.url)) },
    },
  },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: "Jim's Notes",

    nav: [
      { text: '首页', link: '/' },
      ...topics.map(({ id, name }) => ({
        text: name, link: '/' + id + '/', activeMatch: '^/' + id + '/',
      })),
    ],
    sidebar,
    outline: {
      level: 'deep', // 会自动显示 H2 到 H6 的所有标题
      label: '本页目录',
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Jim-0621/knowledge-base' },
    ],

    // 本地全文搜索
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索笔记', buttonAriaLabel: '搜索笔记' },
          modal: {
            noResultsText: '无法找到相关结果',
            resetButtonTitle: '清除查询条件',
            displayDetails: '显示详细列表',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },

    // 中文界面文案
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '返回顶部',
    langMenuLabel: '切换语言',
    docFooter: { prev: '上一篇', next: '下一篇' },

    lastUpdated: {
      text: '最后更新于',
      formatOptions: { dateStyle: 'short', timeStyle: 'short' },
    },

    footer: {
      message: '基于 VitePress 构建 · 内容仅供个人学习记录',
      copyright: `Copyright © 2024-${new Date().getFullYear()} Jim`,
    },
  },

  markdown: {
    lineNumbers: true,
    config(md) {
      // 宽表格独立滚动，不让无断点的变量名撑开整页。
      md.renderer.rules.table_open = () => '<div class="table-scroll" tabindex="0"><table>\n'
      md.renderer.rules.table_close = () => '</table></div>\n'

      // 分类标题含图标组件和旧锚点，读屏时只读标题文字。
      md.core.ruler.push('topic-permalink', state => {
        const { frontmatter } = state.env
        if (frontmatter?.pageClass !== 'topic-page') return
        const heading = state.tokens.findIndex(t => t.type === 'heading_open' && t.tag === 'h1')
        const anchor = state.tokens[heading + 1]?.children?.find(t => t.attrGet('class') === 'header-anchor')
        anchor?.attrSet('aria-label', frontmatter.title + '的永久链接')
      })
    },
    image: { lazyLoading: true },
    container: {
      tipLabel: '提示',
      warningLabel: '注意',
      dangerLabel: '警告',
      infoLabel: '信息',
      detailsLabel: '详细信息',
    },
  },

  ignoreDeadLinks: [
    // 正则表达式匹配
    /^http:\/\/localhost/,
  ],
})
