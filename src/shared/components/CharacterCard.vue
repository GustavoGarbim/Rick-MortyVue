<script setup lang="ts">
import type { Character } from '../types/Characters';

defineProps<{
  character: Character;
}>();

const emit = defineEmits<{
  (e: 'select', character: Character): void;
}>();
</script>

<template>
  <article 
    class="bg-[#1a1d29] border border-[#2e3242] rounded-[10px] overflow-hidden cursor-pointer transition-all duration-300 flex flex-col shadow-[2px_2px_10px_black] hover:-translate-y-2 hover:border-[#97ce4c]" 
    @click="emit('select', character)"
  >
    <div class="relative h-[220px]">
      <img :src="character.image" :alt="character.name" class="w-full h-full object-cover" />
      <div class="absolute top-[10px] right-[10px] bg-[#1a1d29] py-1 px-2.5 rounded-xl text-[0.75rem] font-bold flex items-center gap-[6px] text-white">
        <span 
          class="w-2 h-2 rounded-full" 
          :class="{
            'bg-[#97ce4c]': character.status === 'Alive',
            'bg-red-600': character.status === 'Dead',
            'bg-gray-500': character.status === 'unknown'
          }">
        </span>
        {{ character.status }}
      </div>
    </div>
    
    <div class="p-[15px] text-white">
      <h3 class="text-[1.1rem] mb-[5px] whitespace-nowrap overflow-hidden text-ellipsis">{{ character.name }}</h3>
      <p class="text-[0.85rem] text-[#898c99]">{{ character.species }}</p>
    </div>
  </article>
</template>