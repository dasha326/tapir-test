<script setup lang="ts">
import type { IProduct, IProductsApiResponse } from '~/types'
import { useDevice } from '~/composables/useDevice'

const LIMIT_MOBILE = 6
const LIMIT_DESKTOP = 16
const API_BASE = 'https://test-task-api.tapir.ws/products'

const { isMobileDevice } = useDevice()
const pageSize = computed(() => (isMobileDevice.value ? LIMIT_MOBILE : LIMIT_DESKTOP))

const page = ref(1)
const allProducts = ref<IProduct[]>([])
const isLoadingMore = ref(false)
const loadError = ref(false)
const totalPages = ref(1)

const apiUrl = computed(() => `${API_BASE}?page=1&limit=${pageSize.value}`)
const { data: productsData } = await useFetch<IProductsApiResponse>(apiUrl)

watch(
  productsData,
  (data) => {
    if (data != null && allProducts.value.length === 0) {
      allProducts.value = data.products
      totalPages.value = data.totalPages
    }
  },
  { immediate: true },
)

const hasMorePages = computed(
  () => page.value < totalPages.value,
)

async function loadMore() {
  if (isLoadingMore.value || !hasMorePages.value) return
  loadError.value = false
  isLoadingMore.value = true
  page.value += 1
  try {
    const res = await $fetch<IProductsApiResponse>(
      `${API_BASE}?page=${page.value}&limit=${pageSize.value}`,
    )
    allProducts.value = [...allProducts.value, ...res.products]
  } catch {
    page.value -= 1
    loadError.value = true
  } finally {
    isLoadingMore.value = false
  }
}

const products = computed(() => allProducts.value)
</script>

<template>
  <section class="catalog">
    <h1 class="catalog__title h2">Каталог</h1>
    <ul class="catalog__list">
      <li v-for="product in products" :key="product.id" class="catalog__item">
        <CardProduct :product="product" />
      </li>
    </ul>
    <div v-if="hasMorePages && !loadError" class="catalog__more">
      <button
        type="button"
        class="button button--outline"
        :disabled="isLoadingMore"
        @click="loadMore"
      >
        {{ isLoadingMore ? 'Загрузка...' : 'Показать еще' }}
      </button>
    </div>
    <div v-if="loadError" class="catalog__error">
      <p class="catalog__error-text m-0">Произошла ошибка, попробуйте позже</p>
      <button
        type="button"
        class="button button--outline"
        @click="loadMore"
      >
        Повторить
      </button>
    </div>
  </section>
</template>

<style scoped lang="scss">
.catalog {
  padding-block: 20px 40px;
  @include media-breakpoint-up(sm) {
    padding-block: 60px;
  }
  @include media-breakpoint-up(md) {
    padding-block: 100px;
  }
  &__title {
    text-transform: uppercase;
    text-align: center;
  }
  &__list {
    list-style: none;
    margin: 40px 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-gap: 20px;
    @include media-breakpoint-up(lg) {
      grid-template-columns: repeat(4, 1fr);
      grid-gap: 40px;
      margin: 110px 0;
    }
  }
  &__more {
    display: flex;
    justify-content: center;
    margin-top: 40px;
  }
  &__error {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 30px;
    margin-top: 40px;
    text-align: center;
  }
}
</style>
