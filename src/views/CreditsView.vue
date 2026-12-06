<script setup lang="ts">
import { VTable } from 'vuetify/components'

// Aufgabe 2: jedes verwendete Medium hier eintragen
const media = [
  {
    type: 'Schriftart',
    title: 'Roboto (400, 500, 700)',
    author: 'The Roboto Project Authors',
    source: 'npm-Paket @fontsource/roboto, Version 5.3.0',
    license: 'SIL Open Font License 1.1',
    changes: '–',
  },
  {
    type: 'Laufsymbol (Bildmarke)',
    title: 'Run4ward Symbol',
    author: 'Philip Jhu',
    source: 'Eigene Erstellung',
    license: '© Run4ward, alle Rechte vorbehalten',
  },
  {
    type: 'Klangmarke',
    title: 'Run4ward Klangmarke',
    author: 'Philip Jhu',
    source: 'Eigene Erstellung',
    license: '© Run4ward, alle Rechte vorbehalten',
    changes: '[zugeschnitten / keine]',
  },
  {
    type: 'Text',
    title: 'Alle Texte dieser Website',
    author: 'Philip Jhu',
    source: 'Eigene Erstellung',
    license: '© Run4ward, alle Rechte vorbehalten',
    changes: '–',
  },
  {
    type: 'Foto',
    title: 'Human running gait – terminal swing to heel strike (2024 Ljubljana Marathon)',
    author: 'Petar Milošević',
    source: 'Wikimedia Commons URL: https://commons.wikimedia.org/wiki/File:Human_running_gait_-_terminal_swing_to_heel_strike_(runner_with_Asics_Metaspeed_Edge_Paris_-_2024_Ljubljana_Marathon).jpg',
    license: 'CC BY-SA 4.0',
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
        <caption id="credits-caption" class="text-start ma-4">Verwendete Medien</caption>
        <thead>
          <tr>
            <th scope="col">Art</th>
            <th scope="col">Titel</th>
            <th scope="col">Urheber:in</th>
            <th scope="col">Quelle</th>
            <th scope="col">Lizenz</th>

          </tr>
        </thead>
        <tbody>
          <tr v-for="item in media" :key="item.type + item.title">
            <td>{{ item.type }}</td>
            <td>{{ item.title }}</td>
            <td>{{ item.author }}</td>
            <td>{{ item.source }}</td>
            <td>{{ item.license }}</td>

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