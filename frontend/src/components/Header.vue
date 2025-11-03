<template>
  <header
    class="bg-white/95 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20 shadow-md sticky top-0 z-50"
  >
    <!-- Logo -->
    <router-link to="/" class="flex items-center space-x-3">
      <div
        class="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center shadow-lg"
      >
        <svg
          class="w-7 h-7 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          ></path>
        </svg>
      </div>
      <div>
        <span class="text-2xl font-bold text-gray-800">VoyageEvasion</span>
        <p class="text-xs text-gray-500">Votre agence de reve</p>
      </div>
    </router-link>

    <!-- Navigation Menu -->
    <nav class="hidden md:flex items-center space-x-8">
      <router-link
        to="/"
        class="text-gray-700 hover:text-blue-600 font-medium transition-colors"
      >
        Accueil
      </router-link>
      <router-link
        to="/forfaits"
        class="text-gray-700 hover:text-blue-600 font-medium transition-colors"
      >
        Forfaits
      </router-link>
      <router-link
        to="/a-propos"
        class="text-gray-700 hover:text-blue-600 font-medium transition-colors"
      >
        À propos
      </router-link>
    </nav>
  </header>
</template>

<script>
export default {
  name: "Header",
};
</script>
