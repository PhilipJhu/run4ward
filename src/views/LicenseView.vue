<script setup lang="ts">
import { VAlert } from 'vuetify/components'
</script>

<template>
  <div>
    <h1 class="mb-4">Lizenz und Nutzungsbedingungen</h1>
    <p>Stand: [Datum]</p>

    <h2 class="mt-8 mb-2">1. Geltungsbereich</h2>
    <p>
      [Diese Bedingungen gelten für den Erwerb eines 12-monatigen Zugangs zur Web-App Run4ward …]
    </p>

    <h2 class="mt-8 mb-2">2. Erworbene Nutzungsrechte</h2>
    <p>Mit dem Kauf (19,90 € einmalig) erhältst du:</p>
    <ul class="ml-6">
      <li>[ein persönliches, nicht übertragbares, nicht ausschließliches Nutzungsrecht …]</li>
      <li>[Laufzeit: 12 Monate ab Freischaltung, keine automatische Verlängerung …]</li>
      <li>[Nutzung nur im Browser über dein persönliches Konto …]</li>
    </ul>

    <h2 class="mt-8 mb-2">3. Rechte, die bei Run4ward verbleiben</h2>
    <ul class="ml-6">
      <li>[alle Urheber- und Markenrechte an Software, Trainingsvorlagen, Texten und Design …]</li>
      <li>[Verbot von Weitergabe, Weiterverkauf, Vervielfältigung, Reverse Engineering …]</li>
      <li>[Recht zur Weiterentwicklung und Änderung der App …]</li>
    </ul>

    <h2 class="mt-8 mb-2">4. Gesundheitshinweis</h2>
    <v-alert type="info" variant="tonal" class="mb-4">
      [Die Trainingsvorlagen ersetzen keine ärztliche Beratung. Bei Vorerkrankungen oder
      Beschwerden vor Trainingsbeginn ärztlich abklären lassen …]
    </v-alert>

    <h2 class="mt-8 mb-2">5. Haftungsbeschränkung</h2>
    <p>
      [Haftung für leichte Fahrlässigkeit ausgeschlossen, soweit gesetzlich zulässig;
      keine Haftung für Verletzungen durch das Training; Ausnahmen bei Personenschäden
      nach österreichischem Recht beachten …]
    </p>

    <h2 class="mt-8 mb-2">6. Verfügbarkeit</h2>
    <p>[Keine Garantie auf ununterbrochene Erreichbarkeit, Wartungsfenster …]</p>

    <h2 class="mt-8 mb-2">7. Anwendbares Recht</h2>
    <p>[Österreichisches Recht unter Ausschluss des UN-Kaufrechts, Verbraucherschutz bleibt unberührt …]</p>
  </div>
</template>