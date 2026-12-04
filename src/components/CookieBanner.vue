<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { VBtn, VSnackbar } from 'vuetify/components'

type Consent = 'necessary' | 'analytics'

const storageKey = 'run4ward-cookie-consent'
const emit = defineEmits<{ change: [consent: Consent | null] }>()
const isOpen = ref(false)
const heading = ref<HTMLElement | null>(null)
const settingsButton = ref<InstanceType<typeof VBtn> | null>(null)

onMounted(async () => {
  let saved: string | null = null

  try {
    saved = localStorage.getItem(storageKey)
  } catch {
    // Die Auswahl ist auch bei gesperrtem Browserspeicher möglich.
  }

  const consent = saved === 'necessary' || saved === 'analytics' ? saved : null
  isOpen.value = consent === null
  emit('change', consent)

  // Die Snackbar liegt im DOM am Ende der Seite. Ohne Fokus müssten Tastaturnutzer:innen
  // erst durch die ganze Seite tabben, um sie zu erreichen.
  if (isOpen.value) {
    await nextTick()
    heading.value?.focus()
  }
})

// Verdeckt die Snackbar fokussierte Elemente? Dieser Abstand verhindert es (WCAG 2.4.11)
watch(
  isOpen,
  (open) => {
    document.documentElement.classList.toggle('cookie-banner-open', open)
  },
  { immediate: true },
)

async function saveConsent(consent: Consent) {
  try {
    localStorage.setItem(storageKey, consent)
  } catch {
    // Die Auswahl gilt in diesem Fall bis zum Neuladen.
  }

  emit('change', consent)
  isOpen.value = false
  await nextTick()
  // Fokus auf den Button statt auf einen Container, damit der Fokus sichtbar und benannt ist
  settingsButton.value?.$el.focus()
}

async function openSettings() {
  isOpen.value = true
  await nextTick()
  heading.value?.focus()
}
</script>

<template>
  <v-snackbar
    v-model="isOpen"
    class="cookie-snackbar"
    :timeout="-1"
    location="bottom center"
    color="surface-container"
    rounded="xl"
    max-width="40rem"
  >
    <h2 ref="heading" class="cookie-title" tabindex="-1">Cookie-Einstellungen</h2>
    <p class="cookie-text">
      Run4ward speichert Ihre Auswahl im Browser, damit diese Abfrage nicht erneut erscheint.
      Das ist technisch notwendig. Eine Analyse erfolgt nur mit Ihrer Einwilligung und wird in
      diesem Uni-Projekt lediglich simuliert. Sie können Ihre Auswahl jederzeit über
      „Cookie-Einstellungen“ ändern.
      <router-link to="/datenschutz" class="text-primary">Zur Datenschutzerklärung</router-link>
    </p>

    <!-- Buttons im Inhalt statt im Actions-Slot: so stehen sie nebeneinander und linksbündig -->
    <div class="cookie-actions">
      <v-btn color="primary" variant="outlined" @click="saveConsent('necessary')">
        Analyse ablehnen
      </v-btn>
      <v-btn color="primary" variant="outlined" @click="saveConsent('analytics')">
        Analyse zulassen
      </v-btn>
    </div>
  </v-snackbar>

  <v-btn v-if="!isOpen" ref="settingsButton" variant="text" @click="openSettings">
    Cookie-Einstellungen
  </v-btn>
</template>

<style scoped>
.cookie-title {
  margin: 0 0 0.375rem;
  font-size: 1.125rem;
  line-height: 1.3;
}

.cookie-text {
  margin: 0 0 0.75rem;
  font-size: 0.9375rem;
  line-height: 1.45;
}

.cookie-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
</style>

<style>
/* Die Innenabstände der Snackbar stammen von Vuetify und liegen außerhalb dieser Komponente */
.cookie-snackbar .v-snackbar__content {
  padding: 1rem 1.25rem;
}

/* Platz für die Snackbar, damit fokussierte Elemente beim Scrollen nicht verdeckt werden.
   Wert bei Bedarf an die Höhe der Snackbar anpassen (auf dem Smartphone ist sie höher). */
html.cookie-banner-open {
  scroll-padding-bottom: 20rem;
}
</style>