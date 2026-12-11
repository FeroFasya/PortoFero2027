<script setup>
import HeroSection from '../components/HeroSection.vue';
import AboutSection from '../components/AboutSection.vue';
import CheckpointSection from '../components/CheckpointSection.vue';
import CertificatesSection from '../components/CertificatesSection.vue';
import ContactSection from '../components/ContactSection.vue';
import TopographicFooter from '../components/TopographicFooter.vue';
</script>

<template>
  <main>
    <HeroSection />

    <div class="content-sheet">
      <AboutSection />
      <CheckpointSection />
      <CertificatesSection />
      <ContactSection />
    </div>

    <TopographicFooter />
  </main>
</template>
