<script setup>
import { ref, computed, onMounted } from "vue";
import PokemonList from "../components/PokemonList.vue";
import PokemonService from "@/services/PokemonService";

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

async function cargarPokemones(limit = 150, offset = 0) {
  loading.value = true;
  loadError.value = "";
  try {
    pokemones.value = await PokemonService.getPokemonList();
  } catch (err) {
    console.error(err);
    loadError.value = "No se pudo cargar la lista desde PokeAPI.";
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  cargarPokemones();
});
</script>

<template>
  <section class="container py-5">

    <div v-if="loading" class="alert alert-info">Cargando Pokémon...</div>
    <div v-else-if="loadError" class="alert alert-danger d-flex justify-content-between align-items-center">
      <span>{{ loadError }}</span>
      <button class="btn btn-sm btn-outline-danger" @click="cargarPokemones()">Reintentar</button>
    </div>

    <form v-if="!loading && !loadError" novalidate @submit.prevent="onSubmit" class="mb-3">
        <div class="text-center">
          <label class="form-label" for="query"><h1 class="text-center text-uppercase fw-bold mb-4">Busca tu Pokémon</h1></label>
          <div class="d-flex justify-content-between">
            <input
              id="query"
              type="text"
              class="form-control me-2"
              :class="{ 'is-invalid': showError }"
              placeholder="Ej: pikachu"
              v-model.trim="query"
              @input="onInput"
            />
            <div class="invalid-feedback">
              {{ errorMsg }}
            </div>
            <button type="button" class="btn btn-sm btn-outline-danger" @click="limpiar">
              Limpiar
            </button>
          </div>
        </div>
    </form>

    <div v-if="!loading && !loadError && filtered.length === 0" class="alert alert-warning">
      El Pokémon que desea buscar no existe en la lista cargada.
    </div>

    <PokemonList v-else :pokemones="filtered" />
  </section>
</template>