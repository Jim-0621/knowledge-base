<script setup lang="ts">
import { withBase } from 'vitepress'
import { topics } from '../catalog'
import BookArt from './BookArt.vue'

function openSearch() {
  document.querySelector<HTMLButtonElement>('#local-search button')?.click()
}
</script>

<template>
  <main class="notes-home">
    <div class="intro">
      <div class="intro-copy">
        <h1>Jim's Notes<span aria-hidden="true">.</span></h1>
        <p>临渊羡鱼，不如退而织网</p>
        <button class="search-notes" type="button" aria-haspopup="dialog" @click="openSearch">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="10" cy="10" r="7.5"/><path d="m16 16 6 6"/>
          </svg>
          搜索笔记
          <kbd aria-hidden="true">Ctrl K</kbd>
        </button>
      </div>
      <BookArt />
    </div>

    <section aria-labelledby="notes-index">
      <h2 id="notes-index">笔记索引</h2>
      <div class="topic-row" v-for="topic in topics" :key="topic.id">
        <a class="topic-name" :href="withBase('/' + topic.id + '/')">
          <TopicIcon :id="topic.id" />{{ topic.name }}
          <span class="arrow" aria-hidden="true"><span class="vpi-arrow-right"></span></span>
        </a>
        <div class="shortcuts">
          <a v-for="note in topic.groups[0].notes" :key="note.slug"
            :href="withBase('/' + topic.id + '/' + note.slug + '.html')">{{ note.title }}</a>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.notes-home {
  max-width: 1184px;
  margin: 0 auto;
  padding: 0 40px;
}
.intro {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: clamp(32px, 5vh, 72px) 0 clamp(24px, 4vh, 60px);
}
.intro-copy { width: 52%; }
.book-art { width: 40%; max-width: 425px; margin-right: 1%; }
h1 {
  font-size: clamp(48px, 6.3vw, 82px);
  line-height: 1.13;
  letter-spacing: -.028em;
  font-weight: 735;
}
h1 span, .topic-icon { color: var(--vp-c-brand-1); }
.intro p { margin: 16px 0 32px; font-size: clamp(18px, 2vw, 25px); color: var(--vp-c-text-2); line-height: 1.5; }
.search-notes {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  max-width: 530px;
  height: 56px;
  padding: 0 17px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--notes-radius);
  color: var(--vp-c-text-2);
  font-size: 17px;
  background: var(--vp-c-bg);
  box-shadow: 0 2px 5px #08193206;
}
.search-notes:hover { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); }
kbd { margin-left: auto; font: 500 13px/24px var(--vp-font-family-base); padding: 0 7px; border: 1px solid var(--vp-c-divider); border-radius: 5px; background: var(--vp-c-bg-soft); }
h2 { font-weight: 700; font-size: 28px; line-height: 1.4; padding-bottom: 16px; }
section { border-bottom: 1px solid var(--vp-c-divider); }
.topic-row {
  position: relative;
  display: grid;
  align-items: center;
  grid-template-columns: 25% 1fr;
  border-top: 1px solid var(--vp-c-divider);
  padding: 0 44px 0 6px;
  min-height: clamp(70px, 8.6vh, 94px);
}
.topic-name { display: flex; align-items: center; gap: 16px; font-size: 21px; font-weight: 670; padding: 10px 0; }
.topic-icon { width: 31px; }
.arrow { position: absolute; right: 0; display: grid; place-items: center; width: 44px; height: 44px; color: var(--vp-c-text-2); font-size: 24px; }
.topic-name:hover, .topic-name:hover .arrow { color: var(--vp-c-brand-1); }
.shortcuts { display: flex; flex-wrap: wrap; gap: 8px 32px; padding-left: 36px; border-left: 1px solid var(--vp-c-divider); }
.shortcuts a { font-size: 17px; line-height: 1.6; color: var(--vp-c-brand-1); text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 5px; text-decoration-color: color-mix(in srgb, currentColor 50%, transparent); }
.shortcuts a:hover { color: var(--vp-c-brand-2); text-decoration-color: currentColor; }
@media (max-width: 767px) {
  .notes-home { padding: 0 22px; }
  .intro { position: relative; padding: 40px 0 34px; }
  .intro-copy { width: 100%; }
  h1 { font-size: clamp(34px, 9.6vw, 54px); }
  .book-art { position: absolute; top: 33px; right: -6px; width: 32%; max-width: 165px; margin: 0; }
  .intro p { font-size: 16px; margin: 10px 0 22px; }
  .search-notes { height: 46px; font-size: 16px; max-width: none; padding: 0 13px; gap: 10px; }
  .search-notes svg { width: 18px; }
  kbd { display: none; }
  h2 { font-size: 22px; padding-bottom: 12px; }
  .topic-row { display: block; padding: 5px 0 10px; }
  .topic-name { font-size: 18px; gap: 11px; }
  .topic-icon { width: 25px; }
  .arrow { right: -10px; font-size: 21px; }
  .shortcuts { gap: 0 18px; border: 0; padding: 0; }
  .shortcuts a { font-size: 15px; line-height: 2.2; }
}
</style>
