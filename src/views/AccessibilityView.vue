<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div>
    <h1 class="mb-4">Erklärung zur Barrierefreiheit</h1>
    <p>
      Run4ward ist bemüht, diese Website im Einklang mit den Web Content Accessibility
      Guidelines (WCAG) 2.2 auf Konformitätsstufe AA barrierefrei zugänglich zu machen.
    </p>

    <h2 class="mt-8 mb-2">Stand der Vereinbarkeit</h2>
    <p>[Diese Website ist vollständig / teilweise mit WCAG 2.2 AA vereinbar …]</p>

    <h2 class="mt-8 mb-2">Nicht barrierefreie Inhalte</h2>
    <p>[Bekannte Einschränkungen auflisten – oder: „Derzeit sind keine Einschränkungen bekannt.“]</p>

    <h2 class="mt-8 mb-2">Umgesetzte Maßnahmen</h2>
    <ul class="ml-6">
      <li>Link zum Überspringen der Navigation („Zum Hauptinhalt springen“)</li>
      <li>Sichtbare Fokusmarkierung für Tastaturnutzung</li>
      <li>Semantische Struktur mit Landmarks und Überschriftenhierarchie</li>
      <li>Eindeutige Seitentitel für jede Unterseite</li>
      <li>[Farbkontraste geprüft, Alternativtexte, Untertitel für Videos …]</li>
    </ul>

    <h2 class="mt-8 mb-2">Erstellung dieser Erklärung</h2>
    <p>
      Diese Erklärung wurde am [Datum] erstellt. Grundlage ist eine Selbstbewertung mit
      [WAVE, axe DevTools, Tastaturtest, Screenreader-Test mit NVDA/VoiceOver …].
    </p>

    <h2 class="mt-8 mb-2">Feedback und Kontakt</h2>
    <p>
      Sind dir Barrieren aufgefallen? Melde sie uns über die
      <router-link to="/kontakt">Kontaktseite</router-link>
      oder per E-Mail an <a href="mailto:[kontakt@beispiel.at]">[kontakt@beispiel.at]</a>.
      Wir antworten innerhalb von [14 Tagen].
    </p>

    <h2 class="mt-8 mb-2">Durchsetzungsverfahren</h2>
    <p>
      [Zuständige Marktüberwachungsbehörde nach dem Barrierefreiheitsgesetz (BaFG) –
      vor der Abgabe prüfen und mit Kontaktdaten ergänzen …]
    </p>
  </div>
</template>