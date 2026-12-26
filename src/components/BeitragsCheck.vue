<!-- Quellen-Check „umgekehrt“ (K-11): den eigenen Beitrag prüfen. Neu in lernapps/deutsch-recherche-referat-lesen (E24,
lernapps/apps#1499). Speichert nichts. -->
<script setup lang="ts">
import { computed, ref, useId, watch } from "vue";
import {
  FRAGEN,
  URTEILE,
  WERTE,
  beitrag,
  etiketten,
  generate,
  schluessel,
  type Answer,
  type Frage,
} from "./BeitragsCheck.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  daten: {
    /** @verbatim */
    id: string;
    figuren: string[];
    freunde: string[];
    anlaesse: {
      /** @verbatim */
      id: string;
      /** @verbatim */
      wozu: string;
      text: string;
    }[];
    privat: {
      /** @verbatim */
      id: string;
      text: string;
    }[];
    bilder: {
      /** @verbatim */
      id: string;
      /** @verbatim */
      wen: string;
      text: string;
    }[];
    umstand: { freunde: string[]; alle: string[]; bleibt: string[]; kurz: string[] };
  }[];
  texte: {
    /** @verbatim */
    id: string;
    sichtbar: string;
    freunde: string;
    alle: string;
    dauer: string;
    bleibt: string;
    kurz: string;
    bild: string;
    text: string;
    von: string;
    fWer: string;
    fDauer: string;
    fWozu: string;
    fWen: string;
    urteil: string;
    werFreunde: string;
    werAlle: string;
    dBleibt: string;
    dKurz: string;
    dWeg: string;
    wInformieren: string;
    wUnterhalten: string;
    wVerkaufen: string;
    wUeberzeugen: string;
    nIch: string;
    nGefragt: string;
    nUngefragt: string;
    so: string;
    aendern: string;
    nicht: string;
    rWer: string;
    rDauer: string;
    rWozu: string;
    rWen: string;
    rZuLocker: string;
    rZuStreng: string;
    unbeantwortet: string;
    frage: string;
  }[];
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const id = useId();
const t = computed(() => props.texte[0]! as unknown as Record<string, string>);
const task = computed(() => generate(props.seed, props));
const wahl = ref<Answer>({});
watch(
  () => props.seed,
  () => {
    wahl.value = {};
    emit("answer", undefined);
  },
);
function melde(): void {
  const voll = FRAGEN.every((f) => wahl.value[f]) && wahl.value.urteil;
  emit("answer", voll ? { ...wahl.value } : undefined);
}
const m = (k: string) => fuellen(t.value[k]!, { figur: task.value.figur });
const titel: Record<Frage, string> = { wer: "fWer", dauer: "fDauer", wozu: "fWozu", wen: "fWen" };
</script>

<template>
  <div class="bc">
    <p>
      <strong>{{ m("frage") }}</strong>
    </p>
    <div class="bc-beitrag">
      <p class="bc-von">{{ m("von") }}</p>
      <p>{{ task.umstand }}</p>
      <dl>
        <template v-for="[a, b] in beitrag(task, t)" :key="a">
          <dt>{{ a }}</dt>
          <dd>{{ b }}</dd>
        </template>
      </dl>
      <dl v-if="checked" aria-live="polite">
        <template v-for="[a, b] in etiketten(task, t, wahl)" :key="a">
          <dt>{{ a }}</dt>
          <dd>{{ b }}</dd>
        </template>
      </dl>
    </div>
    <fieldset v-for="f in FRAGEN" :key="f">
      <legend>{{ m(titel[f]) }}</legend>
      <label v-for="w in WERTE[f]" :key="w">
        <input v-model="wahl[f]" type="radio" :name="`${id}-${f}`" :value="w" @change="melde" />
        <span>{{ m(schluessel(f, w)) }}</span>
      </label>
    </fieldset>
    <fieldset>
      <legend>{{ m("urteil") }}</legend>
      <label v-for="u in URTEILE" :key="u">
        <input v-model="wahl.urteil" type="radio" :name="`${id}-urteil`" :value="u" @change="melde" />
        <span>{{ m(u) }}</span>
      </label>
    </fieldset>
  </div>
</template>

<style scoped>
.bc-beitrag {
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
  padding: 0.25rem 0.75rem;
}
.bc-von {
  font-weight: 700;
}
.bc dt {
  color: var(--page-muted);
}
.bc dd {
  margin: 0 0 0.5rem;
}
.bc fieldset {
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
  min-width: 0;
  margin: 0.75rem 0;
}
.bc label {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  min-height: 2.75rem;
  cursor: pointer;
}
</style>
