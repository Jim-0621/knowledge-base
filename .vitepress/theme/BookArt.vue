<template>
  <svg viewBox="0 0 460 310" fill="none" class="book-art" aria-hidden="true"
    stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <linearGradient id="leaf" x2=".2" y2="1">
        <stop stop-color="var(--vp-c-bg)" />
        <stop offset="1" stop-color="var(--paper)" />
      </linearGradient>
    </defs>
    <!-- 制图辅助线 -->
    <g opacity=".68">
      <path d="m12 194 334 94m-292-51 338-166M45 85v163M347 40v233M255 6l178 92M15 94l71-35M305 299l125-78"/>
      <path stroke-dasharray="5 5" d="M45 83 310 214l101-46M48 228l217 51 146-85L268 14 49 119m215 154V126M411 165v88"/>
      <path d="M41 89 49 77m-8 158 8-14M341 54l13-9m-13 202 13-10M263 7l6 14m137 222 10-16"/>
    </g>
    <g stroke-width="2.4">
      <path d="M70 201Q101 130 157 61q51-27 107 39 46-39 119 12l-69 125q-67-46-127 4-41-51-117-40Z" fill="var(--edge)" />
      <path d="M80 188q74-16 111 39 52-51 127-2l57-125q-65-44-111 0-60-68-107-39Z" fill="var(--vp-c-bg)"/>
      <path d="M74 177q75-19 119 46 57-54 126-10l53-124q-60-27-108 11-52-65-107-39Z" fill="var(--paper)"/>
      <path d="M94 168q64-17 99 55 46-66 119-25l54-124q-55-23-102 26-36-69-118-49Z" fill="var(--vp-c-bg)"/>
      <path d="M193 223Q155 136 76 149L139 35q90-18 125 65 44-54 116-51l-55 124q-80-2-132 50Z" fill="url(#leaf)" />
      <path d="m193 223 71-123"/>
      <path d="M257 199q24-9 46 1l-20 61-10-19-34 7z" fill="var(--edge)"/>
    </g>
    <g stroke-width="4.5" stroke="var(--vp-c-text-1)">
      <path d="m157 77-24 8 15 17m39-17 13 18-21 7m-1-41-21 47"/>
    </g>
    <g stroke-width="2.25">
      <path d="M285 94q24-19 59-22m-68 40q24-19 59-22m-68 40q24-19 59-22m-68 40q19-15 41-19"/>
      <path d="M72 45h16m-8-8v16M389 164h26m-13-13v26M200 22h12m-6-6v12M106 258h18m-9-9v18"/>
    </g>
  </svg>
</template>

<style scoped>
.book-art {
  --paper: #dbfff2;
  --edge: #a1eed4;
  color: #06453e;
}
.dark .book-art {
  --paper: #28345d;
  --edge: #6176c2;
  color: #bec7ff;
}
</style>
