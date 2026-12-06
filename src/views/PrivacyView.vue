<script setup lang="ts">
const stand = '6. Dezember 2026'

// Abschnitte als Daten, damit oben ein Inhaltsverzeichnis entstehen kann.
const sections = [
  {
    id: 'verantwortlicher',
    title: '1. Verantwortlicher',
    text: [
      'Verantwortlicher für die Datenverarbeitung auf dieser Website ist Philip Jhu, Run4ward (Einzelunternehmen), Musterstraße 12, 1210 Wien, Österreich, E-Mail: support@run4ward.example.',
    ],
  },
  {
    id: 'grundsaetze',
    title: '2. Allgemeines',
    text: [
      'Run4ward ist ein Uni-Projekt. Prozesse wie Kauf, Benutzerkonto, Kontaktformular und Analyse werden nur simuliert.',
      'In den folgenden Abschnitten erfahren Sie, welche Daten beim Besuch der Website anfallen und welche Angaben Ihr Browser für den Wochenplan und die Cookie-Einstellungen verwendet.',
    ],
  },
  {
    id: 'hosting',
    title: '3. Hosting und Server-Logfiles',
    text: [
      'Run4ward wird über GitHub Pages bereitgestellt. Beim Besuch der Website speichert GitHub Ihre IP-Adresse zu Sicherheitszwecken. Wir von Run4ward haben keinen Zugriff auf diese Protokolle. GitHub Pages wird verwendet, um die Website sicher und zuverlässig bereitzustellen.',
      'GitHub kann Daten auch in den USA verarbeiten und nimmt am EU-US Data Privacy Framework teil. Weitere Informationen zur Speicherdauer und zur Datenübermittlung finden Sie in der Datenschutzerklärung von GitHub.',
    ],
  },
  {
    id: 'kontakt',
    title: '4. Kontaktformular und E-Mail',
    text: [
      'Das Kontaktformular dient in diesem Übungsprojekt nur zur Demonstration. Ihre Eingaben werden beim Absenden weder übermittelt noch gespeichert.'
    ],
  },
  {
    id: 'kauf',
    title: '5. Kauf und Benutzerkonto',
    text: [
      'Für den Erwerb des Zuganges verarbeiten wir Ihren Namen, Ihre E-Mail-Adresse, Ihre Zugangsdaten (das Passwort nur in gesicherter Form), die Vertragsdaten (Kaufdatum, Preis, Laufzeit) und die Angaben zur Zahlung. Die Zahlungsdaten verarbeitet der Zahlungsdienstleister direkt. Run4ward erhält nur die Bestätigung der Zahlung.',
      'Wir würden Ihre Daten verwenden, um den Kauf abzuwickeln und Ihren persönlichen Zugang freizuschalten. Diese Angaben sind für den Kauf einer LizenZ erforderlich. Der Zahlungsdienstleister erhält die Daten, die er für die Zahlung benötigt.',
      'Rechnungen und andere aufbewahrungspflichtige Unterlagen speichern wir sieben Jahre. Ihr Konto und die dazugehörigen Daten würden wir spätestens drei Monate nach Ablauf Ihres Zugangs löschen.',    
      'In diesem Übungsprojekt werden der Kauf und Freischaltung nur simuliert. Es wird kein Konto angelegt, es werden keine Zahlungsdaten abgefragt und es wird nichts abgebucht.',
    ],
  },
  {
    id: 'trainingsdaten',
    title: '6. Trainingsangaben in der App',
    text: [
      'In der Web-App wählen Sie Ihr Laufniveau, Ihr Laufziel und die Anzahl Ihrer Läufe pro Woche aus. Anhand dieser Daten erstellt Run4ward einen passenden Wochenplan. Der Vorschlag beruht ausschließlich auf diesen Angaben.',
      'Run4ward fragt keine Gesundheitsdaten ab. Die Angaben werden gespeichert, solange Ihr Konto besteht. Wenn Sie Ihr Konto löschen, werden auch diese Angaben gelöscht.',
      'In diesem Übungsprojekt wird Ihre Auswahl nur in Ihrem Browser verarbeitet. Sie wird weder übertragen noch dauerhaft gespeichert.',
    ],
  },
  {
    id: 'cookies',
    title: '7. Cookies',
    text: [
      'Run4ward speichert Ihre Auswahl aus dem Cookie-Hinweis in Ihrem Browser. So müssen Sie Ihre Auswahl nicht bei jedem Besuch erneut treffen. Run4ward verwendet keine Tracking-Cookies.',
      'Über „Cookie-Einstellungen“ am Seitenende können Sie Ihre Auswahl jederzeit ändern. Wenn Sie die gespeicherte Auswahl löschen, erscheint der Hinweis beim nächsten Besuch wieder.',
    ],
  },
  {
    id: 'analyse',
    title: '8. Web-Analyse',
    text: [
      'Analyse-Tools werden verwendet, um zu sehen wie die Run4ward Webseite genutzt wird. Damit wir sie einfacher und nutzerfreundlicher gestalten können',
      'Diese Analyse erfolgt nur, wenn Sie im Cookie-Hinweis „Analyse zulassen“ wählen (§ 165 Abs. 3 TKG 2021, Art. 6 Abs. 1 lit. a DSGVO). Wenn Sie „Analyse ablehnen“ auswählen, findet keine Auswertung statt und Sie können die Website uneingeschränkt nutzen. Ihre Auswahl können Sie jederzeit über „Cookie-Einstellungen“ anpassen.',
      'In diesem Übungsprojekt wird die Analyse nur simuliert. Unabhängig von Ihrer Auswahl wird kein Analyse-Tool geladen und es werden keine Daten erhoben oder übermittelt.',
    ],
  },
  {
    id: 'sicherheit',
    title: '9. Datensicherheit',
    text: [
      'Die Verbindung zu Run4ward ist über HTTPS verschlüsselt. Im Übungsprojekt werden weder Benutzerkonten erstellt noch Passwörter gespeichert. Die Auswahl im Cookie-Hinweis dient zu Demonstrationszwecken. Unabhängig von Ihrer Auswahl wird kein Analyse-Tool geladen.'
    ],
  },
  {
    id: 'rechte',
    title: '10. Ihre Rechte',
    text: [
      'Eine Auskunft Ihrer personenbezogenen Daten können Sie jederzeit verlangen und sind auch berechtigt unter gesetzlichen Voraussetzungen diese zu berichtigen und löschen zu lassen. Sie können auch die Verarbeitung einschränken lassen, Ihre Daten in einem übertragbaren Format erhalten oder einer Verarbeitung auf Grundlage berechtigter Interessen widersprechen. Wenn Sie eingewilligt haben, können Sie Ihre Einwilligung jederzeit zurückziehen.',
      'Wenn Sie Ihre Rechte ausüben möchten, schreiben Sie uns an support@run4ward.example. Wir bemühen uns, Ihr Anliegen schnellstmöglich zu bearbeiten.',
    ],
  }
]

// Hash-Router: #-Anker würden als Route interpretiert, daher per JS scrollen
function scrollToSection(id: string) {
  const target = document.getElementById(id)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target?.focus({ preventScroll: true })
  target?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
}
</script>

<template>
  <div>
    <h1 class="mb-4">Datenschutzerklärung</h1>
    <p>Stand: {{ stand }}</p>

    <nav aria-labelledby="toc-title" class="mt-6">
      <h2 id="toc-title" class="mb-2">Inhalt</h2>
      <ol class="ml-6">
        <li v-for="section in sections" :key="section.id">
          <v-btn
            type="button"
            variant="text"
            class="toc-button"
            @click="scrollToSection(section.id)"
          >
            {{ section.title.replace(/^\d+\.\s/, '') }}
          </v-btn>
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
      <p v-for="(paragraph, index) in section.text" :key="index" class="mb-2">
        {{ paragraph }}
      </p>
    </section>
  </div>
</template>

<style scoped>

section {
  scroll-margin-block-start: 5rem;
}
</style>
