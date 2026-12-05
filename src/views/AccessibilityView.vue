<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div>
    <h1 class="mb-4">Erklärung zur Barrierefreiheit</h1>

    <h2 class="mt-8 mb-2">Stand der Barrierefreiheit</h2>
      <p>
      In Hinsicht auf Barrierefreiheit ist Run4ward darin bemüht sich an den Regeln und Guidelines der Web Content Accessibility Guidelines (WCAG) 2.2 zu halten. 
      Dabei wird die Konformitätsstufe AA herangenommen. 
      </p>

    <h2 class="mt-8 mb-2">Wie wird auf Barrierefreiheit überprüft?</h2>
    <p>
      Die Barrierefreiheit wurde am 04.12.2026 geprüft. Folgende Methoden wurden hierbei verwendet: 
    </p>

    <ol class="pl-6">
      <li>Automatisierte Prüfung und manuelle Anpassung mit WAVE</li>
      <li>Automatisierte Prüfung und manuelle Anpassung mit axe DevTools</li>
      <li>Manuelle Überprüfung der Bedienung mit der Tastatur</li>
      <li>Manuelle Überprüfung der Inhalte und Bedienelemente bei 200 % Browserzoom</li>
      <li>Manuelle Überprüfung mit Hilfe eines Screenreader-Test mit Voice-Over</li>
    </ol>

    <h2 class="mt-8 mb-2">Feedback und Kontakt</h2>
    <p>
      Falls Barrieren gefunden wurden sind, melden Sie uns diese über die
      <router-link to="/kontakt">Kontaktseite</router-link>
      oder per E-Mail an <a href="mailto:[max.mustermann@beispielexample.com]">max.mustermann@beispielexample.com</a>.
      Wir bemühen uns Ihre Anliegen schnellstens zu bearbeiten.
    </p>

    <h2 class="mt-8 mb-2">Durchsetzungsverfahren</h2>
    <p>
      [Zuständige Marktüberwachungsbehörde nach dem Barrierefreiheitsgesetz (BaFG) –
      vor der Abgabe prüfen und mit Kontaktdaten ergänzen …]
    </p>
  </div>
</template>