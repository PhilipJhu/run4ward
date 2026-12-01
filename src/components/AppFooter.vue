<script setup lang="ts">
import { VBtn, VDivider, VFooter } from 'vuetify/components'

const legalLinks = [
  { title: 'Über uns', to: '/ueber-uns' },
  { title: 'Lizenz', to: '/lizenz' },
  { title: 'Kontakt', to: '/kontakt' },
  { title: 'Impressum', to: '/impressum' },
  { title: 'Datenschutz', to: '/datenschutz' },
  { title: 'Barrierefreiheit', to: '/barrierefreiheit' },
  { title: 'Bildnachweise', to: '/bildnachweise' },
]

const year = new Date().getFullYear()
</script>

<template>
  <!-- v-footer rendert ein <footer>-Element (Landmark "contentinfo") -->
  <v-footer
    class="d-flex flex-column ga-2 py-6 text-center"
    color="surface-container"
  >
    <nav aria-label="Rechtliches und Informationen">
      <ul class="footer-links d-flex flex-wrap justify-center ga-1">
        <li v-for="link in legalLinks" :key="link.to">
          <v-btn
            :to="link.to"
            variant="text"
            density="comfortable"
            class="footer-link"
          >
            {{ link.title }}
          </v-btn>
        </li>
      </ul>
    </nav>

    <v-divider class="my-2" length="50" thickness="2" />

    <p class="text-body-2">
      Run4ward ist ein Übungsprojekt. Käufe und Freischaltungen werden nur simuliert.
    </p>

    <v-divider class="w-100" />

    <p class="text-body-2">
      © {{ year }} <strong>Run4ward</strong> · Wien
    </p>
  </v-footer>
</template>

<style scoped>
.footer-links {
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer-link {
  letter-spacing: normal;
  text-transform: none;
}

/* text-body-2 bringt sonst die Roboto-Schrift von Vuetify mit */
.text-body-2 {
  font-family: inherit;
}
</style>