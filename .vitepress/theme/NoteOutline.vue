<script setup lang="ts">
import { useData } from 'vitepress'
import { computed, nextTick, onMounted, onUnmounted, reactive, ref, watch } from 'vue'

interface Heading {
  title: string
  link: string
  children: Heading[]
  element: HTMLElement
}

const props = defineProps<{
  headers: Heading[]
  root?: boolean
  expanded?: Set<string>
  currentLink?: string
}>()
const open = props.expanded ?? reactive(new Set<string>())
const reading = ref('')
const current = computed(() => props.currentLink ?? reading.value)

function toggle(link: string) {
  if (open.has(link)) open.delete(link)
  else open.add(link)
}

function reveal(nodes: Heading[], hash: string): boolean {
  return nodes.some(node => {
    if (node.link === hash) return true
    if (!reveal(node.children, hash)) return false
    open.add(node.link)
    return true
  })
}

function revealHash() {
  if (!location.hash) return
  try {
    reveal(props.headers, decodeURIComponent(location.hash))
  } catch {
    // 外部链接的片段可能包含未转义的百分号。
    reveal(props.headers, location.hash)
  }
}

// 桌面端沿用主题的滚动高亮。手机弹层在每次打开时定位到阅读中的章节。
if (!props.expanded) {
  const { site } = useData()
  onMounted(() => {
    if (!props.root) {
      const headings = Array.from(document.querySelectorAll<HTMLElement>('.vp-doc :is(h2,h3,h4,h5,h6)[id]'))
      const offset = Number(site.value.scrollOffset) + 4
      const visible = headings.reverse().find(el => el.getBoundingClientRect().top <= offset)
      if (visible) {
        reading.value = '#' + visible.id
        reveal(props.headers, reading.value)
        nextTick(() => {
          const panel = document.querySelector('.VPLocalNavOutlineDropdown .items')
          const link = panel?.querySelector('[aria-current]')
          if (panel && link) {
            panel.scrollTop += link.getBoundingClientRect().top - panel.getBoundingClientRect().top - panel.clientHeight / 2
          }
        })
      }
    }
    if (!current.value) revealHash()
    window.addEventListener('hashchange', revealHash)
  })
  onUnmounted(() => window.removeEventListener('hashchange', revealHash))
  watch(() => props.headers, () => {
    open.clear()
    revealHash()
  })
}
</script>

<template>
  <ul class="note-outline" :class="{ nested: expanded }">
    <li v-for="node in headers" :key="node.link" :class="{ folded: !open.has(node.link) }">
      <div class="outline-row">
        <a class="outline-link" :href="node.link" :title="node.title"
          :aria-current="node.link === current ? 'location' : undefined"
          @click="node.element.focus({ preventScroll: true })">{{ node.title }}</a>
        <button v-if="node.children.length" type="button" class="expand"
          :aria-expanded="open.has(node.link)"
          :aria-label="(open.has(node.link) ? '收起' : '展开') + node.title"
          @click="toggle(node.link)">
          <span class="vpi-chevron-right" aria-hidden="true"></span>
        </button>
      </div>
      <NoteOutline v-if="node.children.length" v-show="open.has(node.link)"
        :headers="node.children" :expanded="open" :current-link="current" />
    </li>
  </ul>
</template>

<style scoped>
.note-outline { list-style: none; padding: 0; margin: 0; }
.nested { margin-left: 12px; border-left: 1px solid var(--vp-c-divider); padding-left: 3px; }
.outline-row { display: flex; align-items: center; border-radius: 6px; }
.outline-link {
  flex: 1;
  padding: 7px 8px;
  font-size: 14px;
  line-height: 1.45;
  color: var(--vp-c-text-2);
  overflow-wrap: anywhere;
}
.note-outline:not(.nested) > li > .outline-row > a { font-weight: 600; color: var(--vp-c-text-1); }
.outline-row:hover { background: var(--vp-c-bg-soft); }
.note-outline .outline-row .outline-link:is(:hover, .active, [aria-current]) { color: var(--vp-c-brand-1); }
.outline-row:has(.active, [aria-current]),
li.folded:has(> .nested :is(.active, [aria-current])) > .outline-row { background: var(--vp-c-brand-soft); }
.note-outline .outline-row .expand {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  color: var(--vp-c-text-2);
  border-radius: 6px;
}
.expand:hover { background: var(--vp-c-brand-soft); }
.expand[aria-expanded=true] span { transform: rotate(90deg); }
@media (max-width: 1279px) {
  .note-outline .outline-row .expand { width: 44px; height: 44px; }
  .outline-link { padding: 11px 10px; font-size: 15px; }
}
</style>
