<script setup lang="ts">
import type { Character } from '../types/Characters';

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
    class="fixed inset-0 bg-black/70 flex justify-center items-center z-[1000]" 
    @click.self="emit('close')"
  >
    <div class="bg-[#272b33] rounded-xl p-8 max-w-[600px] w-[90%] relative text-white">
      <button 
        class="absolute top-4 right-4 bg-transparent border-none text-white text-xl cursor-pointer font-bold hover:text-gray-300 transition-colors" 
        @click="emit('close')"
      >
        X
      </button>
      
      <div class="flex flex-col sm:flex-row gap-8 items-center sm:items-start text-center sm:text-left">
        <img :src="character.image" :alt="character.name" class="w-[250px] rounded-lg shadow-lg" />
        
        <div class="flex flex-col justify-center w-full">
          <h2 class="mt-0 text-3xl font-bold border-b border-[#444] pb-2 mb-4">{{ character.name }}</h2>
          
          <div class="mb-3 flex flex-col">
            <span class="text-[#9e9e9e] text-sm uppercase font-semibold">Status:</span>
            <span>{{ character.status }}</span>
          </div>
          
          <div class="mb-3 flex flex-col">
            <span class="text-[#9e9e9e] text-sm uppercase font-semibold">Espécie:</span>
            <span>{{ character.species }}</span>
          </div>
          
          <div class="mb-3 flex flex-col">
            <span class="text-[#9e9e9e] text-sm uppercase font-semibold">Origem:</span>
            <span>{{ character.origin.name }}</span>
          </div>
          
          <div class="mb-3 flex flex-col">
            <span class="text-[#9e9e9e] text-sm uppercase font-semibold">Localização Atual:</span>
            <span>{{ character.location.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>