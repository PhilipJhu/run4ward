<script setup lang="ts">
// Angaben gemäß § 5 ECG, § 14 UGB und § 24/§ 25 MedienG – Platzhalter ersetzen
const imprint = [
  { label: 'Medieninhaber und Diensteanbieter', value: '[Vorname Nachname], Run4ward' },
  { label: 'Rechtsform', value: 'Einzelunternehmen' },
  { label: 'Unternehmensgegenstand', value: '[Vertrieb von Software / Web-Apps zur Trainingsplanung]' },
  { label: 'Anschrift', value: '[Straße Nr., PLZ] Wien, Österreich' },
  { label: 'E-Mail', value: '[kontakt@beispiel.at]' },
  { label: 'Telefon', value: '[+43 …]' },
  { label: 'UID-Nummer', value: '[falls vorhanden – sonst Zeile entfernen]' },
  { label: 'Gewerbebehörde', value: '[Magistratisches Bezirksamt für den … Bezirk]' },
  { label: 'Mitgliedschaft', value: '[Wirtschaftskammer Wien, Fachgruppe …]' },
  { label: 'Anwendbare Rechtsvorschriften', value: '[Gewerbeordnung (GewO), abrufbar unter www.ris.bka.gv.at]' },
]
</script>

<template>
  <div>
    <h1 class="mb-4">Impressum</h1>

    <dl class="imprint">
      <template v-for="entry in imprint" :key="entry.label">
        <dt>{{ entry.label }}</dt>
        <dd>{{ entry.value }}</dd>
      </template>
    </dl>

    <h2 class="mt-8 mb-2">Offenlegung gemäß § 25 MedienG</h2>
    <p>
      [Grundlegende Richtung: Information über das Angebot von Run4ward und Vertrieb der Web-App …]
    </p>

    <h2 class="mt-8 mb-2">Hinweis</h2>
    <p>
      Diese Website ist ein Übungsprojekt im Rahmen einer Lehrveranstaltung an der TU Wien.
      Das Unternehmen ist fiktiv, Käufe werden nur simuliert.
    </p>
  </div>
</template>

<style scoped>
.imprint {
  display: grid;
  grid-template-columns: minmax(12rem, max-content) 1fr;
  gap: 0.5rem 1.5rem;
}

.imprint dt {
  font-weight: 700;
}

.imprint dd {
  margin: 0;
}

@media (max-width: 40rem) {
  .imprint {
    grid-template-columns: 1fr;
  }

  .imprint dd {
    margin-block-end: 0.75rem;
  }
}
</style>