<script setup lang="ts">
import { VAppBar, VBtn } from 'vuetify/components'
</script>

<template>
  <v-app-bar class="app-bar" color="surface" flat :height="64">
    <v-btn
      class="brand"
      to="/"
      color="#235439"
      variant="text"
      size="large"
      :active="false"
    >
      Run4ward
    </v-btn>
  </v-app-bar>
</template>

<style scoped>
.app-bar {
  border-bottom: 1px solid rgb(var(--v-theme-surface-container));
}

.brand {
  margin-inline-start: clamp(0.5rem, 4vw, 3rem);
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: normal;
  text-transform: none;
}
</style>