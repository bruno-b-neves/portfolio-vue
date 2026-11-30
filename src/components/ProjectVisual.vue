<script setup>defineProps({ project: Object, hero: Boolean })</script>
<template>
  <div v-if="!project.image" class="cpv-visual" aria-label="Ilustração da evolução tecnológica do frontend do CPV" role="img">
    <div class="cpv-orbit orbit-one"></div><div class="cpv-orbit orbit-two"></div>
    <div class="cpv-wordmark">CPV<span>GRUPO EDUCACIONAL</span></div>
    <div class="architecture-line"><span>WordPress</span><i></i><span>Vue.js 2</span><i></i><span class="architecture-current">Vue 3 + Nuxt</span></div>
    <span class="visual-caption">EVOLUÇÃO DO FRONTEND INSTITUCIONAL</span>
  </div>
  <div v-else class="project-preview" :class="[project.slug, { 'hero-preview': hero }]">
    <div class="browser-window"><div class="browser-bar"><span class="window-dots"><i></i><i></i><i></i></span><span class="browser-label">{{ project.title.toLowerCase() }}</span><span class="browser-lock">⌘</span></div><img :src="project.image" :alt="`Interface do projeto ${project.title}`" width="1200" height="675" :loading="hero ? 'eager' : 'lazy'" :fetchpriority="hero ? 'high' : 'auto'" decoding="async"></div>
  </div>
</template>
