<script setup>
import { CREATIVE_WORKS } from '../data/creative';
import TopographicFooter from '../components/TopographicFooter.vue';
</script>

<template>
  <div class="subpage-shell">
    <main class="subpage-main">
      <RouterLink class="subpage-back" :to="{ path: '/', hash: '#checkpoint' }">
        ← Back to Checkpoint
      </RouterLink>

      <span class="subpage-eyebrow">
        CREATIVE WORKS · {{ CREATIVE_WORKS.length }} EXPERIMENTS &amp; R&amp;D
      </span>
      <h1 class="subpage-title">
        Interactive <span class="subpage-title-pixel">Playground</span> &amp; AI Craft
      </h1>
      <p class="subpage-sub">
        3D VRM AI assistants, real-time multiplayer experiments, desktop prototypes, and team workflows
        where software meets expressive visual storytelling.
      </p>

      <div class="work-grid">
        <RouterLink
          v-for="item in CREATIVE_WORKS"
          :key="item.slug"
          class="work-card"
          :to="`/creative/${item.slug}`"
        >
          <div>
            <div class="work-card-top">
              <span class="work-meta">
                <span class="dot" :class="`dot-${item.accent}`" aria-hidden="true"></span>
                <span>{{ item.category }}</span>
              </span>
              <span class="work-year">{{ item.year }}</span>
            </div>

            <h2 class="work-card-title">{{ item.title }}</h2>
            <p class="work-card-tagline">{{ item.tagline }}</p>
          </div>

          <div class="work-card-bottom">
            <ul class="stack-chips">
              <li v-for="tech in item.stack.slice(0, 3)" :key="tech">{{ tech }}</li>
            </ul>
            <span class="work-arrow" aria-hidden="true">↗</span>
          </div>
        </RouterLink>
      </div>
    </main>

    <TopographicFooter />
  </div>
</template>
