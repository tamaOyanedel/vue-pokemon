<script setup>
import PokemonCard from './UI/PokemonCard.vue';
defineProps({ pokemones: Array });
</script>

<template>
  <div class="row g-3">
    <div v-for="p in pokemones" :key="p.id" class="col-sm-12 col-md-6 col-lg-4">
      <PokemonCard :pokemon="p" />
    </div>
  </div>
</template>