<script setup>
import { computed } from 'vue';
import { CLIENTS } from '../data/clients';
import { CREATIVE_WORKS } from '../data/creative';
import TopographicFooter from '../components/TopographicFooter.vue';

const props = defineProps({
  type: {
    type: String,
    required: true
  },
  slug: {
    type: String,
    required: true
  }
});

const isCreative = computed(() => props.type === 'creative');
const items = computed(() => (isCreative.value ? CREATIVE_WORKS : CLIENTS));
const baseRoute = computed(() => (isCreative.value ? '/creative' : '/clients'));
const backLabel = computed(() =>
  isCreative.value ? '← Back to Creative Works' : '← Back to Client Systems'
);

const currentIndex = computed(() => items.value.findIndex((p) => p.slug === props.slug));
const project = computed(() =>
  currentIndex.value >= 0 ? items.value[currentIndex.value] : null
);

const prevProject = computed(() =>
  currentIndex.value > 0 ? items.value[currentIndex.value - 1] : null
);
const nextProject = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < items.value.length - 1
    ? items.value[currentIndex.value + 1]
    : null
);
</script>

<template>
  <div class="subpage-shell">
    <main class="detail-shell">
      <RouterLink class="subpage-back" :to="baseRoute">
        {{ backLabel }}
      </RouterLink>

      <template v-if="project">
        <div class="detail-meta-bar">
          <span class="cert-cat-pill">
            <span class="dot" :class="`dot-${project.accent}`" aria-hidden="true"></span>
            <span>{{ project.category }}</span>
          </span>
          <span v-if="project.location" class="work-year">{{ project.location }}</span>
          <span class="work-year">{{ project.year }}</span>
        </div>

        <h1 class="subpage-title">{{ project.title }}</h1>
        <p class="subpage-sub">{{ project.tagline }}</p>

        <section class="detail-panel">
          <p class="detail-summary">{{ project.summary }}</p>

          <h2 class="card-heading">Key Highlights</h2>
          <ul class="detail-highlights">
            <li v-for="highlight in project.highlights" :key="highlight">{{ highlight }}</li>
          </ul>

          <h2 class="card-heading">Architecture &amp; Stack</h2>
          <ul class="stack-chips">
            <li v-for="tech in project.stack" :key="tech">{{ tech }}</li>
          </ul>
        </section>

        <nav class="detail-nav-row" aria-label="Adjacent projects">
          <RouterLink
            v-if="prevProject"
            class="path-btn path-left"
            :to="`${baseRoute}/${prevProject.slug}`"
          >
            <span class="path-arrow" aria-hidden="true">←</span>
            <span>{{ prevProject.title }}</span>
          </RouterLink>
          <span v-else></span>

          <RouterLink
            v-if="nextProject"
            class="path-btn path-right"
            :to="`${baseRoute}/${nextProject.slug}`"
          >
            <span>{{ nextProject.title }}</span>
            <span class="path-arrow" aria-hidden="true">→</span>
          </RouterLink>
        </nav>
      </template>

      <section v-else class="detail-panel">
        <h1 class="subpage-title">Project not found</h1>
        <p class="detail-summary">
          That route does not match an active project entry yet. Head back to the overview to pick
          another case study.
        </p>
        <RouterLink class="path-btn path-left" :to="baseRoute">
          <span class="path-arrow" aria-hidden="true">←</span>
          <span>Return to Archive</span>
        </RouterLink>
      </section>
    </main>

    <TopographicFooter />
  </div>
</template>
