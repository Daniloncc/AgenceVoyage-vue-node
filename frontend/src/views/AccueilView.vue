<template>
  <section>
    <!-- Hero Section -->
    <div
      class="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden mb-8 grid md:grid-cols-2 gap-8 items-center p-8 md:p-12"
    >
      <section>
        <h1 class="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
          Explorez le monde avec
          <span
            class="text-transparent bg-clip-text bg-blue-700"
          >
            VoyageEvasion
          </span>
        </h1>
        <p class="text-gray-600 text-lg md:text-xl mb-8 leading-relaxed">
          Des destinations de reve, des experiences inoubliables. Laissez-nous
          transformer vos envies de voyage en realite.
        </p>
        <router-link
          to="/forfaits"
          class="inline-block bg-green-700 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity shadow-lg"
        >
          Decouvrir nos forfaits
        </router-link>
      </section>
      <picture class="hidden md:block">
        <img
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop"
          alt="Voyage"
          class="rounded-2xl shadow-2xl"
        />
      </picture>
    </div>

    <!-- Catégories -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div
        class="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow cursor-pointer"
      >
        <div
          class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4"
        >
          <svg
            class="w-8 h-8 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            ></path>
          </svg>
        </div>
        <h2 class="text-2xl font-bold text-gray-800 mb-2">Culture</h2>
        <p class="text-gray-600">
          Decouvrez l'histoire et les traditions du monde entier
        </p>
      </div>

      <div
        class="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow cursor-pointer"
      >
        <div
          class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4"
        >
          <svg
            class="w-8 h-8 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
        </div>
        <h2 class="text-2xl font-bold text-gray-800 mb-2">Plage</h2>
        <p class="text-gray-600">
          Detendez-vous sur les plus belles plages du monde
        </p>
      </div>

      <div
        class="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow cursor-pointer"
      >
        <div
          class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4"
        >
          <svg
            class="w-8 h-8 text-red-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 10V3L4 14h7v7l9-11h-7z"
            ></path>
          </svg>
        </div>
        <h2 class="text-2xl font-bold text-gray-800 mb-2">Aventure</h2>
        <p class="text-gray-600">
          Vivez des experiences extraordinaires et palpitantes
        </p>
      </div>
    </section>
  </section>
</template>

<script>
export default {
  name: "AccueilView",
};
</script>
