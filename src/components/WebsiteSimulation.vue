<!-- Eine erfundene Website mit Menü, Unterseiten, Links, Suchfeld und Impressum. Neu in
lernapps/deutsch-recherche-referat-lesen (E24, lernapps/apps#1499). Speichert nichts. -->
<script setup lang="ts">
import { computed, ref, useId, watch } from "vue";
import { angabeText, generate, seitenTitel, startseite, suchen, type Answer } from "./WebsiteSimulation.ts";

const props = defineProps<{
  websites: {
    /** @verbatim */
    id: string;
    name: string;
    /** @verbatim */
    adresse: string;
    werte: {
      /** @verbatim */
      id: string;
      auswahl: string[];
    }[];
    seiten: {
      /** @verbatim */
      id: string;
      titel: string;
      /** @verbatim */
      wo: string;
      text: string;
      angaben?: {
        /** @verbatim */
        id: string;
        text: string;
      }[];
      links?: {
        /** @verbatim */
        zu: string;
        text: string;
      }[];
    }[];
    auftraege: {
      /** @verbatim */
      id: string;
      /** @verbatim */
      art: string;
      fragen: {
        text: string;
        /** @verbatim */
        angabe: string;
        hinweis: string;
        weg: string;
      }[];
    }[];
  }[];
  /** @verbatim */
  art?: string;
  texte: {
    auftrag: string;
    antwort: string;
    offen: string;
    nutze: string;
    menue: string;
    suche: string;
    suchfeld: string;
    nichtsGefunden: string;
    gefunden: string;
    startseite: string;
    weg: string;
    links: string;
    falscheSeite: string;
    falscheAngabe: string;
    unbeantwortet: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const id = useId();
const task = computed(() => generate(props.seed, props));
const site = computed(() => props.websites.find((w) => w.id === task.value.website)!);

const offen = ref<string>(startseite(task.value.seiten).id);
const weg = ref<string[]>([offen.value]);
const wort = ref("");
const funde = ref<string[]>([]);
const aktiv = ref(0);

watch(
  () => props.seed,
  () => {
    offen.value = startseite(task.value.seiten).id;
    weg.value = [offen.value];
    wort.value = "";
    funde.value = [];
    aktiv.value = 0;
    emit("answer", undefined);
  },
);

const seite = computed(() => task.value.seiten.find((s) => s.id === offen.value) ?? startseite(task.value.seiten));
const menue = computed(() => task.value.seiten.filter((s) => s.wo === "menue"));
const fuss = computed(() => task.value.seiten.filter((s) => s.wo === "fuss"));
const treffer = computed(() => suchen(task.value.seiten, wort.value));

function melde(): void {
  const voll = task.value.fragen.every((_, i) => funde.value[i]);
  emit("answer", voll ? { funde: [...funde.value], weg: [...weg.value] } : undefined);
}
function gehe(seitenId: string): void {
  if (seitenId === offen.value) return;
  offen.value = seitenId;
  weg.value = [...weg.value, seitenId].slice(-8);
  melde();
}
function nimm(ref_: string): void {
  const neu = [...funde.value];
  neu[aktiv.value] = ref_;
  funde.value = neu;
  // Weiter zur nächsten offenen Frage.
  const naechste = task.value.fragen.findIndex((_, i) => !neu[i]);
  if (naechste >= 0) aktiv.value = naechste;
  melde();
}
</script>

<template>
  <div class="ws">
    <ol class="ws-auftrag" :aria-label="texte.auftrag">
      <li v-for="(f, i) in task.fragen" :key="i">
        <strong>{{ f.text }}</strong>
        <span class="ws-antwort">
          {{ texte.antwort }} {{ funde[i] ? angabeText(task.seiten, funde[i]!) : texte.offen }}
        </span>
        <label v-if="task.fragen.length > 1" class="ws-wahl" :class="{ 'ws-an': aktiv === i }">
          <input type="radio" :name="`${id}-frage`" :checked="aktiv === i" @change="aktiv = i" />
          {{ texte.nutze }} {{ i + 1 }}
        </label>
      </li>
    </ol>

    <section class="ws-fenster" :aria-label="site.name">
      <div class="ws-kopf">
        <p class="ws-adresse">{{ site.adresse }}</p>
        <button type="button" class="ws-name" @click="gehe(startseite(task.seiten).id)">{{ site.name }}</button>
        <label class="ws-suche">
          <span>{{ texte.suche }}</span>
          <input v-model="wort" type="search" @keydown.enter.prevent :placeholder="texte.suchfeld" autocomplete="off" />
        </label>
        <p v-if="wort.trim().length >= 3 && treffer.length" class="ws-gefunden">{{ texte.gefunden }}</p>
        <ul v-if="wort.trim().length >= 3" class="ws-treffer">
          <li v-for="s in treffer" :key="s.id">
            <button type="button" class="ws-link" @click="gehe(s.id)">{{ s.titel }}</button>
          </li>
          <li v-if="treffer.length === 0">{{ texte.nichtsGefunden }}</li>
        </ul>
        <nav :aria-label="texte.menue" class="ws-menue">
          <button
            v-for="s in menue"
            :key="s.id"
            type="button"
            class="ws-punkt"
            :class="{ 'ws-hier': offen === s.id }"
            :aria-current="offen === s.id ? 'page' : undefined"
            @click="gehe(s.id)"
          >
            {{ s.titel }}
          </button>
        </nav>
      </div>

      <div class="ws-inhalt" aria-live="polite">
        <p class="ws-titel">{{ seite.titel }}</p>
        <p>{{ seite.text }}</p>
        <ul v-if="seite.angaben?.length" class="ws-angaben">
          <li v-for="a in seite.angaben" :key="a.id">
            <button
              type="button"
              class="ws-angabe"
              :class="{ 'ws-an': funde.includes(`${seite.id}.${a.id}`) }"
              :aria-pressed="funde.includes(`${seite.id}.${a.id}`)"
              @click="nimm(`${seite.id}.${a.id}`)"
            >
              <span v-if="funde.includes(`${seite.id}.${a.id}`)" aria-hidden="true">➜ </span>{{ a.text }}
            </button>
          </li>
        </ul>
        <p v-if="seite.links?.length" class="ws-links">
          {{ texte.links }}
          <button v-for="l in seite.links" :key="l.zu" type="button" class="ws-link" @click="gehe(l.zu)">
            {{ l.text }}
          </button>
        </p>
      </div>

      <div class="ws-fuss">
        <button v-for="s in fuss" :key="s.id" type="button" class="ws-link" @click="gehe(s.id)">{{ s.titel }}</button>
      </div>
    </section>

    <p class="ws-weg">{{ texte.weg }} {{ weg.map((s) => seitenTitel(task.seiten, s)).join(" › ") }}</p>
  </div>
</template>

<style scoped>
.ws-auftrag {
  padding-left: 1.25rem;
}
.ws-antwort {
  display: block;
  color: var(--page-muted);
}
.ws-wahl {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  padding: 0 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  cursor: pointer;
}
.ws-fenster {
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
  overflow: hidden;
}
.ws-kopf {
  background: var(--page-surface);
  padding: 0.5rem 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.ws-adresse {
  margin: 0;
  font-family: monospace;
  font-size: 0.8rem;
  color: var(--page-muted);
  overflow-wrap: anywhere;
}
.ws-name {
  align-self: flex-start;
  min-height: 2.75rem;
  border: 0;
  padding: 0;
  background: none;
  color: var(--page-text);
  font: inherit;
  font-size: 1.15rem;
  font-weight: 700;
  text-align: left;
  cursor: pointer;
}
.ws-suche {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}
.ws-suche input {
  flex: 1 1 10rem;
  min-width: 0;
  min-height: 2.75rem;
  padding: 0 0.5rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-background);
  color: var(--page-text);
  font: inherit;
}
.ws-gefunden {
  margin: 0;
}
.ws-treffer {
  margin: 0;
  padding-left: 1.25rem;
}
.ws-menue {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.ws-punkt,
.ws-angabe {
  min-height: 2.75rem;
  padding: 0.25rem 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-background);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}
.ws-hier {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
.ws-inhalt {
  padding: 0.5rem 0.75rem;
}
.ws-titel {
  font-size: 1.1rem;
  font-weight: 700;
}
.ws-angaben {
  list-style: none;
  padding: 0;
}
.ws-angaben li {
  margin: 0.5rem 0;
}
.ws-angabe {
  width: 100%;
  text-align: left;
  border-style: dashed;
}
.ws-an {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
.ws-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}
.ws-link {
  min-height: 2.75rem;
  border: 0;
  padding: 0 0.25rem;
  background: none;
  color: var(--page-accent);
  font: inherit;
  text-decoration: underline;
  cursor: pointer;
}
.ws-fuss {
  border-top: 2px solid var(--page-border);
  padding: 0 0.75rem;
}
.ws-weg {
  overflow-wrap: anywhere;
}
</style>
