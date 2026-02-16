<script setup lang="ts">
import type { IHeaderMenuLink } from '~/types'

const topLink: IHeaderMenuLink = { label: 'Главная', href: '#' }

const navLinks: IHeaderMenuLink[] = [
  { label: 'Мужчинам', href: '#' },
  { label: 'Женщинам', href: '#' },
  { label: 'Каталог', href: '#' },
  { label: 'Доставка', href: '#' },
  { label: 'Блог', href: '#' },
  { label: 'О нас', href: '#' },
]

const headerRef = ref<HTMLElement | null>(null)

onMounted(() => {
  const cleanup = makeHeightVariable(headerRef.value, '--header-height')
  onUnmounted(cleanup)
})
</script>

<template>
  <header ref="headerRef" class="header">
    <nav class="header__nav container">
      <NuxtLink to="/" class="header__logo" aria-label="На главную">
        <img src="/images/logo.svg" alt="Логотип сайта" class="header__logo-img" width="28" height="28" />
      </NuxtLink>
      <button
        type="button"
        class="header__menu-btn"
        aria-label="Открыть меню"
        aria-expanded="false"
      >
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M0 11.269V9.76925H17V11.269H0ZM0 6.3845V4.8845H17V6.3845H0ZM0 1.49975V0H17V1.49975H0Z" fill="currentColor"/>
        </svg>
      </button>
      <ul class="header__list">
        <li v-for="link in navLinks" :key="link.label" class="header__list-item">
          <NuxtLink :to="link.href" class="header__list-link">
            {{ link.label }}
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped lang="scss">
.header {
  padding-block: 19px;

  &__nav {
    display: flex;
    align-items: center;
  }



  &__logo-img {
    @include media-breakpoint-up(md) {
      width: 42px;
      height: 42px;
    }
  }

  &__menu-btn {
    display: none;
    justify-content: center;
    align-items: center;
    width: 40px;
    aspect-ratio: 1/1;
    padding: 0;
    background-color: $color-grey;
    cursor: pointer;
    margin-left: auto;
    @include media-breakpoint-down(sm) {
      display: flex;
    }
  }

  &__list {
    list-style: none;
    background-color: $color-grey;
    margin: 0 auto;
    padding: 10px 24px;
    display: flex;
    flex-wrap: wrap;
    gap: 40px;

    @include media-breakpoint-down(sm) {
      display: none;
    }

    &-link {
      font-size: 14px;
      text-align: center;
    }
  }
}
</style>
