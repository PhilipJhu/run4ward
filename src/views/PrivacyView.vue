<script setup lang="ts">
// Abschnitte als Daten, damit oben ein Inhaltsverzeichnis entstehen kann
const sections = [
  { id: 'verantwortlicher', title: '1. Verantwortlicher', text: '[Name, Anschrift, E-Mail – wie im Impressum]' },
  { id: 'grundsaetze', title: '2. Allgemeines', text: '[Verarbeitung nur auf Grundlage der DSGVO und des DSG …]' },
  { id: 'hosting', title: '3. Hosting und Server-Logfiles', text: '[GitHub Pages: IP-Adresse, Zeitpunkt, Browser; Rechtsgrundlage Art. 6 Abs. 1 lit. f DSGVO; Drittlandübermittlung USA …]' },
  { id: 'kontakt', title: '4. Kontaktformular und E-Mail', text: '[Name, E-Mail, Nachricht; Zweck Beantwortung; Rechtsgrundlage Art. 6 Abs. 1 lit. b bzw. f; Speicherdauer …]' },
  { id: 'kauf', title: '5. Kauf und Benutzerkonto', text: '[Vertragsdaten, Zahlungsabwicklung über (simulierten) Zahlungsanbieter; Art. 6 Abs. 1 lit. b und c; steuerliche Aufbewahrung 7 Jahre (§ 132 BAO) …]' },
  { id: 'trainingsdaten', title: '6. Trainingsangaben in der App', text: '[Laufniveau, Ziel, Häufigkeit; Zweck Planvorschlag; keine Gesundheitsdaten im Sinne von Art. 9 DSGVO erheben bzw. prüfen …]' },
  { id: 'cookies', title: '7. Cookies und lokale Speicherung', text: '[technisch notwendige Cookies/LocalStorage (§ 165 Abs. 3 TKG 2021); optionale Cookies nur mit Einwilligung …]' },
  { id: 'analyse', title: '8. Analyse-Tools', text: '[(gemocktes) Analyse-Tool, z. B. Matomo; nur nach Einwilligung, Art. 6 Abs. 1 lit. a; Widerruf jederzeit …]' },
  { id: 'rechte', title: '9. Deine Rechte', text: '[Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerspruch, Widerruf der Einwilligung …]' },
  { id: 'beschwerde', title: '10. Beschwerderecht', text: '[Beschwerde bei der Österreichischen Datenschutzbehörde, Barichgasse 40–42, 1030 Wien, dsb.gv.at]' },
]

// Hash-Router: #-Anker würden als Route interpretiert, daher per JS scrollen
function scrollTo(id: string) {
  const target = document.getElementById(id)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target?.focus({ preventScroll: true })
  target?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
}
</script>

<template>
  <div>
    <h1 class="mb-4">Datenschutzerklärung</h1>
    <p>Stand: [Datum]</p>

    <nav aria-labelledby="toc-title" class="mt-6">
      <h2 id="toc-title" class="mb-2">Inhalt</h2>
      <ol class="ml-6">
        <li v-for="section in sections" :key="section.id">
          <a :href="`#${section.id}`" @click.prevent="scrollTo(section.id)">
            {{ section.title.replace(/^\d+\.\s/, '') }}
          </a>
        </li>
      </ol>
    </nav>

    <section
      v-for="section in sections"
      :id="section.id"
      :key="section.id"
      :aria-labelledby="`${section.id}-title`"
      tabindex="-1"
    >
      <h2 :id="`${section.id}-title`" class="mt-8 mb-2">{{ section.title }}</h2>
      <p>{{ section.text }}</p>
    </section>
  </div>
</template>

<style scoped>
section:focus {
  outline: none;
}
</style>