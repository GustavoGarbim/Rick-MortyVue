<script setup lang="ts">
import type { Character } from '../types/Characters';
import { translateStatus, translateSpecie } from '../helpers/index';

defineProps<{
  character: Character | null;
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();
</script>

<template>
  <div
    v-if="isOpen && character"
    class="fixed inset-0 bg-black/75 flex justify-center items-center z-50"
    @click.self="emit('close')"
  >
    <div class="bg-gray-800 rounded-xl p-8 max-w-2xl w-11/12 relative text-white shadow-2xl border border-gray-700">
      <button
        class="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl font-bold transition-colors"
        @click="emit('close')"
      >
        &times;
      </button>

      <div class="flex flex-col sm:flex-row gap-8 items-center sm:items-start text-center sm:text-left">
        <img :src="character.image" :alt="character.name" class="w-64 rounded-lg shadow-lg object-cover" />

        <div class="flex flex-col justify-center w-full">
          <h2 class="text-3xl font-bold border-b border-gray-700 pb-2 mb-4 text-green-400">{{ character.name }}</h2>

          <div class="mb-3 flex flex-col">
            <span class="text-gray-400 text-sm uppercase font-semibold tracking-wider">Status:</span>
            <span class="font-medium">{{ translateStatus(character.status) }}</span>
          </div>

          <div class="mb-3 flex flex-col">
            <span class="text-gray-400 text-sm uppercase font-semibold tracking-wider">Espécie:</span>
            <span class="font-medium">{{ translateSpecie(character.species) }}</span>
          </div>

          <div class="mb-3 flex flex-col">
            <span class="text-gray-400 text-sm uppercase font-semibold tracking-wider">Origem:</span>
            <span class="font-medium">{{ character.origin.name }}</span>
          </div>

          <div class="mb-3 flex flex-col">
            <span class="text-gray-400 text-sm uppercase font-semibold tracking-wider">Localização Atual:</span>
            <span class="font-medium">{{ character.location.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
