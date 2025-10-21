<script setup>
import Navbar from './components/UI/Navbar.vue';
import router from './router';
</script>

<template>
  <Navbar />
  <main class="pt-5 mt-4">
    <router-view />
  </main>
</template>
