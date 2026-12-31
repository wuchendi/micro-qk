<script setup lang="ts">
import HelloWorld from '../components/HelloWorld.vue'

// `import logo from` yields a root-absolute path in dev, which hits the host inside qiankun.
const logo = new URL('../assets/logo.png', import.meta.url).href
</script>

<template>
  <div class="home">
    <img alt="Vue logo" :src="logo" />
    <HelloWorld msg="Welcome to Your Vue 3 + TypeScript + Vite App" />
  </div>
</template>
