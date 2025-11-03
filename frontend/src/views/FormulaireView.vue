<template>
  <section
    class="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden"
  >
    <header class="bg-green-700 px-6 py-4">
      <h1 class="text-2xl font-bold text-white">
        {{ forfaitId ? "Modifier le forfait" : "Nouveau forfait" }}
      </h1>
    </header>

    <form @submit.prevent="handleSubmit" class="p-6 space-y-4">
      <div>
        <label for="forfait-nom" class="block text-gray-700 font-semibold mb-2"
          >Nom du forfait *</label
        >
        <input
          id="forfait-nom"
          name="nom"
          v-model="formData.nom"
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
          v-model="formData.description"
          required
          rows="3"
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="Décrivez le forfait..."
        ></textarea>
      </div>

      <div>
        <label for="forfait-prix" class="block text-gray-700 font-semibold mb-2"
          >Prix ($) *</label
        >
        <input
          id="forfait-prix"
          name="prix"
          v-model.number="formData.prix"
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
          v-model="formData.image"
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
          v-model="formData.categorie"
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
        <router-link
          to="/forfaits"
          class="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors text-center"
        >
          Annuler
        </router-link>
        <button
          type="submit"
          :disabled="saving"
          class="flex-1 bg-green-700 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {{ saving ? "Enregistrement..." : forfaitId ? "Modifier" : "Créer" }}
        </button>
      </div>
    </form>
  </section>
</template>

<script>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { forfaitService } from "../services/api.js";

export default {
  name: "FormulaireForfaitView",
  setup() {
    const route = useRoute();
    const router = useRouter();
    const forfaitId = ref(route.params.id ? parseInt(route.params.id) : null);
    const saving = ref(false);

    const formData = ref({
      nom: "",
      description: "",
      prix: 0,
      image: "",
      categorie: "",
    });

    const loadForfait = async () => {
      if (forfaitId.value) {
        try {
          const forfait = await forfaitService.getForfaitById(forfaitId.value);
          formData.value = {
            nom: forfait.nom,
            description: forfait.description,
            prix: forfait.prix,
            image: forfait.image,
            categorie: forfait.categorie,
          };
        } catch (error) {
          router.push("/forfaits");
        }
      }
    };

    onMounted(() => {
      loadForfait();
    });

    const handleSubmit = async () => {
      try {
        saving.value = true;

        if (forfaitId.value) {
          await forfaitService.updateForfait(forfaitId.value, formData.value);
        } else {
          await forfaitService.createForfait(formData.value);
        }

        router.push("/forfaits");
      } catch (error) {
        console.error("Erreur lors de l'enregistrement", error);
      } finally {
        saving.value = false;
      }
    };

    return {
      formData,
      forfaitId,
      saving,
      handleSubmit,
    };
  },
};
</script>
