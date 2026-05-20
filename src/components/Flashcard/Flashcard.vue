<template>
  <div
    class="card-scene"
    @click="emit('flip')"
    @keydown.enter="emit('flip')"
    @keydown.space.prevent="emit('flip')"
    tabindex="0"
    role="button"
    :aria-label="flipped ? 'Rückseite: ' + card.title : 'Vorderseite – zum Aufdecken klicken'"
  >
    <div class="card" :class="{ 'card--flipped': flipped }">

      <!-- VORDERSEITE -->
      <div class="card__face card__face--front">
        <span class="card__category-badge">{{ categoryLabel }}</span>

        <div v-if="card.image" class="card__image-wrap">
          <img
            :src="imageSrc"
            :alt="card.question"
            class="card__image"
            loading="lazy"
          />
        </div>
        <div v-else class="card__image-placeholder">
          <span class="card__image-icon">🔦</span>
        </div>

        <p class="card__question">{{ card.question }}</p>
        <span class="card__hint">Tippen zum Aufdecken</span>
      </div>

      <!-- RÜCKSEITE -->
      <div class="card__face card__face--back">
        <span class="card__category-badge card__category-badge--back">{{ categoryLabel }}</span>
        <h2 class="card__title">{{ card.title }}</h2>
        <p class="card__answer" v-html="formattedAnswer"></p>
        <span class="card__hint card__hint--back">Tippen zum Umdrehen</span>
      </div>

    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { categories } from '../../data/cards.js'

const props = defineProps({
  card:         { type: Object,  required: true },
  flipped:      { type: Boolean, required: true },
  useNewImages: { type: Boolean, default: false },
})

const emit = defineEmits(['flip'])

const categoryLabel = computed(() =>
  categories.find(c => c.id === props.card.category)?.label ?? props.card.category
)

const imageSrc = computed(() => {
  if (!props.card.image) return null
  let path = props.card.image
  if (props.useNewImages) {
    path = path.replace('/images/cards/', '/images/cards_new/').replace(/\.jpg$/, '.svg')
  }
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
})

const formattedAnswer = computed(() =>
  props.card.answer
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\n/g, '<br>')
)
</script>

<style scoped>
.card-scene {
  perspective: 1200px;
  width: 100%;
  max-width: 480px;
  aspect-ratio: 3 / 4;
  cursor: pointer;
  outline: none;
}

.card-scene:focus-visible .card {
  box-shadow: 0 0 0 3px var(--accent), var(--shadow);
}

.card {
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.55s cubic-bezier(0.45, 0.05, 0.55, 0.95);
  border-radius: var(--radius);
}

.card--flipped {
  transform: rotateY(180deg);
}

.card__face {
  position: absolute;
  inset: 0;
  border-radius: var(--radius);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 2.5rem 1.25rem 0.75rem;
  gap: 0.5rem;
  overflow: hidden;
}

/* ── Front ── */
.card__face--front {
  background: var(--bg-card);
  border: 1.5px solid var(--border);
  box-shadow: var(--shadow);
}

/* ── Back ── */
.card__face--back {
  background: linear-gradient(160deg, var(--primary-dark) 0%, var(--primary) 100%);
  box-shadow: var(--shadow);
  transform: rotateY(180deg);
  justify-content: flex-start;
  padding-top: 1.5rem;
}

/* ── Category badge ── */
.card__category-badge {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  background: var(--primary);
  border-radius: 3px;
  font-size: 0.62rem;
  font-family: var(--font-body);
  font-weight: 600;
  letter-spacing: 0.05em;
  padding: 0.2rem 0.6rem;
  text-transform: uppercase;
  color: #ffffff;
}

.card__category-badge--back {
  background: rgba(255, 255, 255, 0.2);
  color: #ffffff;
}

/* ── Image ── */
.card__image-wrap {
  flex: 1;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: var(--radius-sm);
  background: var(--bg);
  border: 1px solid var(--border);
}

.card__image {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: var(--radius-sm);
}

.card__image-placeholder {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  opacity: 0.2;
}

/* ── Text ── */
.card__question {
  font-family: var(--font-heading);
  font-size: 1rem;
  font-weight: 700;
  text-align: center;
  color: var(--text);
  line-height: 1.4;
}

.card__title {
  font-family: var(--font-heading);
  font-size: 1.3rem;
  font-weight: 800;
  color: #ffffff;
  text-align: center;
  margin-top: 1.5rem;
  margin-bottom: 0.25rem;
}

.card__answer {
  font-family: var(--font-body);
  font-size: 0.92rem;
  color: rgba(255, 255, 255, 0.9);
  text-align: left;
  line-height: 1.7;
  width: 100%;
  flex: 1;
  overflow-y: auto;
}

.card__hint {
  font-size: 0.68rem;
  color: var(--text-muted);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  font-family: var(--font-body);
  flex-shrink: 0;
  margin-top: auto;
  padding-bottom: 0.2rem;
}

.card__hint--back {
  color: rgba(255, 255, 255, 0.45);
}
</style>
