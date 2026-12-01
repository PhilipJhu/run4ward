<script setup lang="ts">
import { VCard, VCardText, VCardTitle, VTable } from 'vuetify/components'

// Aufgabe 3: drei unterschiedliche Markenformen (Wort- + Wortbildmarke zählen als eine)
const brands = [
  {
    form: 'Wortmarke',
    title: 'Run4ward',
    description: '[Bedeutung des Namens: „Run“ + „forward“ – vorwärts laufen, Fortschritt im Training …]',
  },
  {
    form: 'Bildmarke',
    title: '[Name des Logos]',
    description: '[Beschreibung des Symbols, Form- und Farbwahl, Bedeutung …]',
  },
  {
    form: '[Dritte Markenform, z. B. Klang-, Farb- oder Bewegungsmarke]',
    title: '[Titel]',
    description: '[Beschreibung und Bedeutung …]',
  },
]

// Nizza-Klassifikation – vor der Abgabe mit der aktuellen Klassenliste abgleichen
const niceClasses = [
  { number: 9, description: '[Herunterladbare Software / Apps zur Trainingsplanung …]' },
  { number: 41, description: '[Sportliche Ausbildung, Bereitstellung von Trainingsplänen …]' },
  { number: 42, description: '[Software as a Service (SaaS) …]' },
]
</script>

<template>
  <div>
    <h1 class="mb-4">Über uns</h1>

    <h2 class="mt-8 mb-2">Wer wir sind</h2>
    <p>
      [Kurzvorstellung: Einzelunternehmen mit Sitz in Wien, Gründer:in, Motivation hinter Run4ward …]
    </p>

    <h2 class="mt-8 mb-4">Unsere Marken</h2>
    <div class="brand-grid">
      <v-card v-for="brand in brands" :key="brand.form" variant="outlined">
        <v-card-title tag="h3">{{ brand.form }}</v-card-title>
        <v-card-text>
          <!-- TODO: Markendarstellung (Logo als <img> mit alt-Text, Audio mit <audio controls> …) -->
          <p class="font-weight-bold mb-2">{{ brand.title }}</p>
          <p>{{ brand.description }}</p>
        </v-card-text>
      </v-card>
    </div>

    <h2 class="mt-8 mb-2">Nizza-Klassen</h2>
    <p class="mb-4">Unsere Marken sind für folgende Klassen der Nizza-Klassifikation vorgesehen:</p>
    <v-table>
      <caption class="sr-only">Zuordnung der Marken zu Nizza-Klassen</caption>
      <thead>
        <tr>
          <th scope="col">Klasse</th>
          <th scope="col">Waren und Dienstleistungen</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="niceClass in niceClasses" :key="niceClass.number">
          <td>{{ niceClass.number }}</td>
          <td>{{ niceClass.description }}</td>
        </tr>
      </tbody>
    </v-table>

    <h2 class="mt-8 mb-2">Markenrecherche</h2>
    <p>
      [Dokumentation der Recherche: verwendete Datenbanken (EUIPO eSearch, TMview, Madrid Monitor),
      Suchbegriffe, Ergebnisse und Begründung, warum keine Markenrechte verletzt werden …]
    </p>
  </div>
</template>

<style scoped>
.brand-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: 1rem;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>