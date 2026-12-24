<!-- Stichwörter zu einer Mindmap ordnen. Neu in lernapps/deutsch-recherche-referat-lesen (E24, lernapps/apps#1499).
Speichert nichts. -->
<script setup lang="ts">
import { computed, ref, useId, watch } from "vue";
import { MITTE, baum, generate, type Answer } from "./Mindmap.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  tiere: {
    /** @verbatim */
    id: string;
    tier: string;
    knoten: {
      /** @verbatim */
      id: string;
      wort: string;
      /** @verbatim */
      eltern: string;
      frage?: string;
      satz?: string;
    }[];
  }[];
  texte: {
    /** @verbatim */
    id: string;
    auftrag: string;
    haengt: string;
    waehle: string;
    mindmap: string;
    offen: string;
    zuHoch: string;
    zuTief: string;
    falsch: string;
    imText: string;
    anzahl: string;
    unbeantwortet: string;
    loesung: string;
  }[];
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const id = useId();
const t = computed(() => props.texte[0]!);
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
  const voll = task.value.karten.every((k) => wahl.value[k.id]);
  emit("answer", voll ? { ...wahl.value } : undefined);
}
// Als Oberbegriff zur Wahl steht, was in der fertigen Mindmap Unterpunkte hat, in der Reihenfolge der Karten.
const oberbegriffe = computed(() => task.value.karten.filter((k) => task.value.karten.some((x) => x.eltern === k.id)));
const zeilen = computed(() =>
  baum(task.value, wahl.value).map((z) => ({ tiefe: z.indexOf("-") / 2, wort: z.trim().slice(2) })),
);
const offen = computed(() => {
  const da = new Set(zeilen.value.map((z) => z.wort));
  return task.value.karten.filter((k) => !da.has(k.wort));
});
</script>

<template>
  <div class="mm">
    <p>{{ task.text }}</p>
    <p>
      <strong>{{ t.auftrag }}</strong>
    </p>
    <ul class="mm-karten">
      <li v-for="k in task.karten" :key="k.id">
        <label :for="`${id}-${k.id}`">{{ fuellen(t.haengt, { wort: k.wort }) }}</label>
        <select :id="`${id}-${k.id}`" v-model="wahl[k.id]" @change="melde">
          <option :value="undefined" disabled>{{ t.waehle }}</option>
          <option :value="MITTE">{{ task.tier }}</option>
          <option v-for="o in oberbegriffe.filter((x) => x.id !== k.id)" :key="o.id" :value="o.id">{{ o.wort }}</option>
        </select>
      </li>
    </ul>
    <figure class="mm-bild" aria-live="polite">
      <figcaption>{{ t.mindmap }}</figcaption>
      <p class="mm-mitte">{{ task.tier }}</p>
      <ul>
        <li v-for="(z, i) in zeilen" :key="i" :style="{ marginLeft: `${z.tiefe * 1.25}rem` }" :class="`mm-e${z.tiefe}`">
          {{ z.wort }}
        </li>
      </ul>
      <p v-if="offen.length" class="mm-offen">{{ t.offen }} {{ offen.map((k) => k.wort).join(", ") }}</p>
    </figure>
  </div>
</template>

<style scoped>
.mm-karten {
  list-style: none;
  padding: 0;
}
.mm-karten li {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin: 0.5rem 0;
}
.mm-karten label {
  flex: 1 1 10rem;
}
.mm-karten select {
  flex: 1 1 10rem;
  min-width: 0;
  min-height: 2.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-background);
  color: var(--page-text);
  font: inherit;
}
.mm-bild {
  margin: 0;
  padding: 0.5rem 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
}
.mm-bild figcaption {
  font-weight: 700;
}
.mm-mitte {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border: 3px solid var(--page-accent);
  border-radius: 1rem;
  font-weight: 700;
}
.mm-bild ul {
  list-style: none;
  padding: 0;
}
.mm-bild li {
  margin-top: 0.25rem;
  padding: 0.25rem 0.5rem;
  border-left: 3px solid var(--page-accent);
}
.mm-e0 {
  font-weight: 700;
}
.mm-offen {
  color: var(--page-muted);
}
</style>
