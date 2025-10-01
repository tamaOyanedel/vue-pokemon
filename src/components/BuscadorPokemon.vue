<script setup>
import { ref, computed, onMounted } from "vue";
import PokemonList from "./PokemonList.vue";

const pokemones = ref([]);
const loading = ref(true);
const loadError = ref("");

const query = ref("");
const touched = ref(false);
const errorMsg = ref("");

function onSubmit() {
  touched.value = true;
  validate();
}
function onInput() {
  if (touched.value) validate();
}
function limpiar() {
  query.value = "";
  touched.value = false;
  errorMsg.value = "";
}

function validate() {
  errorMsg.value = query.value.trim() === "" ? "Ingrese un nombre válido" : "";
}

const showError = computed(() => touched.value && !!errorMsg.value);

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (q === "") return pokemones.value;
  return pokemones.value.filter((p) => p.nombre.toLowerCase().includes(q));
});

async function cargarPokemones(limit = 50, offset = 0) {
  loading.value = true;
  loadError.value = "";
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    // Para cada Pokémon, pedimos detalles extra
    pokemones.value = await Promise.all(
      data.results.map(async (item) => {
        const detailRes = await fetch(item.url);
        const details = await detailRes.json();
        return {
            id: details.id,
            nombre: details.name,
            sprite: details.sprites.other["official-artwork"].front_default,
            shiny: details.sprites.front_shiny,
            tipos: details.types.map((t) => t.type.name),
            peso: details.weight,
            altura: details.height,
            hp: details.stats.find((s) => s.stat.name === "hp")?.base_stat,
            attack: details.stats.find((s) => s.stat.name === "attack")?.base_stat,
            defense: details.stats.find((s) => s.stat.name === "defense")?.base_stat,
            "special-attack": details.stats.find((s) => s.stat.name === "special-attack")?.base_stat,
            "special-defense": details.stats.find((s) => s.stat.name === "special-defense")?.base_stat,
            speed: details.stats.find((s) => s.stat.name === "speed")?.base_stat
        };
      })
    );
  } catch (err) {
    loadError.value = "No se pudo cargar la lista desde PokeAPI.";
    console.error(err);
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  cargarPokemones();
});
</script>

<template>
  <nav class="navbar navbar-expand-lg pokedex-navbar fixed-top shadow">
    <div class="container-fluid">
        <h1 class="pokemon-title mb-0 mt-3">Buscador de Pokémon</h1>
    </div>
  </nav>

  <section class="container py-4">

    <div v-if="loading" class="alert alert-info">Cargando Pokémon...</div>
    <div v-else-if="loadError" class="alert alert-danger d-flex justify-content-between align-items-center">
      <span>{{ loadError }}</span>
      <button class="btn btn-sm btn-outline-light" @click="cargarPokemones()">Reintentar</button>
    </div>

    <form v-if="!loading && !loadError" novalidate @submit.prevent="onSubmit" class="mb-3">
      <div class="row g-2 align-items-start">
        <div class="col text-center">
          <label class="form-label" for="query">Busca tu Pokémon</label>
          <input
            id="query"
            type="text"
            class="form-control"
            :class="{ 'is-invalid': showError }"
            placeholder="Ej: pikachu"
            v-model.trim="query"
            @input="onInput"
          />
          <div class="invalid-feedback">
            {{ errorMsg }}
          </div>
        </div>
        <button type="button" class="btn btn-outline-secondary" @click="limpiar">
            Limpiar
        </button>
      </div>
    </form>

    <div v-if="!loading && !loadError && filtered.length === 0" class="alert alert-warning">
      El Pokémon que desea buscar no existe en la lista cargada.
    </div>

    <PokemonList v-else :pokemones="filtered" />
  </section>
</template>

<style scoped>
.pokedex-navbar {
  background-color: #cc0000; /* rojo Pokédex */
  border-bottom: 4px solid #222;
}
</style>