import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/HomeView.vue";
import BuscadorPokemon from "../views/BuscadorPokemonView.vue";
import PokemonList from "../components/PokemonList.vue";
import About from "../views/AboutView.vue"

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/buscador",
    name: "Buscador",
    component: BuscadorPokemon,
  },
  {
    path: "/pokemones",
    name: "Pokemones",
    component: PokemonList,
    props: true,
  },
  // Ruta dinámica por ID
  {
    path: "/pokemon/:id",
    name: "PokemonDetail",
    component: () => import("../views/PokemonDetailView.vue"),
    props: true,
  },
  // Ruta dinámica por nombre
  {
    path: "/pokemon/name/:name",
    name: "PokemonByName",
    component: () => import("../views/PokemonDetailView.vue"),
    props: true,
  },
  {
    path: "/about",
    name: "About",
    component: About,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
