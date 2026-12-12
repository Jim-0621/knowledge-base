<script setup lang="ts">
defineProps<{ id: string }>()
</script>

<template>
  <svg class="topic-icon" aria-hidden="true" viewBox="0 0 32 32" fill="none"
    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <g v-if="id === 'java'">
      <path d="M4 12h19v6a9 9 0 0 1-9 9h-1a9 9 0 0 1-9-9zM23 13h2a4 4 0 0 1 0 8h-2M3 28h22M9 8C6 5 12 4 9 1m5 7c-3-3 3-4 0-7m5 7c-3-3 3-4 0-7"/>
    </g>
    <g v-else-if="id === 'python'">
      <path d="M7 22H6c-5 0-5-12 0-12h10M10 10V6c0-5 12-5 12 0v6q0 4-4 4h-4q-4 0-4 4v6c0 5 12 5 12 0v-4M16 22h10c5 0 5-12 0-12h-1"/>
      <path stroke-width="2.6" d="M14 6.5h.1M18 25.5h.1"/>
    </g>
    <g v-else-if="id === 'csharp'">
      <path d="M16 2 28.5 9v14L16 30 3.5 23V9zM15 12a5 5 0 1 0 0 8"/>
      <path stroke-width="1.5" d="m20 12-2 8m6-8-2 8m-4-5.5h7m-8 3h7"/>
    </g>
    <path v-else d="m16 3 14 7-14 7-14-7zM2 16l14 7 14-7M2 22l14 7 14-7"/>
  </svg>
</template>
