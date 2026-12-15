<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';

const lightPos = Math.random() < 0.5 ? 'pos-horizon' : 'pos-diagonal';
const isCovered = ref(false);

const heroRef = ref(null);
const heroCenterRef = ref(null);
const heroTitleRef = ref(null);

let rafId = null;
let heroObserver = null;
let cleanupScroll = null;
let cleanupPointer = null;
let cleanupResize = null;

function fitHeroTitle() {
  const el = heroTitleRef.value;
  const container = heroCenterRef.value;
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

onMounted(() => {
  const hero = heroRef.value;
  if (!hero) return;

  let lastWindowWidth = window.innerWidth;
  let cachedHeroHeight = hero.offsetHeight || window.innerHeight;

  function updateCoveredState() {
    const scrollTop = window.scrollY || 0;
    const nextCovered = scrollTop >= cachedHeroHeight + 80;
    if (nextCovered !== isCovered.value) {
      isCovered.value = nextCovered;
      if (nextCovered && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }
    return scrollTop;
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      fitHeroTitle();
      cachedHeroHeight = hero.offsetHeight || window.innerHeight;
      updateCoveredState();
    });
  }

  fitHeroTitle();
  updateCoveredState();

  const onResize = () => {
    const nextWidth = window.innerWidth;
    if (nextWidth === lastWindowWidth) return;
    lastWindowWidth = nextWidth;
    fitHeroTitle();
    cachedHeroHeight = hero.offsetHeight || window.innerHeight;
    updateCoveredState();
  };
  window.addEventListener('resize', onResize, { passive: true });
  cleanupResize = () => window.removeEventListener('resize', onResize);

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isMobileOrTouch = window.matchMedia(
    '(max-width: 768px), (hover: none) and (pointer: coarse)'
  ).matches;

  if (isMobileOrTouch || reducedMotionQuery.matches) {
    const onScrollMobile = () => {
      updateCoveredState();
    };
    window.addEventListener('scroll', onScrollMobile, { passive: true });
    cleanupScroll = () => window.removeEventListener('scroll', onScrollMobile);
    return;
  }

  const parallaxNodes = Array.from(hero.querySelectorAll('[data-parallax-y]'));
  let targetMouseX = 0;
  let targetMouseY = 0;
  let currentMouseX = 0;
  let currentMouseY = 0;
  let targetScroll = window.scrollY || 0;
  let currentScroll = targetScroll;
  let heroInView = true;

  function tickParallax() {
    currentMouseX += (targetMouseX - currentMouseX) * 0.08;
    currentMouseY += (targetMouseY - currentMouseY) * 0.08;
    currentScroll += (targetScroll - currentScroll) * 0.1;

    const heroHeight = Math.max(1, cachedHeroHeight);
    const scrollProgress = Math.min(1.2, Math.max(0, currentScroll / heroHeight));

    for (const node of parallaxNodes) {
      const yFactor = parseFloat(node.dataset.parallaxY || '0');
      const mFactor = parseFloat(node.dataset.parallaxMouse || '0');
      const offsetX = currentMouseX * mFactor;
      const offsetY = currentScroll * yFactor + currentMouseY * mFactor;
      node.style.setProperty('--px', `${offsetX.toFixed(2)}px`);
      node.style.setProperty('--py', `${offsetY.toFixed(2)}px`);
    }

    if (heroCenterRef.value) {
      const lagY = currentScroll * 0.18;
      const scale = 1 - Math.min(0.06, scrollProgress * 0.05);
      const rotY = currentMouseX * 4.2;
      const rotX = -currentMouseY * 3.2;
      heroCenterRef.value.style.transform =
        `translate3d(0, ${lagY.toFixed(2)}px, 0) ` +
        `scale(${scale.toFixed(4)}) ` +
        `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    }

    const settled =
      Math.abs(targetMouseX - currentMouseX) < 0.002 &&
      Math.abs(targetMouseY - currentMouseY) < 0.002 &&
      Math.abs(targetScroll - currentScroll) < 0.2;

    if (!settled && heroInView && !isCovered.value) {
      rafId = requestAnimationFrame(tickParallax);
    } else {
      rafId = null;
    }
  }

  function requestTick() {
    if (!rafId && heroInView && !isCovered.value) {
      rafId = requestAnimationFrame(tickParallax);
    }
  }

  const onScroll = () => {
    targetScroll = updateCoveredState();
    requestTick();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  cleanupScroll = () => window.removeEventListener('scroll', onScroll);

  const onPointerMove = (event) => {
    if (isCovered.value) return;
    const rect = hero.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    targetMouseX = (nx - 0.5) * 2;
    targetMouseY = (ny - 0.5) * 2;
    requestTick();
  };

  const onPointerLeave = () => {
    targetMouseX = 0;
    targetMouseY = 0;
    requestTick();
  };

  hero.addEventListener('pointermove', onPointerMove, { passive: true });
  hero.addEventListener('pointerleave', onPointerLeave, { passive: true });
  cleanupPointer = () => {
    hero.removeEventListener('pointermove', onPointerMove);
    hero.removeEventListener('pointerleave', onPointerLeave);
  };

  heroObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        heroInView = entry.isIntersecting;
        if (heroInView && !isCovered.value) {
          requestTick();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      }
    },
    { threshold: 0.01 }
  );
  heroObserver.observe(hero);
});

onBeforeUnmount(() => {
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  if (cleanupResize) cleanupResize();
  if (cleanupScroll) cleanupScroll();
  if (cleanupPointer) cleanupPointer();
  if (heroObserver) {
    heroObserver.disconnect();
    heroObserver = null;
  }
});
</script>

<template>
  <section
    ref="heroRef"
    id="hero"
    class="gdg-hero"
    :class="[lightPos, { 'is-covered': isCovered }]"
  >
    <div class="hero-bg" aria-hidden="true">
      <div class="irid-dark-bg">
        <div class="irid-orb o1" data-parallax-y="-0.12" data-parallax-mouse="18"></div>
        <div class="irid-orb o2" data-parallax-y="-0.08" data-parallax-mouse="-22"></div>
        <div class="irid-orb o3" data-parallax-y="-0.15" data-parallax-mouse="14"></div>
        <div class="irid-orb o4" data-parallax-y="-0.1" data-parallax-mouse="-16"></div>
        <div class="irid-orb o5" data-parallax-y="-0.06" data-parallax-mouse="24"></div>
      </div>

      <div class="sky-clouds" aria-hidden="true">
        <svg class="sky-cloud cloud-1" viewBox="0 0 180 78" fill="none">
          <g fill="rgba(255,255,255,0.86)">
            <rect x="78" y="6" width="26" height="12" rx="1.5" />
            <rect x="52" y="18" width="78" height="12" rx="1.5" />
            <rect x="26" y="30" width="128" height="14" rx="1.5" />
            <rect x="10" y="44" width="158" height="14" rx="1.5" />
            <rect x="24" y="58" width="122" height="12" rx="1.5" />
          </g>
          <g
            fill="rgba(79, 146, 206, 0.52)"
            font-family="'JetBrains Mono', monospace"
            font-size="8.5"
            font-weight="500"
          >
            <text x="84" y="15">+</text>
            <text x="97" y="15">.</text>
            <text x="58" y="27">t</text>
            <text x="74" y="27">%</text>
            <text x="91" y="27">t</text>
            <text x="112" y="27">:</text>
            <text x="34" y="40">.</text>
            <text x="51" y="40">+</text>
            <text x="70" y="40">s</text>
            <text x="90" y="40">t</text>
            <text x="112" y="40">:</text>
            <text x="134" y="40">+</text>
            <text x="20" y="54">s</text>
            <text x="42" y="54">t</text>
            <text x="64" y="54">:</text>
            <text x="86" y="54">s</text>
            <text x="106" y="54">%</text>
            <text x="128" y="54">.</text>
            <text x="148" y="54">t</text>
            <text x="38" y="67">:</text>
            <text x="66" y="67">.</text>
            <text x="96" y="67">+</text>
            <text x="122" y="67">.</text>
          </g>
        </svg>

        <svg class="sky-cloud cloud-2" viewBox="0 0 144 62" fill="none">
          <g fill="rgba(255,255,255,0.8)">
            <rect x="54" y="6" width="36" height="11" rx="1.5" />
            <rect x="30" y="17" width="84" height="11" rx="1.5" />
            <rect x="12" y="28" width="118" height="12" rx="1.5" />
            <rect x="24" y="40" width="92" height="11" rx="1.5" />
          </g>
          <g
            fill="rgba(79, 146, 206, 0.48)"
            font-family="'JetBrains Mono', monospace"
            font-size="8"
            font-weight="500"
          >
            <text x="62" y="14">+</text>
            <text x="77" y="14">:</text>
            <text x="38" y="25">t</text>
            <text x="58" y="25">s</text>
            <text x="80" y="25">.</text>
            <text x="98" y="25">t</text>
            <text x="20" y="37">.</text>
            <text x="44" y="37">%</text>
            <text x="68" y="37">t</text>
            <text x="92" y="37">+</text>
            <text x="114" y="37">s</text>
            <text x="34" y="48">:</text>
            <text x="60" y="48">s</text>
            <text x="86" y="48">.</text>
          </g>
        </svg>

        <svg class="sky-cloud cloud-3" viewBox="0 0 120 52" fill="none">
          <g fill="rgba(255,255,255,0.72)">
            <rect x="44" y="5" width="32" height="10" rx="1.5" />
            <rect x="20" y="15" width="76" height="11" rx="1.5" />
            <rect x="10" y="26" width="96" height="11" rx="1.5" />
            <rect x="28" y="37" width="60" height="9" rx="1.5" />
          </g>
          <g
            fill="rgba(79, 146, 206, 0.44)"
            font-family="'JetBrains Mono', monospace"
            font-size="7.5"
            font-weight="500"
          >
            <text x="52" y="13">:</text>
            <text x="64" y="13">+</text>
            <text x="30" y="23">s</text>
            <text x="54" y="23">t</text>
            <text x="78" y="23">.</text>
            <text x="18" y="34">+</text>
            <text x="46" y="34">%</text>
            <text x="72" y="34">s</text>
            <text x="92" y="34">:</text>
            <text x="44" y="44">.</text>
            <text x="68" y="44">t</text>
          </g>
        </svg>
      </div>

      <div class="pixel-matrix-bg"></div>
      <div class="hero-vignette"></div>

      <span class="bokeh-el bokeh-tl" data-parallax-y="-0.22" data-parallax-mouse="-28">&lt;</span>
      <span class="bokeh-el bokeh-br" data-parallax-y="-0.28" data-parallax-mouse="32">&gt;</span>
    </div>

    <div ref="heroCenterRef" class="hero-center">
      <h1 ref="heroTitleRef" class="chrome-pixel-title">Fero Fasya</h1>
    </div>

    <RouterLink
      class="scroll-cue"
      :to="{ path: '/', hash: '#about' }"
      aria-label="Scroll down to About Me"
    >
      ↓
    </RouterLink>
  </section>
</template>
