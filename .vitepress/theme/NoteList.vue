<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import { computed } from 'vue'
import { topics } from '../catalog'

const props = defineProps<{ group?: number }>()
const { page } = useData()
const topic = computed(() => topics.find(t => page.value.relativePath.startsWith(t.id + '/'))!)
</script>

<template>
  <div class="note-list">
    <a v-for="note in topic.groups[props.group ?? 0].notes" :key="note.slug"
      :href="withBase('/' + topic.id + '/' + note.slug + '.html')">
      <strong>{{ note.title }}</strong>
      <span>{{ note.summary }}</span>
      <span class="vpi-arrow-right" aria-hidden="true"></span>
    </a>
  </div>
</template>
