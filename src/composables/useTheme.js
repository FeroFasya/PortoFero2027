import { ref, computed } from 'vue';

const STORAGE_KEY = 'fero-theme';

function readInitialTheme() {
  if (typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light') {
    return 'light';
  }
  try {
    return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

const theme = ref(readInitialTheme());

function applyTheme(nextTheme) {
  const normalized = nextTheme === 'light' ? 'light' : 'dark';
  theme.value = normalized;

  if (typeof document !== 'undefined') {
    if (normalized === 'light') {
      document.documentElement.dataset.theme = 'light';
    } else {
      delete document.documentElement.dataset.theme;
    }
  }

  try {
    localStorage.setItem(STORAGE_KEY, normalized);
  } catch {
    // Ignore private browsing or restricted storage errors
  }
}

export function useTheme() {
  const isLight = computed(() => theme.value === 'light');

  function toggleTheme() {
    applyTheme(theme.value === 'light' ? 'dark' : 'light');
  }

  function setTheme(nextTheme) {
    applyTheme(nextTheme);
  }

  return {
    theme,
    isLight,
    toggleTheme,
    setTheme
  };
}
