<script setup lang="ts">
import { computed, ref } from 'vue'
import marathonPhoto from '../assets/ljubljana-marathon.jpg'

const testAccessActive = ref(false)

const runningLevels = ['Einstieg', 'Regelmäßig aktiv', 'Fortgeschritten']
const runningGoals = ['Ausdauer verbessern', 'Erste 5 km am Stück', '10-km-Lauf', 'Halbmarathon']
const weeklyRunOptions = [2, 3, 4]

const runningLevel = ref('Einstieg')
const runningGoal = ref('Ausdauer verbessern')
const weeklyRuns = ref(2)

const minutesByLevel: Record<string, number> = {
  Einstieg: 20,
  'Regelmäßig aktiv': 30,
  Fortgeschritten: 40,
}

const sundayExtraByGoal: Record<string, number> = {
  'Ausdauer verbessern': 5,
  'Erste 5 km am Stück': 0,
  '10-km-Lauf': 10,
  Halbmarathon: 15,
}

type SessionKind = 'easy' | 'varied' | 'recovery' | 'long'

const sessionsByRunCount: Record<number, { day: string; kind: SessionKind }[]> = {
  2: [
    { day: 'Mittwoch', kind: 'easy' },
    { day: 'Sonntag', kind: 'long' },
  ],
  3: [
    { day: 'Dienstag', kind: 'easy' },
    { day: 'Donnerstag', kind: 'varied' },
    { day: 'Sonntag', kind: 'long' },
  ],
  4: [
    { day: 'Dienstag', kind: 'easy' },
    { day: 'Donnerstag', kind: 'varied' },
    { day: 'Freitag', kind: 'recovery' },
    { day: 'Sonntag', kind: 'long' },
  ],
}

const weeklyPlan = computed(() => {
  const baseMinutes = minutesByLevel[runningLevel.value] ?? 20
  const sundayExtra = sundayExtraByGoal[runningGoal.value] ?? 5
  const isBeginner = runningLevel.value === 'Einstieg'

  const detailsByKind = {
    easy: {
      type: isBeginner ? 'Lockeres Laufen und Gehen im Wechsel' : 'Lockerer Dauerlauf',
      minutes: baseMinutes,
    },
    varied: {
      type: isBeginner ? 'Kurzer Lauf-Geh-Wechsel' : 'Lauf mit moderaten Tempowechseln',
      minutes: baseMinutes - 5,
    },
    recovery: {
      type: isBeginner ? 'Sehr lockerer Lauf-Geh-Wechsel' : 'Kurzer Erholungslauf',
      minutes: baseMinutes - 10,
    },
    long: {
      type: isBeginner ? 'Längerer Lauf-Geh-Wechsel' : 'Langer, lockerer Dauerlauf',
      minutes: baseMinutes + sundayExtra,
    },
  }

  return (sessionsByRunCount[weeklyRuns.value] ?? []).map(({ day, kind }) => ({
    day,
    ...detailsByKind[kind],
  }))
})
</script>

<template>
  <div>
    <v-row align="center" class="mb-6">
        <v-col cols="12" md="6">
            <h1 class="mb-4">Dein Laufplan für die Woche</h1>
            <p>
            Wähle dein Laufniveau, dein Ziel und ob du zwei-, drei- oder viermal pro Woche laufen möchtest.
            Run4ward zeigt dir einen Wochenplan mit Lauftagen, Laufarten und der Dauer jeder Einheit.
            </p>
        </v-col>

        <v-col cols="12" md="6">
            <v-card tag="figure" color="surface-container" variant="flat" rounded="xl" class="ma-0">
            <v-img
                :src="marathonPhoto"
                :aspect-ratio="1280 / 840"
                alt="Läufer beim Ljubljana-Marathon 2024 kurz vor dem Aufsetzen der Ferse"
            />
            <figcaption class="photo-credit px-4 py-2">
                Foto von Petar Milošević ·
                <router-link to="/bildnachweise">Bildnachweis</router-link>
            </figcaption>
            </v-card>
        </v-col>
    </v-row>

    <section class="mt-8" aria-labelledby="planner-heading">
        <h2 id="planner-heading" class="mb-4">Deinen Wochenplan einstellen</h2>

        <v-select
            v-model="runningLevel"
            :items="runningLevels"
            label="Laufniveau"
            variant="outlined"
            class="planner-select"
        />

        <v-select
            v-model="runningGoal"
            :items="runningGoals"
            label="Laufziel"
            variant="outlined"
            class="planner-select"
        />

        <v-select
            v-model="weeklyRuns"
            :items="weeklyRunOptions"
            label="Läufe pro Woche"
            variant="outlined"
            class="planner-select"
        />
    </section>

    <v-alert
      class="my-4 "
      variant="outlined"
      color="primary"
      density="compact"
      :icon="false"
      role="note"
    >
      Hinweis: Die Pläne sind allgemeine Orientierungshilfen und ersetzen keine ärztliche
      Beratung. Lass dich bei Vorerkrankungen oder Beschwerden vorher ärztlich beraten. Das Training
      erfolgt in Eigenverantwortung. Mehr dazu in den
      <router-link to="/lizenz">Nutzungsbedingungen</router-link>.
    </v-alert>

    <v-row>
        <v-col cols="12" md="8">
            <section class="mt-6" aria-labelledby="example-week-heading">
                <h2 id="example-week-heading" class="mb-2">So sieht dein Wochenplan aus</h2>

                <v-table class="rounded-xl overflow-hidden border">
                    <caption class="week-caption">
                    Auswahl: {{ runningLevel }} · {{ runningGoal }} · {{ weeklyRuns }} Läufe pro Woche
                    </caption>
                    <thead>
                    <tr>
                        <th scope="col">Tag</th>
                        <th scope="col">Laufart</th>
                        <th scope="col">Dauer</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr v-for="run in weeklyPlan" :key="run.day">
                        <th scope="row">{{ run.day }}</th>
                        <td>{{ run.type }}</td>
                        <td>{{ run.minutes }} Min.</td>
                    </tr>
                    </tbody>
                </v-table>
            </section>
        </v-col>

        <v-col cols="12" md="4">
            <v-card class="mt-6" variant="flat" color="surface-container" max-width="32rem" rounded="xl">
            <v-card-title tag="h2" class="pb-1 mb-0">Dein Zugang</v-card-title>
            <v-card-text>
                <p class="price mb-2 mt-0">19,90 € einmalig</p>
                <p>12 Monate persönlicher Zugang ab Freischaltung, ohne automatische Verlängerung.</p>

                <v-btn
                    class="mt-4"
                    color="primary"
                    variant="flat"
                    type="button"
                    :aria-disabled="testAccessActive"
                    @click="testAccessActive = true"
                    >
                    Testkauf simulieren
                </v-btn>

                <p class="mt-3" role="status">
                    {{
                        testAccessActive
                        ? 'Dein Testzugang ist freigeschaltet.'
                        : 'Der Kauf wird simuliert. Es wird kein Geld abgebucht.'
                    }}
                </p>
            </v-card-text>
            </v-card>
        </v-col>
    </v-row>
  </div>
</template>

<style scoped>
.week-caption {
  padding: 0.75rem 1rem;
  text-align: start;
}

.price {
  font-size: 1.5rem;
  font-weight: 700;
}
.photo-credit {
  font-size: 0.875rem;
  line-height: 1.5;
}

.photo-credit a {
  color: rgb(var(--v-theme-primary));
  text-underline-offset: 0.15em;
}

.planner-select :deep(.v-field-label) {
  color: rgb(var(--v-theme-on-surface));
  opacity: 1;
}
</style>