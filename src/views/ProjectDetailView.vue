<script setup>
import { ref, computed, watch } from 'vue';
import { USE_CLIENT_MOCKUPS, CLIENTS } from '../data/clients';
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

const viewportRef = ref(null);
const mockupScrolled = ref(false);
const fullMockupFailed = ref(false);

const sortedClients = [...CLIENTS].sort((a, b) => (b.recentRank || 0) - (a.recentRank || 0));

const isCreative = computed(() => props.type === 'creative');
const items = computed(() => (isCreative.value ? CREATIVE_WORKS : sortedClients));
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

const hasLiveUrl = computed(
  () =>
    project.value &&
    typeof project.value.liveUrl === 'string' &&
    project.value.liveUrl.trim().startsWith('http')
);

const hasBrowserShowcase = computed(
  () =>
    Boolean(
      project.value &&
        !isCreative.value &&
        (project.value.fullMockup ||
          (Array.isArray(project.value.sections) && project.value.sections.length))
    )
);

const showFullMockupImage = computed(
  () =>
    Boolean(
      USE_CLIENT_MOCKUPS &&
        project.value &&
        project.value.fullMockup &&
        !fullMockupFailed.value
    )
);

function onMockupScroll(event) {
  const top = event.target.scrollTop || 0;
  if (top > 24 && !mockupScrolled.value) {
    mockupScrolled.value = true;
  } else if (top <= 24 && mockupScrolled.value) {
    mockupScrolled.value = false;
  }
}

watch(
  () => props.slug,
  () => {
    mockupScrolled.value = false;
    fullMockupFailed.value = false;
    if (viewportRef.value) {
      viewportRef.value.scrollTop = 0;
    }
  }
);
</script>

<template>
  <div class="subpage-shell">
    <main class="detail-shell">
      <RouterLink class="subpage-back" :to="baseRoute">
        {{ backLabel }}
      </RouterLink>

      <template v-if="project">
        <div class="detail-header-row">
          <div>
            <div class="detail-meta-bar">
              <span class="cert-cat-pill">
                <span class="dot" :class="`dot-${project.accent}`" aria-hidden="true"></span>
                <span>{{ project.category }}</span>
              </span>
              <span v-if="project.tagBadge" class="work-year">{{ project.tagBadge }}</span>
              <span v-if="project.location" class="work-year">{{ project.location }}</span>
              <span v-if="isCreative && project.year" class="work-year">{{ project.year }}</span>
            </div>

            <h1 class="subpage-title">{{ project.title }}</h1>
            <p class="subpage-sub">{{ project.tagline }}</p>
          </div>

          <a
            v-if="hasLiveUrl"
            class="live-site-btn"
            :href="project.liveUrl.trim()"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Visit Live Website</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <section v-if="hasBrowserShowcase" class="mockup-showcase-wrap">
          <div class="mockup-section-label">
            <span>{{ showFullMockupImage ? 'FULL LANDING PREVIEW' : 'INTERACTIVE SITE BLUEPRINT' }}</span>
            <span>SCROLLABLE DESKTOP VIEWPORT</span>
          </div>

          <div class="mockup-browser-shell">
            <div class="mockup-browser-bar">
              <div class="mockup-traffic-lights" aria-hidden="true">
                <span class="tl-red"></span>
                <span class="tl-yellow"></span>
                <span class="tl-green"></span>
              </div>

              <div class="mockup-url-bar">
                {{ project.liveUrl || project.domainPreview }}
              </div>

              <span class="browser-status" :class="{ 'is-live': hasLiveUrl }">
                <span v-if="hasLiveUrl" class="status-pulse" aria-hidden="true"></span>
                <span>{{ hasLiveUrl ? 'LIVE SITE' : 'ARCHIVE' }}</span>
              </span>
            </div>

            <div class="mockup-viewport-outer">
              <div
                ref="viewportRef"
                class="mockup-scroll-viewport"
                tabindex="0"
                :aria-label="`Scrollable full-page preview of ${project.title}`"
                @scroll.passive="onMockupScroll"
              >
                <img
                  v-if="showFullMockupImage"
                  :src="project.fullMockup"
                  :alt="`${project.title} full landing page mockup`"
                  class="mockup-full-img"
                  decoding="async"
                  @error="fullMockupFailed = true"
                />

                <div v-else class="mockup-blueprint-stack">
                  <div
                    v-for="(section, idx) in project.sections"
                    :key="section.title"
                    class="mockup-blueprint-block"
                    :class="`bp-step-${idx + 1}`"
                  >
                    <div class="bp-top-row">
                      <span class="bp-label">{{ section.label }}</span>
                      <span class="bp-tag">SECTION 0{{ idx + 1 }}</span>
                    </div>
                    <h3 class="bp-title">{{ section.title }}</h3>
                    <div class="bp-wireframe" aria-hidden="true">
                      <span class="bp-line w-lg"></span>
                      <span class="bp-line w-md"></span>
                    </div>
                  </div>
                </div>
              </div>

              <div
                class="mockup-scroll-cue"
                :class="{ 'is-hidden': mockupScrolled }"
                aria-hidden="true"
              >
                <span>Scroll inside to explore full page ↓</span>
              </div>
            </div>
          </div>
        </section>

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
