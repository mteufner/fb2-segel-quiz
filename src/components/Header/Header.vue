<template>
  <header class="header">
    <div class="header__inner">
      <span class="header__anchor">⚓︎</span>
      <div class="header__titles">
        <h1 class="header__title">FB2 Lernkarten</h1>
        <p class="header__subtitle">KVR – Lichter & Seezeichen</p>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  background: var(--primary);
  padding: 1rem 1.25rem;
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: 0 2px 12px rgba(1, 136, 186, 0.3);
}

.header__inner {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  max-width: 700px;
  margin: 0 auto;
}

.header__anchor {
  font-size: 1.8rem;
  line-height: 1;
  color: #ffffff;
}

.header__title {
  font-family: var(--font-heading);
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: 0.01em;
  color: #ffffff;
}

.header__subtitle {
  font-family: var(--font-body);
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.75);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  font-weight: 500;
}
</style>
