<script setup lang="ts">
import { VAppBar, VBtn } from 'vuetify/components'
import logo from '../assets/Run4WardLogo.png'
</script>

<template>
  <v-app-bar class="app-bar" color="surface" flat :height="64">
    <v-btn
      class="brand"
      to="/"
      color="primary"
      variant="text"
      size="large"
      :active="false"
    >
      <span class="brand-content">
        <img :src="logo" alt="" width="36" height="36" class="brand-logo" />
        <span>Run4ward</span>
      </span>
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

.brand-content {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.brand-logo {
  object-fit: contain;
}
</style>