<template>
  <section>
    <header
      class="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-8 mb-8 flex flex-col md:flex-row justify-between items-center gap-4"
    >
      <h1 class="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
        Gestion des Forfaits
      </h1>
      <router-link
        to="/forfaits/nouveau"
        class="bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity shadow-lg flex items-center space-x-2"
      >
        <svg
          class="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 4v16m8-8H4"
          ></path>
        </svg>
        <span>Ajouter un forfait</span>
      </router-link>
    </header>

    <section
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
    >
      <article
        v-for="forfait in forfaits"
        :key="forfait.id"
        class="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
      >
        <div class="relative h-52 overflow-hidden">
          <img
            :src="forfait.image"
            :alt="forfait.nom"
            class="w-full h-full object-cover"
          />
          <div
            class="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-blue-600 shadow-lg"
          >
            {{ forfait.categorie }}
          </div>
        </div>

        <div class="p-5">
          <h3 class="text-xl font-bold text-gray-800 mb-2 line-clamp-1">
            {{ forfait.nom }}
          </h3>
          <p class="text-gray-600 text-sm mb-4 line-clamp-2">
            {{ forfait.description }}
          </p>

          <div class="flex items-center justify-between mb-4">
            <span class="text-2xl font-bold text-blue-600">
              {{ forfait.prix.toFixed(2) }} $
            </span>
          </div>

          <div class="flex space-x-2">
            <router-link
              :to="`/forfaits/modifier/${forfait.id}`"
              class="flex-1 bg-blue-100 text-blue-600 py-2.5 rounded-lg font-semibold hover:opacity-80 transition-opacity text-sm flex items-center justify-center space-x-1"
            >
              <svg
                class="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                ></path>
              </svg>
              <span>Modifier</span>
            </router-link>
            <button
              @click="deleteForfait(forfait)"
              class="flex-1 bg-red-100 text-red-600 py-2.5 rounded-lg font-semibold hover:bg-red-200 transition-colors text-sm flex items-center justify-center space-x-1"
            >
              <svg
                class="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                ></path>
              </svg>
              <span>Supprimer</span>
            </button>
          </div>
        </div>
      </article>
    </section>
  </section>
</template>

<script>
import { forfaitService } from "../services/api.js";

export default {
  name: "ForfaitsView",
  data() {
    return {
      forfaits: [],
    };
  },
  async mounted() {
    await this.loadForfaits();
  },
  methods: {
    async loadForfaits() {
      try {
        this.forfaits = await forfaitService.getAllForfaits();
      } catch (error) {
        console.error("Erreur lors du chargement des forfaits", error);
      }
    },

    async deleteForfait(forfait) {
      try {
        await forfaitService.deleteForfait(forfait.id);
        await this.loadForfaits();
      } catch (error) {
        console.error("Erreur lors de la suppression", error);
      }
    },
  },
};
</script>
