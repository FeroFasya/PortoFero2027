<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue';
import { useTheme } from '../composables/useTheme';

const { isLight } = useTheme();

const footerRef = ref(null);
const canvasRef = ref(null);
const wordmarkWrapRef = ref(null);
const giantNameRef = ref(null);

let topoRaf = null;
let resizeTimer = null;
let footerObserver = null;
let cleanupListeners = null;
let stopThemeWatch = null;

function fitGiantName() {
  const el = giantNameRef.value;
  const container = wordmarkWrapRef.value;
  if (!el || !container) return;

  el.style.fontSize = '';
  const available = container.clientWidth * 0.96;
  const needed = el.scrollWidth;
  if (available > 0 && needed > available) {
    const currentPx = parseFloat(getComputedStyle(el).fontSize);
    if (currentPx > 0) {
      el.style.fontSize = `${(currentPx * (available / needed)).toFixed(2)}px`;
    }
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

onMounted(() => {
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitGiantName);
  }

  let lastWindowWidth = window.innerWidth;
  const canvas = canvasRef.value;
  const footer = footerRef.value;

  if (!canvas || !footer) {
    const onResizeFallback = () => {
      const nextWidth = window.innerWidth;
      if (nextWidth === lastWindowWidth) return;
      lastWindowWidth = nextWidth;
      fitGiantName();
    };
    window.addEventListener('resize', onResizeFallback, { passive: true });
    cleanupListeners = () => window.removeEventListener('resize', onResizeFallback);
    fitGiantName();
    return;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isCoarsePointer = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let isCompact = false;
  let cols = 52;
  let rows = 26;
  let field = new Float32Array((cols + 1) * (rows + 1));
  let isVisible = false;
  let lastFrameTime = 0;
  const startTime = performance.now();

  let pointerX = 0.5;
  let pointerY = 0.5;
  let smoothPX = 0.5;
  let smoothPY = 0.5;
  let pointerActive = 0;
  let smoothActive = 0;

  const DARK_LEVELS = [
    { value: -0.78, color: 'rgba(66, 133, 244, 0.14)', width: 1.0 },
    { value: -0.58, color: 'rgba(99, 102, 241, 0.18)', width: 1.0 },
    { value: -0.38, color: 'rgba(56, 189, 248, 0.22)', width: 1.2 },
    { value: -0.18, color: 'rgba(52, 168, 83, 0.19)', width: 1.0 },
    { value: 0.02, color: 'rgba(251, 188, 4, 0.20)', width: 1.3 },
    { value: 0.22, color: 'rgba(66, 133, 244, 0.24)', width: 1.1 },
    { value: 0.42, color: 'rgba(139, 92, 246, 0.20)', width: 1.0 },
    { value: 0.62, color: 'rgba(52, 211, 153, 0.24)', width: 1.25 },
    { value: 0.82, color: 'rgba(234, 67, 53, 0.16)', width: 1.0 }
  ];

  const LIGHT_LEVELS = [
    { value: -0.78, color: 'rgba(37, 99, 235, 0.22)', width: 1.0 },
    { value: -0.58, color: 'rgba(14, 165, 233, 0.24)', width: 1.0 },
    { value: -0.38, color: 'rgba(99, 102, 241, 0.20)', width: 1.2 },
    { value: -0.18, color: 'rgba(16, 185, 129, 0.22)', width: 1.0 },
    { value: 0.02, color: 'rgba(217, 119, 6, 0.20)', width: 1.3 },
    { value: 0.22, color: 'rgba(59, 130, 246, 0.24)', width: 1.1 },
    { value: 0.42, color: 'rgba(124, 58, 237, 0.18)', width: 1.0 },
    { value: 0.62, color: 'rgba(13, 148, 136, 0.22)', width: 1.25 },
    { value: 0.82, color: 'rgba(234, 67, 53, 0.16)', width: 1.0 }
  ];

  function lerpEdge(level, vA, vB) {
    const diff = vB - vA;
    if (Math.abs(diff) < 1e-6) return 0.5;
    return Math.max(0, Math.min(1, (level - vA) / diff));
  }

  function topoField(nx, ny, t, px, py, pStrength) {
    let val =
      Math.sin(nx * 2.5 + t * 0.2) * Math.cos(ny * 2.2 - t * 0.16) * 0.54 +
      Math.sin(nx * 1.8 + ny * 2.0 - t * 0.14) * 0.31 +
      Math.cos(Math.hypot(nx - 0.18, ny + 0.08) * 3.5 - t * 0.22) * 0.27 +
      Math.sin(nx * 4.0 - ny * 2.9 + t * 0.11) * 0.13;

    if (pStrength > 0.005) {
      const dist = Math.hypot(nx - px, ny - py);
      val += Math.exp(-dist * dist * 2.4) * 0.38 * pStrength;
    }

    return val;
  }

  function drawFrame(now) {
    const t = (now - startTime) * 0.001;
    smoothPX += (pointerX - smoothPX) * 0.08;
    smoothPY += (pointerY - smoothPY) * 0.08;
    smoothActive += (pointerActive - smoothActive) * 0.06;

    ctx.clearRect(0, 0, width, height);

    const cellW = width / cols;
    const cellH = height / rows;
    const aspect = width / Math.max(1, height);

    const px = (smoothPX - 0.5) * 2.2 * aspect;
    const py = (smoothPY - 0.5) * 2.2;

    for (let j = 0; j <= rows; j++) {
      const ny = (j / rows - 0.5) * 2.2;
      const rowStart = j * (cols + 1);
      for (let i = 0; i <= cols; i++) {
        const nx = (i / cols - 0.5) * 2.2 * aspect;
        field[rowStart + i] = topoField(nx, ny, t, px, py, smoothActive);
      }
    }

    const activeLevels = isLight.value ? LIGHT_LEVELS : DARK_LEVELS;
    for (const lvl of activeLevels) {
      const threshold = lvl.value;
      ctx.beginPath();
      ctx.strokeStyle = lvl.color;
      ctx.lineWidth = lvl.width;

      for (let j = 0; j < rows; j++) {
        const y = j * cellH;
        const rowOffset = j * (cols + 1);
        const nextRowOffset = (j + 1) * (cols + 1);

        for (let i = 0; i < cols; i++) {
          const v00 = field[rowOffset + i];
          const v10 = field[rowOffset + i + 1];
          const v11 = field[nextRowOffset + i + 1];
          const v01 = field[nextRowOffset + i];

          const b0 = v00 > threshold ? 8 : 0;
          const b1 = v10 > threshold ? 4 : 0;
          const b2 = v11 > threshold ? 2 : 0;
          const b3 = v01 > threshold ? 1 : 0;
          const code = b0 | b1 | b2 | b3;

          if (code === 0 || code === 15) continue;

          const x = i * cellW;
          const topX = x + lerpEdge(threshold, v00, v10) * cellW;
          const topY = y;
          const rightX = x + cellW;
          const rightY = y + lerpEdge(threshold, v10, v11) * cellH;
          const botX = x + lerpEdge(threshold, v01, v11) * cellW;
          const botY = y + cellH;
          const leftX = x;
          const leftY = y + lerpEdge(threshold, v00, v01) * cellH;

          const seg = (ax, ay, bx, by) => {
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
          };

          switch (code) {
            case 1:
            case 14:
              seg(leftX, leftY, botX, botY);
              break;
            case 2:
            case 13:
              seg(botX, botY, rightX, rightY);
              break;
            case 3:
            case 12:
              seg(leftX, leftY, rightX, rightY);
              break;
            case 4:
            case 11:
              seg(topX, topY, rightX, rightY);
              break;
            case 5:
              seg(leftX, leftY, topX, topY);
              seg(botX, botY, rightX, rightY);
              break;
            case 6:
            case 9:
              seg(topX, topY, botX, botY);
              break;
            case 7:
            case 8:
              seg(leftX, leftY, topX, topY);
              break;
            case 10:
              seg(topX, topY, rightX, rightY);
              seg(leftX, leftY, botX, botY);
              break;
          }
        }
      }

      ctx.stroke();
    }
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    isCompact = width < 768 || isCoarsePointer;
    dpr = isCompact ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    cols = isCompact ? 28 : 52;
    rows = isCompact
      ? Math.min(40, Math.max(18, Math.round((cols * height) / width)))
      : Math.min(36, Math.max(22, Math.round((cols * height) / width)));

    const neededSize = (cols + 1) * (rows + 1);
    if (!field || field.length !== neededSize) {
      field = new Float32Array(neededSize);
    }
  }

  function loop(now) {
    if (!isVisible) return;
    const minInterval = isCompact ? 45 : 33;
    if (now - lastFrameTime >= minInterval) {
      lastFrameTime = now;
      drawFrame(now);
    }
    topoRaf = requestAnimationFrame(loop);
  }

  const onPointerMove = (event) => {
    const rect = footer.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX = (event.clientX - rect.left) / rect.width;
    pointerY = (event.clientY - rect.top) / rect.height;
    pointerActive = 1;
  };

  const onPointerLeave = () => {
    pointerActive = 0;
  };

  const onResize = () => {
    const nextWidth = window.innerWidth;
    if (nextWidth === lastWindowWidth) return;
    lastWindowWidth = nextWidth;

    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeTimer = null;
      fitGiantName();
      resize();
      if (reducedMotionQuery.matches) {
        drawFrame(performance.now());
      }
    }, 150);
  };

  if (!isCoarsePointer) {
    footer.addEventListener('pointermove', onPointerMove, { passive: true });
    footer.addEventListener('pointerleave', onPointerLeave, { passive: true });
  }
  window.addEventListener('resize', onResize, { passive: true });

  cleanupListeners = () => {
    if (!isCoarsePointer) {
      footer.removeEventListener('pointermove', onPointerMove);
      footer.removeEventListener('pointerleave', onPointerLeave);
    }
    window.removeEventListener('resize', onResize);
  };

  fitGiantName();
  resize();

  stopThemeWatch = watch(isLight, () => {
    if (width && height) {
      drawFrame(performance.now());
    }
  });

  if (reducedMotionQuery.matches) {
    drawFrame(performance.now());
    return;
  }

  footerObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          lastFrameTime = 0;
          if (!topoRaf) topoRaf = requestAnimationFrame(loop);
        } else if (topoRaf) {
          cancelAnimationFrame(topoRaf);
          topoRaf = null;
        }
      }
    },
    { threshold: 0.01 }
  );
  footerObserver.observe(footer);
});

onBeforeUnmount(() => {
  if (stopThemeWatch) {
    stopThemeWatch();
    stopThemeWatch = null;
  }
  if (resizeTimer) {
    clearTimeout(resizeTimer);
    resizeTimer = null;
  }
  if (topoRaf) {
    cancelAnimationFrame(topoRaf);
    topoRaf = null;
  }
  if (cleanupListeners) cleanupListeners();
  if (footerObserver) {
    footerObserver.disconnect();
    footerObserver = null;
  }
});
</script>

<template>
  <div>
    <div class="google-spectrum-bar" aria-hidden="true">
      <div class="spectrum-glow"></div>
      <div class="spectrum-line"></div>
    </div>

    <footer ref="footerRef" class="gdg-footer">
      <div class="footer-bg" aria-hidden="true">
        <div class="topo-ambient"></div>
        <canvas ref="canvasRef" class="footer-topo-canvas"></canvas>
        <div class="footer-vignette"></div>
      </div>

      <div class="footer-inner">
        <div ref="wordmarkWrapRef" class="wordmark-wrap">
          <span ref="giantNameRef" class="giant-name">Fero R Fasya</span>
        </div>

        <div class="footer-pill-bar">
          <div class="footer-pill-primary">
            <a class="pill-link pill-email" href="mailto:ferofasya@gmail.com">
              ferofasya@gmail.com
            </a>
            <button
              type="button"
              class="pill-up pill-up-mobile"
              aria-label="Back to top"
              @click="scrollToTop"
            >
              ↑ Top
            </button>
          </div>

          <span class="pill-sep" aria-hidden="true">·</span>

          <div class="footer-pill-socials">
            <a
              class="pill-link"
              href="https://github.com/FeroFasya"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              class="pill-link"
              href="https://linkedin.com/in/ferofasya"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              class="pill-link"
              href="https://instagram.com/rferofai"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </div>

          <span class="pill-sep" aria-hidden="true">·</span>

          <button
            type="button"
            class="pill-up pill-up-desktop"
            aria-label="Back to top"
            @click="scrollToTop"
          >
            ↑ Top
          </button>
        </div>
      </div>
    </footer>
  </div>
</template>
