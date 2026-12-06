<script setup lang="ts">
// Angaben gemäß § 5 ECG, § 14 UGB und § 24/§ 25 MedienG – Platzhalter ersetzen
const imprint = [
  { label: 'Medieninhaber und Diensteanbieter', value: 'Philip Jhu, Run4ward' },
  { label: 'Rechtsform', value: 'Einzelunternehmen' },
  { label: 'Unternehmensgegenstand', value: 'Vertrieb von Software / Web-Apps zur Trainingsplanung' },
  { label: 'Anschrift', value: 'Musterstraße 12, 1210 Wien, Österreich' },
  { label: 'E-Mail', value: 'support@run4ward.example' },
  { label: 'Telefon', value: '+43 7771234567' },
  { label: 'Gewerbebehörde', value: 'Magistratisches Bezirksamt für den 21. Bezirk' },
  { label: 'Mitgliedschaft', value: 'Wirtschaftskammer Wien, Fachgruppe Unternehmensberatung, Buchhaltung und Informationstechnologie (UBIT)' },
  { label: 'Anwendbare Rechtsvorschriften', value: 'Gewerbeordnung (GewO), abrufbar unter www.ris.bka.gv.at' },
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
    <ul class="pl-6">
      <li><strong>Medieninhaber:</strong> Philip Jhu, Run4ward</li>
      <li><strong>Unternehmensgegenstand:</strong> Vertrieb von Software und Web-Apps zur Trainingsplanung</li>
      <li><strong>Sitz:</strong> Wien</li>
      <li>
        <strong>Grundlegende Richtung:</strong> Information über das Angebot von Run4ward
        und Förderung des Absatzes der Web-App
      </li>
    </ul>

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