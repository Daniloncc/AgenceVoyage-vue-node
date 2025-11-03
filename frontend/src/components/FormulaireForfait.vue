<template>
    <div
      v-if="visible"
      @click.self="emit('close')"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <div
        class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <section
          class="sticky top-0 bg-gradient-to-r from-green-500 to-green-700 px-6 py-4 flex justify-between items-center"
        >
          <h1 class="text-2xl font-bold text-white">
            {{ forfait ? "Modifier le forfait" : "Nouveau forfait" }}
          </h1>
        </section>
  
        <form @submit.prevent="handleSubmit" class="p-6 space-y-4">
          <div>
            <label
              for="forfait-nom"
              class="block text-gray-700 font-semibold mb-2"
              >Nom du forfait *</label
            >
            <input
              id="forfait-nom"
              name="nom"
              v-model="localFormData.nom"
              type="text"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Ex: Séjour à Paris"
            />
          </div>
  
          <div>
            <label
              for="forfait-description"
              class="block text-gray-700 font-semibold mb-2"
              >Description *</label
            >
            <textarea
              id="forfait-description"
              name="description"
              v-model="localFormData.description"
              required
              rows="3"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Décrivez le forfait..."
            ></textarea>
          </div>
  
          <div>
            <label
              for="forfait-prix"
              class="block text-gray-700 font-semibold mb-2"
              >Prix ($) *</label
            >
            <input
              id="forfait-prix"
              name="prix"
              v-model.number="localFormData.prix"
              type="number"
              step="0.01"
              min="0"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Ex: 1299.99"
            />
          </div>
  
          <div>
            <label
              for="forfait-image"
              class="block text-gray-700 font-semibold mb-2"
              >URL de l'image *</label
            >
            <input
              id="forfait-image"
              name="image"
              v-model="localFormData.image"
              type="url"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="https://example.com/image.jpg"
            />
          </div>
  
          <div>
            <label
              for="forfait-categorie"
              class="block text-gray-700 font-semibold mb-2"
              >Catégorie *</label
            >
            <select
              id="forfait-categorie"
              name="categorie"
              v-model="localFormData.categorie"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">Sélectionnez une catégorie</option>
              <option value="Culture">Culture</option>
              <option value="Plage">Plage</option>
              <option value="Aventure">Aventure</option>
            </select>
          </div>
  
          <div class="flex space-x-3 pt-4">
            <button
              type="button"
              @click="emit('close')"
              class="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              :disabled="saving"
              class="flex-1 bg-green-700 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {{ saving ? "Enregistrement..." : forfait ? "Modifier" : "Créer" }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </template>
  
  <script>
  import { ref, watch } from "vue";
  
  export default {
    name: "FormulaireForfait",
    props: {
      visible: {
        type: Boolean,
        default: false,
      },
      forfait: {
        type: Object,
        default: null,
      },
      saving: {
        type: Boolean,
        default: false,
      },
    },
    emits: ["close", "submit"],
    setup(props, { emit }) {
      const localFormData = ref({
        nom: "",
        description: "",
        prix: 0,
        image: "",
        categorie: "",
      });
  
      // Réinitialiser le formulaire quand le forfait change
      watch(
        () => props.forfait,
        (newForfait) => {
          if (newForfait) {
            localFormData.value = {
              nom: newForfait.nom,
              description: newForfait.description,
              prix: newForfait.prix,
              image: newForfait.image,
              categorie: newForfait.categorie,
            };
          } else {
            localFormData.value = {
              nom: "",
              description: "",
              prix: 0,
              image: "",
              categorie: "",
            };
          }
        },
        { immediate: true }
      );
  
      const handleSubmit = () => {
        emit("submit", { ...localFormData.value });
      };
  
      return {
        localFormData,
        handleSubmit,
        emit,
      };
    },
  };
  </script>
  