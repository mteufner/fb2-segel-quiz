<template>
  <Header />

  <main class="main">
    <CategoryFilter
      v-model="activeCategory"
      :cards="allCards"
    />

    <Deck :cards="filteredCards" />
  </main>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import Header from './components/Header/Header.vue'
import CategoryFilter from './components/CategoryFilter/CategoryFilter.vue'
import Deck from './components/Deck/Deck.vue'
import { cards as allCards } from './data/cards.js'

const activeCategory = ref(null)

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const filteredCards = computed(() => {
  const base = activeCategory.value
    ? allCards.filter(c => c.category === activeCategory.value)
    : allCards
  return shuffle(base)
})
</script>

<style>
.main {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 0.25rem;
}
</style>
