<script setup lang="ts">
import { VCard, VCardText, VCardTitle, VTable } from 'vuetify/components'
import soundMark from '../assets/run4ward-klangmarke.mp3'
import logo from '../assets/Run4WardLogo.png'

// Aufgabe 3: drei unterschiedliche Markenformen (Wort- + Wortbildmarke zählen als eine)
const brands = [
  {
    form: 'Wortmarke',
    title: 'Run4ward',
    description: '„Run“ + „forward“ - Das Prinzip nach vorne zu schauen und immer einen Schritt nach dem anderen zu machen',
  },
  {
    form: 'Bildmarke',
    title: 'Run4ward-Laufsymbol',
    image: {
      src: logo,
      alt: 'Dunkelgrünes Symbol, das die Zahl 4 mit einem Laufschritt verbindet.',
    },
    description: 'Die Zahl 4, die mit der Silhouette eines Läufers verbunden wird',
  },
  {
    form: 'Klangmarke',
    title: 'Run4ward-Klagmarke',
    audio: soundMark,
    description: 'Die Klangmarke besteht aus vier aufsteigenden Tönen. Die vier Töne stehen für die 4 in „Run4ward“ und die steigende Tonfolge steht für den Schritt nach vorne',
  },
]

// Nizza-Klassifikation – vor der Abgabe mit der aktuellen Klassenliste abgleichen
const niceClasses = [
  { number: 41, description: 'Online-Trainingsprogramme für Freizeitläufer:innen.' },
  { number: 42, description: 'WebApp / Im Browser nutzbare Software zur Planung von Lauftrainingseinheiten' },
]
</script>

<template>
  <div>
    <h1 class="mb-4">Über uns</h1>

    <h2 class="mt-8 mb-2">Wer wir sind</h2>
    <p>
      Ich bin früher oft in das Fitnessstudio gegangen. Ich war damals so stark wie noch nie, aber Cardio war früher nie auf meinem Trainingsplan. Das hat dazu geführt, dass ich nie einen Kilometer frei
      Laufen konnte, ohne dabei immer wieder nach Luft schnappen zu müssen. Dann habe ich mich gefragt: „Was bringt es mir, im Gym so stark zu sein, wenn ich keinen Kilometer am Stück laufen kann?“
    </p>

    <p>
      So bin ich zum Laufen gekommen. Mittlerweile ist es ein Hobby und ein fixer Teil meiner Woche. 
      Mit Run4ward möchte ich anderen den Einstieg erleichtern und gemeinsam den ersten Schritt wagen. Die Web-App ist im Rahmen eines Uni-Projekts entstanden. Dahinter steht ein fiktives Einzelunternehmen mit Sitz in Wien, wo ich als Einzelunternehmer das Projekt leite.
    </p>

    <p>
      Wenn du mit dem Laufen anfangen willst oder dir mehr Struktur für deine Läufe wünschst, kannst du in Run4ward dein Laufniveau, dein Ziel und die Anzahl deiner Läufe pro Woche auswählen. 
      Die App zeigt dir dazu eine passende Wochenvorlage. So weißt du, an welchen Tagen du laufen kannst, welche Einheit dran ist und wie lange sie dauert. Damit wird dir 
      der schwierige Start erleichtert und somit kannst du deine Laufkrarriere starten. 
    </p>

    <p>
      Run forward!
    </p>

    <h2 class="mt-8 mb-4">Unsere Marken</h2>
    <div class="brand-grid">
      <v-card v-for="brand in brands" :key="brand.form" variant="outlined">
        <v-card-title tag="h3">{{ brand.form }}</v-card-title>
        <v-card-text>
          <img
            v-if="brand.image"
            :src="brand.image.src"
            :alt="brand.image.alt"
            class="brand-image mb-3"
          />
          <audio
            v-if="brand.audio"
            :src="brand.audio"
            controls
            preload="none"
            aria-label="Run4ward-Klangmarke"
            class="mb-3"
            style="max-width: 100%"
          ></audio>
          <p class="font-weight-bold mb-2">{{ brand.title }}</p>
          <p>{{ brand.description }}</p>
        </v-card-text>
      </v-card>
    </div>

    <h2 class="mt-8 mb-2">Nizza-Klassen</h2>
    <p class="mb-4">Run4ward-Marken sind für folgende Klassen der Nizza-Klassifikation vorgesehen:</p>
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

    <!-- <h2 class="mt-8 mb-2">Markenrecherche</h2>
    <p>
      [Dokumentation der Recherche: verwendete Datenbanken (EUIPO eSearch, TMview, Madrid Monitor),
      Suchbegriffe, Ergebnisse und Begründung, warum keine Markenrechte verletzt werden …]
    </p> -->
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

.brand-image {
  display: block;
  width: 9rem;
  max-width: 100%;
  height: auto;
  margin-inline: auto;
}
</style>