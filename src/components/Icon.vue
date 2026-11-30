<script setup>
defineProps({ name: String })
const paths = {
  code: 'm8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 22',
  mail: 'M4 5h16v14H4zM4 6l8 7 8-7',
  github: 'M9 19c-4 1-4-2-6-2m12 5v-4c0-1 .2-2-.6-2.5 3-.3 5.6-1.5 5.6-6A4.7 4.7 0 0 0 19 6a4.3 4.3 0 0 0-.1-3s-1-.3-3.5 1a12 12 0 0 0-6.8 0C6 2.7 5 3 5 3a4.3 4.3 0 0 0-.1 3A4.7 4.7 0 0 0 4 9.5c0 4.5 2.6 5.7 5.6 6C8.8 16 9 17 9 18v4',
  linkedin: 'M5 9v11M5 4v.2M10 20V9h4v2c1-3 6-3 6 2v7M3 9h4M3 20h4',
  check: 'm5 12 4 4L19 6',
  layers: 'm12 3 10 5-10 5L2 8zm-10 9 10 5 10-5M2 16l10 5 10-5',
  mobile: 'M7 2h10v20H7zM11 18h2',
  globe: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z',
  copy: 'M9 9h12v12H9zM5 15H3V3h12v2',
  print: 'M6 8V3h12v5M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11h1',
  plus: 'M12 5v14M5 12h14',
}
</script>
<template><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="paths[name] || paths.code" /></svg></template>
