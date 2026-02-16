<script setup lang="ts">
</script>

<template>
  <section class="index-page">
    <h1 class="index-page__title">Тестовое задание</h1>
    <NuxtLink to="/catalog" class="index-page__button button button--primary">В каталог</NuxtLink>
  </section>
</template>

<style scoped lang="scss">
.index-page {
  &__button {
    min-width: 124px;
  }
}
</style>
