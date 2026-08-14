<script setup>
import { RouterLink } from 'vue-router'
import BaseIcon from './BaseIcon.vue'

defineProps({
  product: { type: Object, required: true }
})
</script>

<template>
  <RouterLink class="pcard" :to="`/urunler/${product.slug}`">
    <span class="pcard__icon"><BaseIcon :name="product.icon" :size="26" /></span>
    <h3>{{ product.name }}</h3>
    <p>{{ product.tagline }}</p>
    <span class="pcard__price">
      <small>başlangıç</small>
      <strong>{{ product.startingPrice }} ₺</strong>
    </span>
    <span class="pcard__link">
      Detayları gör <BaseIcon name="arrow" :size="16" />
    </span>
  </RouterLink>
</template>

<style scoped>
.pcard {
  display: flex;
  flex-direction: column;
  padding: 26px 24px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
}

.pcard:hover {
  transform: translateY(-4px);
  border-color: transparent;
  box-shadow: var(--shadow);
}

.pcard__icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  margin-bottom: 18px;
  border-radius: 14px;
  background: var(--navy-800);
  color: var(--cyan-400);
}

.pcard h3 {
  font-size: 1.08rem;
  margin-bottom: 8px;
}

.pcard p {
  color: var(--ink-muted);
  font-size: 0.9rem;
  line-height: 1.6;
  flex: 1;
}

.pcard__price {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin: 6px 0 14px;
}

.pcard__price small {
  font-size: 0.72rem;
  color: var(--ink-muted);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.pcard__price strong {
  font-size: 1.25rem;
  color: var(--navy-800);
}

.pcard__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  font-size: 0.88rem;
  color: var(--cyan-600);
}

.pcard:hover .pcard__link svg {
  transform: translateX(3px);
}

.pcard__link svg {
  transition: transform 0.18s ease;
}
</style>
