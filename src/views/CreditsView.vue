<script setup lang="ts">
import { VTable } from 'vuetify/components'

// Aufgabe 2: jedes verwendete Medium hier eintragen
const media = [
  {
    type: 'Schriftart',
    title: 'System-Schrift (system-ui)',
    author: 'Betriebssystem der Nutzer:innen',
    source: '–',
    license: 'Keine Einbindung, wird lokal vom Gerät geladen',
    changes: '–',
  },
  {
    type: 'Bild',
    title: '[Titel]',
    author: '[Urheber:in]',
    source: '[URL, z. B. Wikimedia Commons]',
    license: '[z. B. CC BY 4.0]',
    changes: '[zugeschnitten / keine]',
  },
  {
    type: 'Video',
    title: '[Titel]',
    author: '[Urheber:in]',
    source: '[URL]',
    license: '[Lizenz]',
    changes: '[…]',
  },
  {
    type: 'Sound',
    title: '[Titel]',
    author: '[Urheber:in]',
    source: '[URL]',
    license: '[Lizenz]',
    changes: '[…]',
  },
  {
    type: 'Text',
    title: 'Alle Texte dieser Website',
    author: '[Vorname Nachname]',
    source: 'Eigene Erstellung',
    license: '© Run4ward, alle Rechte vorbehalten',
    changes: '–',
  },
]
</script>

<template>
  <div>
    <h1 class="mb-4">Medien- und Lizenznachweise</h1>
    <p class="mb-6">
      Auf dieser Seite dokumentieren wir alle auf der Website verwendeten Medien
      samt Urheber:innen und Lizenzen.
    </p>

    <!-- Wrapper ermöglicht horizontales Scrollen der Tabelle auf schmalen Bildschirmen -->
    <div class="table-scroll" tabindex="0" role="region" aria-labelledby="credits-caption">
      <v-table>
        <caption id="credits-caption" class="text-start mb-2">Verwendete Medien</caption>
        <thead>
          <tr>
            <th scope="col">Art</th>
            <th scope="col">Titel</th>
            <th scope="col">Urheber:in</th>
            <th scope="col">Quelle</th>
            <th scope="col">Lizenz</th>
            <th scope="col">Änderungen</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in media" :key="item.type + item.title">
            <td>{{ item.type }}</td>
            <td>{{ item.title }}</td>
            <td>{{ item.author }}</td>
            <td>{{ item.source }}</td>
            <td>{{ item.license }}</td>
            <td>{{ item.changes }}</td>
          </tr>
        </tbody>
      </v-table>
    </div>
  </div>
</template>

<style scoped>
.table-scroll {
  overflow-x: auto;
}

caption {
  font-weight: 700;
}
</style>