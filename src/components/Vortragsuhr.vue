<!-- Eine Uhr zum lauten Üben mit vier Punkten zum Selbstprüfen. Neu in lernapps/deutsch-recherche-referat-lesen (E24,
lernapps/apps#1499). Speichert nichts und nimmt nichts auf. -->
<script setup lang="ts">
import { computed, onUnmounted, ref } from "vue";

const props = defineProps<{
  /** Zielzeiten in Minuten, durch Komma getrennt. @verbatim */
  ziele: string;
  texte: {
    ziel: string;
    minuten: string;
    start: string;
    pause: string;
    neu: string;
    erreicht: string;
    pruefen: string;
    punkte: string[];
  };
}>();

const ziele = computed(() => props.ziele.split(",").map((z) => Number(z.trim())));
const ziel = ref(ziele.value[0] ?? 3);
const sekunden = ref(0);
const laeuft = ref(false);
let start = 0;
let timer: ReturnType<typeof setInterval> | undefined;

function halte(): void {
  if (timer !== undefined) clearInterval(timer);
  timer = undefined;
  laeuft.value = false;
}
function los(): void {
  halte();
  start = Date.now() - sekunden.value * 1000;
  laeuft.value = true;
  timer = setInterval(() => (sekunden.value = Math.floor((Date.now() - start) / 1000)), 250);
}
function neu(): void {
  halte();
  sekunden.value = 0;
}
onUnmounted(halte);

const anzeige = computed(() => `${Math.floor(sekunden.value / 60)}:${String(sekunden.value % 60).padStart(2, "0")}`);
const erreicht = computed(() => sekunden.value >= ziel.value * 60);
</script>

<template>
  <div class="vu">
    <fieldset class="vu-ziele">
      <legend>{{ texte.ziel }}</legend>
      <label v-for="z in ziele" :key="z">
        <input v-model="ziel" type="radio" :value="z" name="vu-ziel" />
        {{ z }} {{ texte.minuten }}
      </label>
    </fieldset>
    <p class="vu-zeit" role="timer">{{ anzeige }}</p>
    <p class="vu-meldung" aria-live="polite">{{ erreicht ? texte.erreicht : "" }}</p>
    <p class="vu-knoepfe">
      <button v-if="!laeuft" type="button" @click="los">{{ texte.start }}</button>
      <button v-else type="button" @click="halte">{{ texte.pause }}</button>
      <button type="button" @click="neu">{{ texte.neu }}</button>
    </p>
    <fieldset class="vu-pruefen">
      <legend>{{ texte.pruefen }}</legend>
      <label v-for="p in texte.punkte" :key="p">
        <input type="checkbox" />
        {{ p }}
      </label>
    </fieldset>
  </div>
</template>

<style scoped>
.vu fieldset {
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
  min-width: 0;
}
.vu-ziele label {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  margin-right: 1rem;
}
.vu-pruefen label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
}
.vu-zeit {
  font-size: 3rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  margin: 0.5rem 0 0;
}
.vu-meldung {
  min-height: 1.5rem;
  font-weight: 700;
}
.vu-knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.vu-knoepfe button {
  min-height: 2.75rem;
  min-width: 6rem;
  border: 2px solid var(--page-accent);
  border-radius: 0.4rem;
  background: var(--page-background);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}
</style>
