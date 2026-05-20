<template>
  <nav class="cat-filter" aria-label="Kategorien filtern">
    <button
      class="cat-btn"
      :class="{ active: modelValue === null }"
      @click="$emit('update:modelValue', null)"
    >
      Alle
      <span class="cat-count">{{ totalCount }}</span>
    </button>

    <button
      v-for="cat in categories"
      :key="cat.id"
      class="cat-btn"
      :class="{ active: modelValue === cat.id }"
      @click="$emit('update:modelValue', cat.id)"
    >
      {{ cat.label }}
      <span class="cat-count">{{ countByCategory[cat.id] ?? 0 }}</span>
    </button>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { categories } from '../../data/cards.js'

const props = defineProps({
  modelValue: { type: String, default: null },
  cards:      { type: Array,  required: true },
})
defineEmits(['update:modelValue'])

const countByCategory = computed(() => {
  const map = {}
  props.cards.forEach(c => {
    map[c.category] = (map[c.category] ?? 0) + 1
  })
  return map
})

const totalCount = computed(() => props.cards.length)
</script>

<style scoped>
.cat-filter {
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  padding: 0.9rem 1rem;
  scrollbar-width: none;
  max-width: 700px;
  margin: 0 auto;
  width: 100%;
}
.cat-filter::-webkit-scrollbar { display: none; }

.cat-btn {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.4rem 0.9rem;
  border-radius: 3px;
  border: 1.5px solid var(--primary);
  background: transparent;
  color: var(--primary-dark);
  font-size: 0.8rem;
  font-family: var(--font-body);
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.18s, color 0.18s, border-color 0.18s;
  flex-shrink: 0;
}

.cat-btn:hover {
  background: var(--primary);
  color: #ffffff;
}

.cat-btn.active {
  background: var(--primary);
  border-color: var(--primary);
  color: #ffffff;
  font-weight: 600;
}

.cat-count {
  background: rgba(1, 177, 237, 0.15);
  border-radius: 3px;
  padding: 0 0.4rem;
  font-size: 0.7rem;
  font-weight: 700;
  line-height: 1.4;
}

.cat-btn.active .cat-count,
.cat-btn:hover .cat-count {
  background: rgba(255, 255, 255, 0.25);
}
</style>
