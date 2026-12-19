<script setup>
import { useRoute } from 'vue-router';
import { useTheme } from '../composables/useTheme';

const route = useRoute();
const { isLight, toggleTheme } = useTheme();
</script>

<template>
  <header class="gdg-nav">
    <RouterLink to="/" class="gdg-brand" aria-label="Home | Software Engineer | IT Student">
      <svg class="gdg-brackets" viewBox="0 0 32 18" fill="none" aria-hidden="true">
        <path
          d="M11 2L3 9"
          stroke="#4285F4"
          stroke-width="2.8"
          stroke-linecap="round"
        />
        <path
          d="M3 9L11 16"
          stroke="#34A853"
          stroke-width="2.8"
          stroke-linecap="round"
        />
        <path
          d="M21 2L29 9"
          stroke="#FBBC04"
          stroke-width="2.8"
          stroke-linecap="round"
        />
        <path
          d="M29 9L21 16"
          stroke="#EA4335"
          stroke-width="2.8"
          stroke-linecap="round"
        />
      </svg>
      <div class="gdg-brand-text">
        <strong>Software Engineer</strong>
        <span class="brand-divider" aria-hidden="true">|</span>
        <span class="brand-sub">IT Student</span>
      </div>
    </RouterLink>

    <nav class="gdg-nav-links" aria-label="Primary navigation">
      <RouterLink class="nav-link" :to="{ path: '/', hash: '#about' }">About</RouterLink>
      <RouterLink
        class="nav-link"
        :class="{ 'is-route-active': route.path.startsWith('/clients') }"
        to="/clients"
      >
        Clients
      </RouterLink>
      <RouterLink
        class="nav-link"
        :class="{ 'is-route-active': route.path.startsWith('/creative') }"
        to="/creative"
      >
        Creative
      </RouterLink>
      <RouterLink class="nav-link" :to="{ path: '/', hash: '#certificates' }">
        Certificates
      </RouterLink>
      <RouterLink class="nav-link" :to="{ path: '/', hash: '#contact' }">Contact</RouterLink>

      <button
        type="button"
        class="theme-toggle-btn"
        :aria-label="isLight ? 'Switch to Dark Mode' : 'Switch to Milky Sky Light Mode'"
        :title="isLight ? 'Switch to Dark Mode' : 'Switch to Milky Sky Light Mode'"
        @click="toggleTheme"
      >
        <svg
          v-if="!isLight"
          class="theme-icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.9" />
          <path
            d="M12 2.5V5M12 19V21.5M4.93 4.93L6.7 6.7M17.3 17.3L19.07 19.07M2.5 12H5M19 12H21.5M4.93 19.07L6.7 17.3M17.3 6.7L19.07 4.93"
            stroke="currentColor"
            stroke-width="1.9"
            stroke-linecap="round"
          />
        </svg>

        <svg
          v-else
          class="theme-icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M20.2 14.5A8.2 8.2 0 0 1 9.5 3.8a8.2 8.2 0 1 0 10.7 10.7Z"
            stroke="currentColor"
            stroke-width="1.9"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>

      <RouterLink class="neu-cv-btn" :to="{ path: '/', hash: '#contact' }">
        <svg class="neu-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3V15M12 15L7 10M12 15L17 10M4 19H20"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <span>Download CV</span>
      </RouterLink>
    </nav>
  </header>
</template>
