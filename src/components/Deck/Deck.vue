<template>
  <div class="deck">
    <!-- Progress bar -->
    <div class="deck__progress-wrap" aria-label="Fortschritt">
      <div
        class="deck__progress-bar"
        :style="{ width: progressPct + '%' }"
      ></div>
    </div>

    <!-- Counter + Bildvergleich-Toggle (TEMP) -->
    <div class="deck__counter-row">
      <p class="deck__counter">
        <strong>{{ current + 1 }}</strong> von <strong>{{ cards.length }}</strong>
      </p>
      <button class="deck__img-toggle" @click="useNewImages = !useNewImages" title="Bildvergleich (temporär)">
        {{ useNewImages ? 'Neu' : 'Alt' }}
      </button>
    </div>

    <!-- Card (swipe support) -->
    <div
      class="deck__card-area"
      v-if="cards.length > 0"
      @touchstart.passive="onTouchStart"
      @touchend.passive="onTouchEnd"
    >
      <Flashcard
        :card="cards[displayedIndex]"
        :flipped="flipped"
        :useNewImages="useNewImages"
        @flip="flipped = !flipped"
      />
    </div>

    <div v-else class="deck__empty">
      <span>Keine Karten in dieser Kategorie.</span>
    </div>

    <!-- Navigation -->
    <div class="deck__nav" v-if="cards.length > 1">
      <button
        class="deck__nav-btn"
        @click="prev"
        :disabled="current === 0"
        aria-label="Vorherige Karte"
      >
        ← Zurück
      </button>

      <button
        class="deck__nav-btn deck__nav-btn--primary"
        @click="next"
        :disabled="current === cards.length - 1"
        aria-label="Nächste Karte"
      >
        Weiter →
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import Flashcard from '../Flashcard/Flashcard.vue'

const props = defineProps({
  cards: { type: Array, required: true },
})

const FLIP_MS = 560  // muss zur CSS-Transition-Dauer passen

const useNewImages   = ref(false)
const current        = ref(0)
const displayedIndex = ref(0)  // wechselt erst NACH der Flip-Animation
const flipped        = ref(false)

const progressPct = computed(() =>
  props.cards.length ? ((current.value + 1) / props.cards.length) * 100 : 0
)

function goTo(index) {
  if (flipped.value) {
    flipped.value = false
    setTimeout(() => {
      current.value = index
      displayedIndex.value = index
    }, FLIP_MS)
  } else {
    current.value = index
    displayedIndex.value = index
  }
}

function next() {
  if (current.value < props.cards.length - 1) goTo(current.value + 1)
}

function prev() {
  if (current.value > 0) goTo(current.value - 1)
}

// Reset wenn Karten-Set sich ändert (z.B. Kategorie-Filter)
watch(() => props.cards, () => {
  current.value = 0
  displayedIndex.value = 0
  flipped.value = false
})

// Swipe support
let touchStartX = 0

function onTouchStart(e) { touchStartX = e.changedTouches[0].screenX }
function onTouchEnd(e) {
  const dx = e.changedTouches[0].screenX - touchStartX
  if (Math.abs(dx) > 50) dx < 0 ? next() : prev()
}
</script>

<style scoped>
.deck {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 0.5rem 1rem 1.5rem;
  flex: 1;
  max-width: 700px;
  margin: 0 auto;
  width: 100%;
}

/* Progress */
.deck__progress-wrap {
  width: 100%;
  height: 4px;
  background: var(--border);
  border-radius: 999px;
  overflow: hidden;
}

.deck__progress-bar {
  height: 100%;
  background: linear-gradient(90deg, var(--primary-dark), var(--primary));
  border-radius: 999px;
  transition: width 0.3s ease;
}

.deck__counter-row {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.75rem;
  width: 100%;
}

.deck__counter {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-family: var(--font-body);
}

/* TEMP – Bildvergleich-Toggle (versteckt) */
.deck__img-toggle {
  display: none;
  font-size: 0.72rem;
  font-family: var(--font-body);
  font-weight: 700;
  padding: 0.15rem 0.6rem;
  border-radius: 999px;
  border: 1.5px solid var(--primary);
  background: transparent;
  color: var(--primary-dark);
  cursor: pointer;
  letter-spacing: 0.04em;
  transition: background 0.15s, color 0.15s;
}

.deck__img-toggle:hover {
  background: var(--primary);
  color: #fff;
}

/* Card area */
.deck__card-area {
  width: 100%;
  display: flex;
  justify-content: center;
  flex: 1;
  max-height: min(60vh, 520px);
}

.deck__empty {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  font-size: 0.95rem;
}

/* Navigation */
.deck__nav {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
}

.deck__nav-btn {
  flex: 1;
  padding: 0.75rem 1rem;
  border-radius: 3px;
  border: 1.5px solid var(--primary);
  background: transparent;
  color: var(--primary-dark);
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.18s, color 0.18s;
}

.deck__nav-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.deck__nav-btn:not(:disabled):hover {
  background: var(--primary);
  color: #ffffff;
}

.deck__nav-btn--primary {
  background: var(--primary);
  border-color: var(--primary);
  color: #ffffff;
}

.deck__nav-btn--primary:not(:disabled):hover {
  background: var(--primary-darker);
  border-color: var(--primary-darker);
}
</style>
