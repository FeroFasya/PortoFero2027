<template>
  <section id="checkpoint" class="crossroads-section">
    <div class="crossroads-inner">
      <span class="crossroads-eyebrow">02 · CHECKPOINT</span>
      <h2 class="crossroads-title">Where to next?</h2>

      <div class="confused-cat-wrap">
        <div class="cat-aura" aria-hidden="true"></div>
        <img
          class="confused-cat-img"
          src="/images/catconfused.png"
          alt="Confused cat asking where to go next"
          loading="lazy"
        />
      </div>

      <div class="crossroads-actions">
        <RouterLink class="checkpoint-link path-left" to="/clients">
          <span class="path-arrow" aria-hidden="true">←</span>
          <span>My Clients</span>
        </RouterLink>
        <RouterLink class="checkpoint-link path-right" to="/creative">
          <span>Creative Works</span>
          <span class="path-arrow" aria-hidden="true">→</span>
        </RouterLink>
      </div>

      <RouterLink class="crossroads-note" :to="{ path: '/', hash: '#certificates' }">
        Keep scrolling down to see my certificates ↓
      </RouterLink>
    </div>
  </section>
</template>
