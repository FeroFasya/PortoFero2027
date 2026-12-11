<script setup>
import SiteNavbar from './components/SiteNavbar.vue';
</script>

<template>
  <SiteNavbar />
  <RouterView v-slot="{ Component }">
    <Transition name="route-fade" mode="out-in">
      <component :is="Component" />
    </Transition>
  </RouterView>
</template>
