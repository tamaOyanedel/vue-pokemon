<script setup>
</script>

<template>
  <nav class="navbar navbar-expand-lg pokedex-navbar fixed-top shadow">
    <div class="container">
      <router-link class="navbar-brand" to="/"><h1 class="pokemon-title mb-0 mt-3">Pokédex App</h1></router-link>

      <ul class="navbar-nav ms-auto">
        <li class="nav-item">
          <router-link class="nav-link" to="/">Home</router-link>
        </li>
        <li class="nav-item">
          <router-link class="nav-link" to="/buscador">Buscador</router-link>
        </li>
        <li class="nav-item">
          <router-link class="nav-link" to="/about">Acerca de</router-link>
        </li>
      </ul>
    </div>
  </nav>
</template>