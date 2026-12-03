<script setup lang="ts">
import { VAlert } from 'vuetify/components'

// Zentrale Werte, damit Preis und Laufzeit überall gleich genannt werden
const stand = '2. Dezember 2026'
const price = '19,90 €'
const duration = '12 Monate'

</script>

<template>
  <div>
    <h1 class="mb-4">Lizenz und Nutzungsbedingungen</h1>
    <p>Stand: {{ stand }}</p>

    <h2 class="mt-8 mb-2">1. Geltungsbereich</h2>
    <p>
      Die "erworbene" Lizenz gilt für einen 12-monatigen Zugang für die Web-App Run4ward. Im Verkaufsmodell gilt der persönliche Zugang 12 Monate ab Freischaltung und 
      wird nicht automatisch verlängert.
    </p>

    <v-alert type="info" variant="tonal" class="mt-6">
      Hinweis: Run4ward ist ein Übungsprojekt. Es handelt sich hierbei um ein fiktives Verkaufsmodell im Rahmen eines Uni-Projektes. Kauf und Freischaltung werden nur simuliert. 
      Die folgenden Bedingungen zeigen, wie sie in einem echten Shop gelten würden.
    </v-alert>

    <h2 class="mt-8 mb-2">2. Erworbene Nutzungsrechte</h2>
    <p>Mit dem Kauf (19,90 € einmalig) erhältst du:</p>
    <ul class="ml-6">
      <li>Ein persönliches, nicht übertragbares, nicht ausschließliches Nutzungsrecht.</li>
      <li>Eine Laufzeit von 12 Monaten ab der Freischaltung (diese wird nicht automatisch erneuert).</li>
      <li>Dieses Nutzungsrecht ist für private Zwecke beschränkt.</li>
      <li>Die Nutzung ist nur im Browser beschränkt und erfolgt nur über dein persönliches und gültiges Konto.</li>
    </ul>

    <h2 class="mt-8 mb-2">3. Rechte, die bei Run4ward verbleiben</h2>
    <ul class="ml-6">
      <li>Alle Urheberrechte an Software, Trainingsvorlagen, Texten und Design verbleiben bei Run4ward. </li>
      <li>Ebenfalls gilt dies für Markenrechte für den Namen Run4ward, das Laufsymbol und an der Klangmarke verbleiben bei Run4ward. </li>
      <li>Daraus folgt ein Verbot: Es ist untersagt, die Web-App und ihre Inhalt weiterzugeben, weiterzuverkaufen oder zuvervielfältigen.</li>
      <li>Es ist auch untersagt den Quellcode zurückzuentwickeln (Reverse Engineering), soweit es das Gesetz nicht ausdrücklich erlaubt.</li>
      <li>Das Recht zur Weiterentwicklung und Änderung der App verbleibt bei Run4ward, solange der Funktionsumfang erhalten bleibt.</li>
    </ul>

    <h2 class="mt-8 mb-2">4. Gesundheitshinweis</h2>
    <v-alert type="info" variant="tonal" class="mb-4">
      Hinweis: Die Trainingsvorlagen sind kein Medizinprodukt und ersetzen keine fachliche ärztliche Beratung, sie dienen lediglich als allgemeine Trainingsvorschläge. Bei Vorerkrankungen oder Beschwerden sollten Sie vor Trainingsbeginn ärztlichen Kontakt aufsuchen und abklären lassen.
      <p>Das Training erfolgt ausschließlich auf eigene Verantwortung.</p>
    </v-alert>

    <h2 class="mt-8 mb-2">5. Haftungsbeschränkung</h2>
    <ul class="ml-6">
      <li>Die Haftung von Run4ward ist bei Vorsatz, grober Fahrlässigkeit und Schäden an Leben, Körper oder Gesundheit unbeschränkt.</li>
      <li>Run4ward haftet nicht für Schäden durch Nutzungsausfälle, wenn der Ausfall ausschließlich auf eine Störung technischer Probleme zurückzuführen ist und Run4ward ihn nicht zu vertreten hat.</li>
      <li>Die Trainingsvorlagen sind allgemein gehalten. Run4ward übernimmt keine Gewähr für die Eignung für Ihren Gesundheitszustand oder das Erreichen eines bestimmten Trainingsziels. Das Training erfolgt in Eigenverantwortung.</li>
      <li>Ihre gesetzlichen Rechte, insbesondere die Gewährleistung, bleiben unberührt.</li>
    </ul>

    <!-- <h2 class="mt-8 mb-2">6. Verfügbarkeit</h2>
    <p>[Keine Garantie auf ununterbrochene Erreichbarkeit, Wartungsfenster …]</p>

    <h2 class="mt-8 mb-2">7. Anwendbares Recht</h2>
    <p>[Österreichisches Recht unter Ausschluss des UN-Kaufrechts, Verbraucherschutz bleibt unberührt …]</p> -->
  </div>
</template>