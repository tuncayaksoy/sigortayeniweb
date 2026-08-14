<script setup>
import { ref } from 'vue'
import BaseIcon from './BaseIcon.vue'

defineProps({
  items: { type: Array, required: true }
})

const open = ref(0)

function toggle(i) {
  open.value = open.value === i ? -1 : i
}
</script>

<template>
  <ul class="faq">
    <li v-for="(item, i) in items" :key="item.q" class="faq__item" :class="{ 'is-open': open === i }">
      <button class="faq__q" :aria-expanded="open === i" @click="toggle(i)">
        <span>{{ item.q }}</span>
        <BaseIcon name="arrow" :size="18" class="faq__caret" />
      </button>
      <div v-show="open === i" class="faq__a">
        <p>{{ item.a }}</p>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.faq {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;
}

.faq__item {
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: #fff;
  overflow: hidden;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.faq__item.is-open {
  border-color: var(--cyan-500);
  box-shadow: var(--shadow-sm);
}

.faq__q {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  padding: 18px 22px;
  border: 0;
  background: none;
  text-align: left;
  font-weight: 600;
  font-size: 1rem;
  color: var(--ink);
}

.faq__caret {
  flex: none;
  color: var(--cyan-600);
  transform: rotate(90deg);
  transition: transform 0.2s ease;
}

.is-open .faq__caret {
  transform: rotate(-90deg);
}

.faq__a {
  padding: 0 22px 20px;
  color: var(--ink-muted);
  line-height: 1.7;
}

.faq__a p {
  margin: 0;
}
</style>
