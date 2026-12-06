<script setup lang="ts">
import { RouterView } from 'vue-router'
import { VApp, VContainer, VMain } from 'vuetify/components'
import AppBar from './components/AppBar.vue'
import AppFooter from './components/AppFooter.vue'
import CookieBanner from './components/CookieBanner.vue'

// Fokus direkt setzen statt über den Hash zu navigieren –
// funktioniert so auch mit createWebHashHistory (z. B. GitHub Pages).
function skipToMain() {
  document.getElementById('main-content')?.focus()
}
</script>

<template>
  <v-app>
    <a class="skip-link" href="#main-content" @click.prevent="skipToMain">
      Zum Hauptinhalt springen
    </a>

    <app-bar />

    <v-main id="main-content" tabindex="-1">
      <v-container class="page-content">
        <router-view />
      </v-container>
    </v-main>

    <cookie-banner />

    <app-footer />
  </v-app>
</template>

<style>
.v-application {
  font-family: 'Roboto', system-ui, sans-serif;
  line-height: 1.5;
}

:focus-visible {
  outline: 3px solid rgb(var(--v-theme-primary));
  outline-offset: 4px;
}

/* Programmatischer Fokus auf <main> braucht keinen Rahmen um die ganze Seite */
#main-content:focus {
  outline: none;
}

.page-content {
  max-width: 90rem;
  padding: clamp(1rem, 4vw, 3rem);
}

.skip-link {
  position: fixed;
  z-index: 2000;
  inset-block-start: 1rem;
  inset-inline-start: 1rem;
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  background: rgb(var(--v-theme-surface));
  color: rgb(var(--v-theme-primary));
  font-weight: 600;
  white-space: nowrap;
}

.skip-link:not(:focus) {
  clip-path: inset(50%);
}
</style>