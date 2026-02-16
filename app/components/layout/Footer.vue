<script setup lang="ts">
import type { IFooterColumn } from '~/types'

const columns: IFooterColumn[] = [
  {
    title: 'Каталог',
    items: [
      { label: 'Все бренды', href: '#' },
      { label: 'Nike', href: '#' },
      { label: 'Adidas', href: '#' },
      { label: 'Puma', href: '#' },
      { label: 'New Balance', href: '#' },
    ],
  },
  {
    title: 'Помощь',
    items: [
      { label: 'Доставка', href: '#' },
      { label: 'Заказ и оплата', href: '#' },
      { label: 'Обмен и Возврат', href: '#' },
      { label: 'F. A. Q.', href: '#' },
    ],
  },
  {
    title: 'Информация',
    items: [
      { label: 'Преимущества', href: '#' },
      { label: 'Гарантия и безопасность', href: '#' },
      { label: 'Индивидуальный заказ', href: '#' },
      { label: 'Акции', href: '#' },
    ],
  },
  {
    title: 'Компания',
    items: [
      { label: 'О нас', href: '#' },
      { label: 'Блог', href: '#' },
      { label: 'Отзывы', href: '#' },
      { label: 'Контакты', href: '#' },
    ],
  },
]
</script>

<template>
  <footer class="footer">
    <div class="footer__nav container">
      <div v-for="col in columns" :key="col.title" class="footer__block">
        <p class="footer__block-title">{{ col.title }}</p>
        <ul class="footer__block-list">
          <li v-for="item in col.items" :key="item.label" class="footer__block-item">
            <a :href="item.href" class="footer__block-link">{{ item.label }}</a>
          </li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.footer {
  background-color: $color-bg;
  color: $white;
  padding-block: 60px;
  @include media-breakpoint-up(md) {
    padding-block: 100px;
  }
  &__nav {
    display: grid;
    grid-gap: 60px;
    grid-template-columns: 1fr;
    @include media-breakpoint-up(sm) {
      grid-template-columns: repeat(2, 1fr);
    }
    @include media-breakpoint-up(lg) {
      grid-template-columns: repeat(4, 1fr);
    }
  }
  &__block {
    &-title {
      color: $color-grey-dark;
    }
    &-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    &-item {
      margin-top: 14px;
    }
  }
}
</style>
