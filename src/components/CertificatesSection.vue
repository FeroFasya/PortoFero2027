<script setup>
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue';
import { USE_LOCAL_IMAGES, CATEGORY_DOT, CERTIFICATES } from '../data/certificates';

const CATEGORIES = [
  { key: 'All', label: 'All' },
  { key: 'Awards', label: 'Awards', dot: 'dot-yellow' },
  { key: 'Experience', label: 'Experience', dot: 'dot-green' },
  { key: 'Training', label: 'Training', dot: 'dot-blue' },
  { key: 'Events', label: 'Events', dot: 'dot-red' }
];

const activeFilter = ref('All');
const showAllInAllMode = ref(false);
const selectedCert = ref(null);
const modalImageFailed = ref(false);
const closeBtnRef = ref(null);

const categoryCounts = computed(() => {
  const counts = { All: CERTIFICATES.length };
  for (const cat of CATEGORIES) {
    if (cat.key !== 'All') {
      counts[cat.key] = CERTIFICATES.filter((c) => c.category === cat.key).length;
    }
  }
  return counts;
});

const filteredCerts = computed(() =>
  activeFilter.value === 'All'
    ? CERTIFICATES
    : CERTIFICATES.filter((c) => c.category === activeFilter.value)
);

const visibleCerts = computed(() =>
  activeFilter.value === 'All' && !showAllInAllMode.value
    ? filteredCerts.value.slice(0, 8)
    : filteredCerts.value
);

const showMoreToggle = computed(
  () => activeFilter.value === 'All' && filteredCerts.value.length > 8
);

const hasDriveLink = computed(
  () =>
    selectedCert.value &&
    typeof selectedCert.value.driveLink === 'string' &&
    selectedCert.value.driveLink.trim().startsWith('http')
);

const shouldRenderLocalImage = computed(
  () =>
    Boolean(
      USE_LOCAL_IMAGES &&
        selectedCert.value &&
        selectedCert.value.image &&
        !modalImageFailed.value
    )
);

function selectFilter(key) {
  activeFilter.value = key;
  showAllInAllMode.value = false;
}

function toggleShowAll() {
  showAllInAllMode.value = !showAllInAllMode.value;
}

async function openCertModal(cert) {
  selectedCert.value = cert;
  modalImageFailed.value = false;
  await nextTick();
  if (closeBtnRef.value) {
    closeBtnRef.value.focus();
  }
}

function closeCertModal() {
  selectedCert.value = null;
}

function onKeyDown(event) {
  if (event.key === 'Escape' && selectedCert.value) {
    closeCertModal();
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeyDown);
});
</script>

<template>
  <section id="certificates" class="cert-section">
    <div class="cert-inner">
      <div class="cert-header">
        <div>
          <span class="cert-eyebrow">03 · CERTIFICATES &amp; CREDENTIALS</span>
          <h2 class="cert-title">Verified milestones, workshops &amp; awards.</h2>
        </div>

        <div class="cert-filters" role="tablist" aria-label="Filter certificates by category">
          <button
            v-for="cat in CATEGORIES"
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
      </div>

      <div class="cert-list">
        <button
          v-for="cert in visibleCerts"
          :key="cert.id"
          type="button"
          class="cert-row"
          :aria-label="`Preview certificate ${cert.title}`"
          @click="openCertModal(cert)"
        >
          <span class="cert-row-date">{{ cert.date }}</span>
          <div class="cert-row-main">
            <div class="cert-row-title-line">
              <span class="cert-row-title">{{ cert.title }}</span>
              <span class="cert-cat-pill">
                <span
                  class="dot"
                  :class="CATEGORY_DOT[cert.category] || 'dot-blue'"
                  aria-hidden="true"
                ></span>
                {{ cert.category }}
              </span>
            </div>
            <span class="cert-row-desc">{{ cert.desc }}</span>
          </div>
          <span class="cert-row-action">
            Preview <span class="cert-row-arrow" aria-hidden="true">↗</span>
          </span>
        </button>
      </div>

      <div v-if="showMoreToggle" class="cert-more-wrap">
        <button type="button" class="cert-more-btn" @click="toggleShowAll">
          {{
            showAllInAllMode
              ? 'Show Less ↑'
              : `Show All ${filteredCerts.length} Certificates ↓`
          }}
        </button>
      </div>
    </div>

    <div
      class="cert-modal"
      :class="{ 'is-open': Boolean(selectedCert) }"
      :aria-hidden="String(!selectedCert)"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div class="cert-modal-backdrop" @click="closeCertModal"></div>

      <div class="cert-modal-card">
        <div class="cert-modal-top">
          <div class="cert-modal-meta">
            <span v-if="selectedCert" class="modal-cat-pill">
              <span
                class="dot"
                :class="CATEGORY_DOT[selectedCert.category] || 'dot-blue'"
                aria-hidden="true"
              ></span>
              <span>{{ selectedCert.category }}</span>
            </span>
            <span v-if="selectedCert" class="modal-date">{{ selectedCert.date }}</span>
          </div>
          <button
            ref="closeBtnRef"
            type="button"
            class="cert-modal-close"
            aria-label="Close certificate preview"
            @click="closeCertModal"
          >
            ×
          </button>
        </div>

        <h3 id="modal-title" class="cert-modal-title">
          {{ selectedCert ? selectedCert.title : '' }}
        </h3>
        <p class="cert-modal-desc">
          {{ selectedCert ? selectedCert.desc : '' }}
        </p>

        <div class="cert-preview-box">
          <img
            v-if="shouldRenderLocalImage"
            class="modal-img"
            :src="selectedCert.image"
            :alt="selectedCert.title"
            @error="modalImageFailed = true"
          />

          <div v-else class="credential-card-art">
            <div class="cred-spectrum" aria-hidden="true"></div>
            <span class="cred-badge">VERIFIED CREDENTIAL</span>
            <p class="cred-art-title">{{ selectedCert ? selectedCert.title : '' }}</p>
            <p class="cred-art-sub">
              {{ selectedCert ? `${selectedCert.category} · Issued ${selectedCert.date}` : '' }}
            </p>
          </div>
        </div>

        <div class="cert-modal-actions">
          <a
            v-if="hasDriveLink"
            class="modal-drive-btn"
            :href="selectedCert.driveLink.trim()"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open Original on Google Drive ↗
          </a>
          <span v-else class="modal-local-note">Certificate link coming soon</span>
        </div>
      </div>
    </div>
  </section>
</template>
