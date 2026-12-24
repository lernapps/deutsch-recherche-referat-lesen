<!-- Eine erfundene Infografik mit Frage. Neu in lernapps/deutsch-recherche-referat-lesen (E24, lernapps/apps#1499).
Speichert nichts. -->
<script setup lang="ts">
import { computed, ref, useId, watch } from "vue";
import DiagrammAnsicht from "./DiagrammAnsicht.vue";
import { JAHRE, check, generate, teil, type Answer } from "./InfografikLeser.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  themen: {
    /** @verbatim */
    id: string;
    titel: string;
    dinge: string;
    derDinge: string;
    halbSatz: string;
    halbFrage: string;
    herausgeber: string;
  }[];
  /** @verbatim */
  art?: string;
  texte: {
    /** @verbatim */
    id: string;
    achse: string;
    jahr: string;
    zeichen: string;
    quelle: string;
    reihe: string;
    reiheOffen: string;
    frageWert: string;
    frageMeiste: string;
    frageWenigste: string;
    frageUnterschied: string;
    fragePikto: string;
    frageAussage: string;
    steigt: string;
    faellt: string;
    erstSteigt: string;
    erstFaellt: string;
    dazuMeiste: string;
    dazuPrognose: string;
    dazuGrund: string;
    dazuPrognose2: string;
    dazuGrund2: string;
    rWert: string;
    rMeiste: string;
    rUnterschied: string;
    rHalb: string;
    rPikto: string;
    rTrend: string;
    rPrognose: string;
    rGrund: string;
    rMax: string;
    hierher: string;
    unbeantwortet: string;
    eingabe: string;
  }[];
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const id = useId();
const t = computed(() => props.texte[0]!);
const task = computed(() => generate(props.seed, props));
const wahl = ref("");
watch(
  () => props.seed,
  () => {
    wahl.value = "";
    emit("answer", undefined);
  },
);
function melde(): void {
  emit("answer", wahl.value.trim() === "" ? undefined : wahl.value);
}
const hinweis = computed(() => (props.checked && !check(task.value, wahl.value) ? teil(task.value) : undefined));
const symbole = computed(() => (task.value.werte[JAHRE.indexOf(task.value.piktoJahr)] as number) / 2);
</script>

<template>
  <div class="il">
    <figure class="il-grafik" :aria-label="task.thema.titel">
      <div class="il-teil" :class="{ 'il-hier': hinweis === 'diagramm' }">
        <p v-if="hinweis === 'diagramm'" class="il-zeiger">➜ {{ t.hierher }}</p>
        <DiagrammAnsicht
          art="saeulen"
          :titel="task.thema.titel"
          :zaehlt="t.achse"
          :kategorie="t.jahr"
          :kategorien="JAHRE.map(String)"
          :werte="task.werte"
        />
      </div>
      <div class="il-teil" :class="{ 'il-hier': hinweis === 'text' }">
        <p v-if="hinweis === 'text'" class="il-zeiger">➜ {{ t.hierher }}</p>
        <p>{{ fuellen(task.thema.halbSatz, { jahr: task.textJahr }) }}</p>
      </div>
      <div class="il-teil" :class="{ 'il-hier': hinweis === 'pikto' }">
        <p v-if="hinweis === 'pikto'" class="il-zeiger">➜ {{ t.hierher }}</p>
        <p>
          {{ task.kind === "pikto" ? t.reiheOffen : fuellen(t.reihe, { jahr: task.piktoJahr }) }}
          <span class="il-zeichen" role="img" :aria-label="`${symbole} × ${t.zeichen}`">{{
            "■ ".repeat(symbole)
          }}</span>
        </p>
        <p class="il-legende">{{ t.zeichen }}</p>
      </div>
      <figcaption class="il-quelle">{{ fuellen(t.quelle, { herausgeber: task.thema.herausgeber }) }}</figcaption>
    </figure>

    <fieldset class="il-frage">
      <legend>{{ task.frage }}</legend>
      <template v-if="task.optionen.length">
        <label v-for="o in task.optionen" :key="o.key" class="il-option">
          <input v-model="wahl" type="radio" :name="`${id}-wahl`" :value="o.key" @change="melde" />
          <span>{{ o.text }}</span>
        </label>
      </template>
      <label v-else class="il-zahl">
        <span>{{ t.eingabe }}</span>
        <input v-model="wahl" type="text" inputmode="numeric" autocomplete="off" @input="melde" />
      </label>
    </fieldset>
  </div>
</template>

<style scoped>
.il-grafik {
  margin: 0;
  padding: 0.5rem 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
}
.il-teil {
  padding: 0 0.25rem;
  border: 3px solid transparent;
  border-radius: 0.4rem;
}
.il-hier {
  border-color: var(--page-accent);
}
.il-zeiger {
  margin: 0.25rem 0;
  font-weight: 700;
}
.il-zeichen {
  display: block;
  font-size: 1.5rem;
  overflow-wrap: anywhere;
  color: var(--page-accent);
}
.il-legende,
.il-quelle {
  font-size: 0.85rem;
  color: var(--page-muted);
}
.il-frage {
  margin: 0.75rem 0 0;
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
  min-width: 0;
}
.il-option {
  display: flex;
  gap: 0.5rem;
  align-items: flex-start;
  min-height: 2.75rem;
  cursor: pointer;
}
.il-zahl {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
}
.il-zahl input {
  width: 6rem;
  min-height: 2.75rem;
  padding: 0 0.5rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-background);
  color: var(--page-text);
  font: inherit;
}
</style>
