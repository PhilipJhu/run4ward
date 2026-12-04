<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { VAlert, VBtn, VForm, VTextarea, VTextField } from 'vuetify/components'

const name = ref('')
const email = ref('')
const message = ref('')
const sent = ref(false)

const required = (value: string) => !!value.trim() || 'Bitte fülle dieses Feld aus.'
const validEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || 'Bitte gib eine gültige E-Mail-Adresse ein.'

// Mock: Es wird nichts versendet
async function submit(event: Promise<{ valid: boolean }>) {
  const { valid } = await event
  if (!valid) return
  sent.value = true
  name.value = ''
  email.value = ''
  message.value = ''
}
</script>

<template>
  <div>
    <h1 class="mb-4">Kontakt</h1>
    <p class="mb-6">
      Du hast Fragen zu Run4ward? Schreib uns über das Formular oder per E-Mail an
      <a href="mailto:[kontakt@beispiel.at]">[max.mustermann@beispielgmail.com]</a>.
    </p>

    <!-- aria-live, damit Screenreader die Bestätigung ansagen -->
    <div aria-live="polite">
      <v-alert v-if="sent" type="success" variant="tonal" class="mb-6">
        Danke für deine Nachricht! (Übungsprojekt – es wurde nichts versendet.)
      </v-alert>
    </div>

    <v-form class="contact-form" validate-on="submit lazy" @submit.prevent="submit">
      <v-text-field
        v-model="name"
        label="Name"
        autocomplete="name"
        :rules="[required]"
        required
        class="planner-text-field"
      />
      <v-text-field
        v-model="email"
        label="E-Mail-Adresse"
        type="email"
        autocomplete="email"
        :rules="[required, validEmail]"
        required
        class="planner-text-field"
      />
      <v-textarea
        v-model="message"
        label="Nachricht"
        :rules="[required]"
        required
        class="planner-text-field"
      />
      <p class="mb-4 text-body-2">
        Informationen zur Verarbeitung deiner Daten findest du in der
        <router-link to="/datenschutz">Datenschutzerklärung</router-link>.
      </p>
      <v-btn type="submit" color="primary">Nachricht senden</v-btn>
    </v-form>
  </div>
</template>

<style scoped>
.contact-form {
  max-width: 36rem;
}

.text-body-2 {
  font-family: inherit;
}
.planner-text-field :deep(.v-field-label) {
  color: rgb(var(--v-theme-on-surface));
  opacity: 1;
}
</style>