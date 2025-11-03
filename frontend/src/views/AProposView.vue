<template>
  <section
    class="max-w-3xl mx-auto bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 md:p-12 text-center"
  >
    <div
      class="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
    >
      <svg
        class="w-10 h-10 text-white"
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

    <h1 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
      À propos de
      <span class="text-transparent bg-clip-text bg-blue-700"
        >VoyageEvasion</span
      >
    </h1>

    <p class="text-xl text-gray-600 mb-8">
      Votre partenaire de confiance pour des voyages memorables depuis 2010
    </p>

    <section class="mb-8">
      <h2 class="text-2xl font-bold text-gray-800 mb-4">Notre Mission</h2>
      <p class="text-gray-700 text-lg leading-relaxed">
        Rendre le monde accessible à tous avec des expériences de voyage
        exceptionnelles, des prix transparents et un service client disponible
        24/7.
      </p>
    </section>

    <section class="text-center">
      <h2 class="text-2xl font-bold text-gray-800 mb-4">Contactez-nous</h2>
      <div class="space-y-3 text-gray-700">
        <p class="flex items-center justify-center space-x-2">
          <svg
            class="w-5 h-5 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            ></path>
          </svg>
          <span>contact@voyageevasion.com</span>
        </p>
        <p class="flex items-center justify-center space-x-2">
          <svg
            class="w-5 h-5 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            ></path>
          </svg>
          <span>1-800-VOYAGE-1</span>
        </p>
      </div>
    </section>
  </section>
</template>

<script>
export default {
  name: "AProposView",
};
</script>
