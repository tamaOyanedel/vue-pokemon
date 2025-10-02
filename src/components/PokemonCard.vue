<script setup>
import { ref } from "vue";
defineProps({ pokemon: Object });

// Estado para manejar hover de la imagen
const isHovered = ref(false);

/** Colores por tipo */
const typeColors = {
  grass: "linear-gradient(135deg, #9bcc50, #78c850)",
  fire: "linear-gradient(135deg, #f08030, #f8d030)",
  water: "linear-gradient(135deg, #6890f0, #98d8d8)",
  electric: "linear-gradient(135deg, #f8d030, #f8e878)",
  psychic: "linear-gradient(135deg, #f85888, #f8a0c0)",
  ice: "linear-gradient(135deg, #98d8d8, #b0e0e6)",
  dragon: "linear-gradient(135deg, #7038f8, #a890f0)",
  dark: "linear-gradient(135deg, #705848, #a29288)",
  fairy: "linear-gradient(135deg, #f0b6bc, #f5cadc)",
  normal: "linear-gradient(135deg, #a8a878, #d3d3a0)",
  default: "linear-gradient(135deg, #f5f5f5, #e0e0e0)"
};

/** Función para elegir color según primer tipo */
function bgForPokemon(pokemon) {
  const firstType = pokemon.tipos?.[0] || "default";
  return typeColors[firstType] || typeColors.default;
}
</script>

<template>
  <!-- Router link a ruta dinámica -->
  <router-link
    class="text-decoration-none" 
    :to="{ name: 'PokemonByName', params: { name: pokemon.nombre.toLowerCase() } }"
  >
    <div
      class="pokemon-card shadow-lg rounded-4 p-3 h-100 d-flex flex-column"
      :style="{ background: bgForPokemon(pokemon) }"
      @mouseenter="isHovered = true"
      @mouseleave="isHovered = false"
    >
      <!-- Encabezado -->
      <div class="d-flex justify-content-between align-items-center mb-2">
        <h4 class="card-title text-uppercase fw-bold text-light">
          {{ pokemon.nombre }}
        </h4>
        <span class="badge bg-dark text-warning">HP {{ pokemon.hp }}</span>
      </div>

      <!-- Imagen central -->
      <div class="text-center my-3 flex-grow-1">
        <img
          :src="isHovered ? pokemon.shiny : pokemon.sprite"
          :alt="pokemon.nombre"
          class="img-fluid"
          style="max-height: 180px; transition: transform 0.3s;"
          :class="{ 'scale-hover': isHovered }"
        />
      </div>

      <!-- Tipos -->
      <div class="mb-2 text-center">
        <span
          v-for="t in pokemon.tipos"
          :key="t"
          class="badge rounded-pill bg-light text-dark border me-1"
        >
          {{ t }}
        </span>
      </div>

      <!-- Características -->
      <div class="card-footer my-2 small">
        <div class="row text-center text-light">
          <div class="col-4"><strong>Ataque</strong> {{ pokemon.attack }}</div>
          <div class="col-4"><strong>Especial:</strong> {{ pokemon["special-attack"] }}</div>
          <div class="col-4"><strong>Defensa</strong> {{ pokemon.defense }}</div>
        </div>
      </div>

      <!-- Detalles -->
      <div class="bg-white rounded p-2 small flex-grow-0 text-center">
        <p class="mb-1"><strong>Altura:</strong> {{ pokemon.altura }} dm</p>
        <p class="mb-1"><strong>Peso:</strong> {{ pokemon.peso }} hg</p>
      </div>

    </div>
  </router-link>
</template>

<style scoped>
.pokemon-card {
  border: 3px solid gold;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.35);
  transition: transform 0.2s, box-shadow 0.2s;
}
.pokemon-card:hover {
  transform: scale(1.05);
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.5);
}
.scale-hover {
  transform: scale(1.1);
}
</style>