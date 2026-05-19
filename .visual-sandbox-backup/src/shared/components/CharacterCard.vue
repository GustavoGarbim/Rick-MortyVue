<script setup lang="ts">
import type { Character } from '../types/Characters';
import { translateStatus, translateSpecie } from '../helpers/index';

defineProps<{
  character: Character;
}>();

const emit = defineEmits<{
  (e: 'select', character: Character): void;
}>();
</script>

<template>
  <article
    class="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 flex flex-col shadow-lg hover:-translate-y-2 hover:border-green-400"
    @click="emit('select', character)">
    <div class="relative h-56">
      <img :src="character.image" :alt="character.name" class="w-full h-full object-cover" />
      <div
        class="absolute top-2 right-2 bg-gray-900 py-1 px-3 rounded-full text-xs font-bold flex items-center gap-2 text-white shadow-md">
        <span
class="w-2 h-2 rounded-full" :class="{
          'bg-green-400': character.status === 'Alive',
          'bg-red-500': character.status === 'Dead',
          'bg-gray-400': character.status === 'unknown'
        }">
        </span>
        {{ translateStatus(character.status) }}
      </div>
    </div>

    <div class="p-4 text-white">
      <h3 class="text-lg font-semibold mb-1 whitespace-nowrap overflow-hidden text-ellipsis">{{ character.name }}</h3>
      <p class="text-sm text-gray-400">{{ translateSpecie(character.species) }}</p>
    </div>
  </article>
</template>
