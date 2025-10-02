<script setup>
import { ref, onMounted, watch } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const pokemon = ref(null);
const isHovered = ref(false);
const loading = ref(true);

async function fetchPokemon() {
  loading.value = true;
  pokemon.value = null;

  try {
    const { id, name} = route.params;

    const searchKey = id || name;
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${searchKey}`);
    if (!res.ok) throw new Error('Error HTTP ${res.status}');

    const data = await res.json();
    pokemon.value = {
      id: data.id,
      nombre: data.name,
      sprite: data.sprites.other["official-artwork"].front_default,
      shiny: data.sprites.front_shiny,
      tipos: data.types.map((t) => t.type.name),
      peso: data.weight,
      altura: data.height,
      hp: data.stats.find((s) => s.stat.name === "hp")?.base_stat,
      attack: data.stats.find((s) => s.stat.name === "attack")?.base_stat,
      defense: data.stats.find((s) => s.stat.name === "defense")?.base_stat,
      "special-attack": data.stats.find((s) => s.stat.name === "special-attack")?.base_stat,
      "special-defense": data.stats.find((s) => s.stat.name === "special-defense")?.base_stat,
      speed: data.stats.find((s) => s.stat.name === "speed")?.base_stat,
    };
  } catch (err) {
    console.error("Error cargando Pokémon:", err);
    pokemon.value = null;
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  fetchPokemon();
});
</script>

<!-- src/views/PokemonDetail.vue -->
<template>
  <div class="container py-5" v-if="pokemon && !loading">
    <h1 class="text-center text-uppercase fw-bold mb-4">
      {{ pokemon.nombre }}
    </h1>

    <div class="card shadow-lg rounded-4 p-4">
      <div class="row g-4 align-items-center">
        <!-- Imagen -->
        <div class="col-md-6 text-center">
          <img
            :src="pokemon.sprite"
            :alt="pokemon.nombre"
            class="img-fluid"
            style="max-height: 280px;"
          />
        </div>

        <!-- Datos principales -->
        <div class="col-md-6">
          <div class="row d-flex justify-content-between align-items-center">
            <div class="col-6">
              <img :src="pokemon.shiny" :alt="pokemon.nombre">
            </div>
            <div class="col-3">
              <span
                v-for="t in pokemon.tipos"
                :key="t"
                class="badge rounded-pill bg-primary text-light me-1"
              >
                {{ t }}
              </span>
            </div>
            <div class="col-3">
              <h4 class="mb-0">
                <span class="badge bg-dark text-warning">HP {{ pokemon.hp }}</span>
              </h4>
            </div>
          </div>

          <div class="my-3">
            <p><strong>Velocidad</strong> {{ pokemon.speed }}</p>
            <hr>
            <p><strong>Altura:</strong> {{ pokemon.altura }} dm</p>
            <p><strong>Peso:</strong> {{ pokemon.peso }} hg</p>
          </div>

          <div class="row text-center bg-danger rounded py-3 text-light">
            <div class="col-4"><strong>Ataque</strong><br />{{ pokemon.attack }}</div>
            <div class="col-4"><strong>Especial</strong><br />{{ pokemon['special-attack'] }}</div>
            <div class="col-4"><strong>Defensa</strong><br />{{ pokemon.defense }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Botón volver -->
    <div class="text-center mt-4">
      <router-link to="/buscador" class="btn btn-danger">
        Volver al buscador
      </router-link>
    </div>
  </div>

  <!-- Loading -->
  <div v-else-if="loading" class="text-center py-5">
    <div class="spinner-border text-primary" role="status"></div>
    <p class="mt-3">Cargando Pokémon...</p>
  </div>

  <!-- Error -->
  <div v-else class="alert alert-danger text-center py-5">
    No se pudo cargar el Pokémon solicitado.
  </div>
</template>