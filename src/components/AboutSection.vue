<script setup>
import { ref, computed, onBeforeUnmount } from 'vue';
import { FUN_FACTS } from '../data/funFacts';

const miawAwake = ref(false);
let miawTimer = null;

const factOpen = ref(false);
const factIndex = ref(0);
let factTimer = null;

const currentFact = computed(() => FUN_FACTS[factIndex.value] || '');

function wakeCat() {
  miawAwake.value = true;
  if (miawTimer) clearTimeout(miawTimer);
  miawTimer = setTimeout(() => {
    miawAwake.value = false;
  }, 1800);
}

function nextFunFact() {
  factIndex.value = (factIndex.value + 1) % FUN_FACTS.length;
  factOpen.value = true;
  if (factTimer) clearTimeout(factTimer);
  factTimer = setTimeout(() => {
    factOpen.value = false;
  }, 4500);
}

onBeforeUnmount(() => {
  if (miawTimer) clearTimeout(miawTimer);
  if (factTimer) clearTimeout(factTimer);
});
</script>

<template>
  <section id="about" class="about-section">
    <button
      type="button"
      class="miaw-perch"
      :class="{ 'is-awake': miawAwake }"
      aria-label="Wake the sleeping pixel cat"
      @click="wakeCat"
    >
      <span class="miaw-zzz z1" aria-hidden="true">z</span>
      <span class="miaw-zzz z2" aria-hidden="true">Z</span>
      <span class="miaw-bubble" role="status">{{ miawAwake ? 'miaw~' : 'miaw~' }}</span>
      <img
        class="miaw-sprite"
        src="/images/miaw.gif"
        alt="Sleeping calico pixel cat"
        width="96"
        height="96"
      />
    </button>

    <div class="about-inner">
      <span class="about-eyebrow">01 · ABOUT ME</span>
      <h2 class="about-headline">Hi there! Glad you made it past the sleeping cat.</h2>

      <div class="about-top">
        <div class="about-intro">
          <div class="about-bio">
            <p>
              I'm <strong>Fero Fasya</strong>, a Software Engineer &amp; Informatics Student based in
              Bandung, Indonesia. I build full-stack web products, AI-powered workflows, and
              interactive interfaces that feel deliberate down to the last pixel.
            </p>
            <p>
              My work spans client enterprise platforms — from ERP systems and live tracking tools to
              automated billing apps — alongside creative experiments with <strong>3D VRM AI</strong>,
              real-time WebSockets, and expressive motion design.
            </p>
          </div>

          <ul class="about-highlights">
            <li class="highlight-pill">
              <span class="dot dot-blue" aria-hidden="true"></span>
              <span>9+ Shipped Client Systems</span>
            </li>
            <li class="highlight-pill">
              <span class="dot dot-green" aria-hidden="true"></span>
              <span>Global #1 · Google Cloud Arcade</span>
            </li>
            <li class="highlight-pill">
              <span class="dot dot-yellow" aria-hidden="true"></span>
              <span>1st Place · Vibe Coding</span>
            </li>
            <li class="highlight-pill">
              <span class="dot dot-red" aria-hidden="true"></span>
              <span>BTS.ID Frontend Intern</span>
            </li>
          </ul>
        </div>

        <div class="portrait-card">
          <div class="portrait-frame">
            <img src="/images/portrait.jpg" alt="Portrait of Fero Fasya" loading="lazy" />
            <span class="portrait-tag">
              <span class="dot dot-green" aria-hidden="true"></span>
              <span>Fero · Bandung, ID</span>
            </span>
          </div>
        </div>
      </div>

      <div class="about-bento-row">
        <article class="about-card">
          <h3 class="card-heading">Core Stack &amp; Ecosystem</h3>
          <ul class="stack-chips">
            <li>Vue 3 &amp; Vite</li>
            <li>React / Next.js</li>
            <li>TypeScript</li>
            <li>Tailwind CSS</li>
            <li>Three.js &amp; VRM</li>
            <li>Google Gemini API</li>
            <li>Laravel / PHP</li>
            <li>Node.js &amp; WebSockets</li>
            <li>PostgreSQL / MySQL</li>
            <li>Git &amp; CI/CD</li>
          </ul>
        </article>

        <article class="about-card card-curiosities">
          <h3 class="card-heading">Side Quests</h3>
          <p class="card-copy">
            Off the clock, I build talking 3D companions with lip-sync, prototype desktop Electron
            games, and obsess over clean typography, retro pixel charm, and playful micro-details.
          </p>

          <button
            type="button"
            class="funfact-cat"
            :class="{ 'is-open': factOpen }"
            aria-label="Reveal a fun fact about Fero"
            @click="nextFunFact"
          >
            <img
              class="dance-sprite"
              src="/images/dance.gif"
              alt="Dancing pixel cat"
              width="76"
              height="76"
            />
            <span class="funfact-bubble" role="status">
              <span class="ff-tag">FUN FACT · {{ factIndex + 1 }}/{{ FUN_FACTS.length }}</span>
              <span class="ff-text">{{ currentFact }}</span>
            </span>
          </button>
        </article>
      </div>
    </div>
  </section>
</template>
