<script setup lang="ts">
import LayoutHeader from '~/components/layout/Header.vue'
import LayoutFooter from '~/components/layout/Footer.vue'
</script>

<template>
  <div class="app-root">
    <LayoutHeader />
    <div class="main container">
      <NuxtPage />
    </div>
    <LayoutFooter />
  </div>
</template>

<style scoped>
.app-root {
  display: contents;
}
</style>
