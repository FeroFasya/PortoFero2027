<script setup>
import { ref, reactive, computed } from 'vue';
import {
  USE_CLIENT_MOCKUPS,
  CLIENT_FILTER_CATEGORIES,
  CLIENTS
} from '../data/clients';
import TopographicFooter from '../components/TopographicFooter.vue';

const activeFilter = ref('Recent');
const failedThumbs = reactive({});

const categoryCounts = computed(() => {
  const counts = { Recent: CLIENTS.length };
  for (const cat of CLIENT_FILTER_CATEGORIES) {
    if (cat.key !== 'Recent') {
      counts[cat.key] = CLIENTS.filter((item) => item.category === cat.key).length;
    }
  }
  return counts;
});

const filteredClients = computed(() => {
  const list =
    activeFilter.value === 'Recent'
      ? [...CLIENTS]
      : CLIENTS.filter((item) => item.category === activeFilter.value);

  return list.sort((a, b) => (b.recentRank || 0) - (a.recentRank || 0));
});

function formatIndex(idx) {
  return String(idx + 1).padStart(2, '0');
}

function selectFilter(key) {
  activeFilter.value = key;
}

function markThumbFailed(slug) {
  failedThumbs[slug] = true;
}

function hasLiveUrl(url) {
  return typeof url === 'string' && url.trim().startsWith('http');
}
</script>

<template>
  <div class="subpage-shell">
    <main class="subpage-main">
      <RouterLink class="subpage-back" :to="{ path: '/', hash: '#checkpoint' }">
        ← Back to Checkpoint
      </RouterLink>

      <span class="subpage-eyebrow">CLIENTS · {{ CLIENTS.length }} SHIPPED WEBSITES</span>
      <h1 class="subpage-title">
        <span class="subpage-title-pixel">Client</span> Websites &amp; Live Proof
      </h1>
      <p class="subpage-sub">
        Interactive browser-framed archive of real client websites across architecture studios,
        custom interiors, curated catalogs, and international commissions.
      </p>

      <div class="cert-filters" role="tablist" aria-label="Filter client projects by type">
        <button
          v-for="cat in CLIENT_FILTER_CATEGORIES"
          :key="cat.key"
          type="button"
          class="cert-filter-btn"
          :class="{ 'is-active': activeFilter === cat.key }"
          role="tab"
          :aria-selected="String(activeFilter === cat.key)"
          @click="selectFilter(cat.key)"
        >
          <span v-if="cat.dot" class="dot" :class="cat.dot" aria-hidden="true"></span>
          <span>{{ cat.label }}</span>
          <span class="filter-count">{{ categoryCounts[cat.key] }}</span>
        </button>
      </div>

      <div class="client-grid">
        <RouterLink
          v-for="(item, idx) in filteredClients"
          :key="item.slug"
          class="client-card"
          :to="`/clients/${item.slug}`"
        >
          <div class="client-browser-top">
            <div class="browser-chrome">
              <div class="browser-dots" aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span class="browser-domain">{{ item.domainPreview }}</span>
              <span class="browser-status" :class="{ 'is-live': hasLiveUrl(item.liveUrl) }">
                <span v-if="hasLiveUrl(item.liveUrl)" class="status-pulse" aria-hidden="true"></span>
                <span>{{ hasLiveUrl(item.liveUrl) ? 'LIVE' : 'ARCHIVE' }}</span>
              </span>
            </div>

            <div class="client-thumb-frame">
              <img
                v-if="USE_CLIENT_MOCKUPS && item.thumbnail && !failedThumbs[item.slug]"
                :src="item.thumbnail"
                :alt="`${item.title} homepage preview`"
                class="client-thumb-img"
                loading="lazy"
                @error="markThumbFailed(item.slug)"
              />

              <div v-else class="client-thumb-fallback" :class="`accent-${item.accent}`">
                <span class="fallback-index">{{ formatIndex(idx) }} // PREVIEW</span>
                <p class="fallback-title">{{ item.title }}</p>
                <p class="fallback-url">{{ item.domainPreview }}</p>
              </div>

              <div class="client-thumb-overlay" aria-hidden="true">
                <div class="thumb-top-row">
                  <span class="thumb-badge">
                    <span class="dot" :class="`dot-${item.accent}`"></span>
                    <span>{{ item.tagBadge }}</span>
                  </span>
                </div>
                <div class="thumb-bottom-row">
                  <span class="thumb-label">HERO MOCKUP</span>
                  <span class="thumb-inspect">Inspect full page →</span>
                </div>
              </div>
            </div>
          </div>

          <div class="client-card-body">
            <div>
              <div class="client-card-head">
                <span class="client-index">
                  [ {{ formatIndex(idx) }} ] · {{ item.category }}
                </span>
                <span v-if="item.location" class="work-year">{{ item.location }}</span>
              </div>
              <h2 class="work-card-title">{{ item.title }}</h2>
              <p class="work-card-tagline">{{ item.tagline }}</p>
            </div>

            <div class="work-card-bottom">
              <ul class="stack-chips">
                <li v-for="tech in item.stack.slice(0, 4)" :key="tech">{{ tech }}</li>
              </ul>
              <span class="work-arrow" aria-hidden="true">VIEW ↗</span>
            </div>
          </div>
        </RouterLink>
      </div>
    </main>

    <TopographicFooter />
  </div>
</template>
