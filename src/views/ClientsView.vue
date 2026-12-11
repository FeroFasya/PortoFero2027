<script setup>
import { CLIENTS } from '../data/clients';
import TopographicFooter from '../components/TopographicFooter.vue';
</script>

<template>
  <div class="subpage-shell">
    <main class="subpage-main">
      <RouterLink class="subpage-back" :to="{ path: '/', hash: '#checkpoint' }">
        ← Back to Checkpoint
      </RouterLink>

      <span class="subpage-eyebrow">CLIENTS · {{ CLIENTS.length }} PRODUCTION DEPLOYMENTS</span>
      <h1 class="subpage-title">
        <span class="subpage-title-pixel">Client</span> Systems &amp; Web Platforms
      </h1>
      <p class="subpage-sub">
        Enterprise portals, POS &amp; operations software, and custom web platforms delivered for
        organizations across Indonesia and international collaborators.
      </p>

      <div class="work-grid">
        <RouterLink
          v-for="item in CLIENTS"
          :key="item.slug"
          class="work-card"
          :to="`/clients/${item.slug}`"
        >
          <div>
            <div class="work-card-top">
              <span class="work-meta">
                <span class="dot" :class="`dot-${item.accent}`" aria-hidden="true"></span>
                <span>{{ item.category }} · {{ item.location }}</span>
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
