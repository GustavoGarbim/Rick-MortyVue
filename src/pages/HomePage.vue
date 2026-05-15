<script setup lang="ts">
import { onMounted, reactive } from 'vue';
import { useCharacterStore } from '../shared/stores/useCharacterStore';
import CharacterCard from '../shared/components/CharacterCard.vue';
import CharacterModal from '../shared/components/CharacterModal.vue';

const store = useCharacterStore();

const filters = reactive({
  name: '',
  status: '',
  species: '',
  gender: ''
});

onMounted(() => {
  store.loadCharacters(1);
});

const handleApplyFilters = () => {
  store.applyFilters(filters);
};

const handleClearFilters = () => {
  filters.name = '';
  filters.status = '';
  filters.species = '';
  filters.gender = '';
  store.applyFilters(filters);
};

const goToPage = (page: number) => {
  if (page >= 1 && page <= store.totalPages) {
    store.loadCharacters(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};
</script>

<template>
  <div class="w-full min-h-screen bg-gray-900 text-gray-100 font-sans overflow-x-hidden">
    
    <header class="fixed top-0 left-0 w-full h-16 bg-gray-800 border-b border-gray-700 flex justify-between items-center px-8 z-10">
      <div class="flex items-center gap-4">
        <span class="text-2xl">📺</span>
        <h1 class="text-xl text-green-400 font-bold font-mono tracking-wider">Rick and Morty</h1>
      </div>
    </header>

    <aside class="fixed top-16 left-0 w-64 h-[calc(100vh-4rem)] bg-gray-800 border-r border-gray-700 p-6 flex flex-col gap-6 overflow-y-auto z-20">
      <h2 class="text-lg text-gray-400 font-bold tracking-widest uppercase border-b border-gray-700 pb-2">Filtros</h2>
      
      <div class="flex flex-col gap-2">
        <label class="flex flex-col gap-2 text-sm text-gray-400 font-medium">
          Nome do Personagem
          <input 
            v-model="filters.name" 
            type="text" 
            placeholder="Ex: Rick Sanchez" 
            class="bg-gray-700 border border-gray-600 text-white p-3 rounded-md outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-all" 
          />
        </label>
      </div>

      <div class="flex flex-col gap-2">
        <label class="flex flex-col gap-2 text-sm text-gray-400 font-medium">
          Status
          <select 
            v-model="filters.status" 
            class="bg-gray-700 border border-gray-600 text-white p-3 rounded-md outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-all"
          >
            <option value="">Todos</option>
            <option value="alive">Vivo</option>
            <option value="dead">Morto</option>
            <option value="unknown">Desconhecido</option>
          </select>
        </label>
      </div>

      <div class="flex flex-col gap-2">
        <label class="flex flex-col gap-2 text-sm text-gray-400 font-medium">
          Espécie
          <select 
            v-model="filters.species" 
            class="bg-gray-700 border border-gray-600 text-white p-3 rounded-md outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-all"
          >
            <option value="">Todas</option>
            <option value="human">Humano</option>
            <option value="alien">Alien</option>
            <option value="mythological creature">Criatura Mitológica</option>
            <option value="unknown">Desconhecido</option>
          </select>
        </label>
      </div>

      <div class="flex flex-col gap-2">
        <label class="flex flex-col gap-2 text-sm text-gray-400 font-medium">
          Gênero
          <select 
            v-model="filters.gender" 
            class="bg-gray-700 border border-gray-600 text-white p-3 rounded-md outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-all"
          >
            <option value="">Todos</option>
            <option value="male">Masculino</option>
            <option value="female">Feminino</option>
            <option value="unknown">Desconhecido</option>
          </select>
        </label>
      </div>

      <div class="flex flex-col gap-3 mt-4">
        <button 
          @click="handleApplyFilters" 
          class="w-full bg-green-500 text-gray-900 border-none py-3 rounded-md font-bold cursor-pointer hover:bg-green-400 transition-colors shadow-md shadow-green-900/20"
        >
          Aplicar Filtros
        </button>
        <button 
          @click="handleClearFilters" 
          class="w-full bg-gray-700 text-white border border-gray-600 py-2 rounded-md font-medium cursor-pointer hover:bg-gray-600 transition-colors"
        >
          Limpar
        </button>
      </div>
    </aside>

    <main class="mt-16 ml-64 p-8 min-h-[calc(100vh-4rem)] flex flex-col">
      
      <div v-if="store.isLoading" class="text-center py-20 text-lg text-green-400 font-bold animate-pulse font-mono">
        Buscando dados no multiverso...
      </div>

      <div v-else-if="store.error" class="text-center py-20 text-lg text-red-500 font-bold bg-red-900/20 rounded-lg border border-red-800/50">
        {{ store.error }}
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 grow content-start">
        <CharacterCard 
          v-for="character in store.characters" 
          :key="character.id" 
          :character="character"
          @select="store.openModal"
        />
      </div>

      <div v-if="!store.isLoading && !store.error && store.totalPages > 1" class="flex justify-center items-center gap-4 mt-12 pt-6 border-t border-gray-700">
        <button 
          @click="goToPage(store.currentPage - 1)"
          :disabled="store.currentPage === 1"
          class="bg-gray-800 text-white border border-gray-600 px-4 py-2 rounded-md font-medium cursor-pointer hover:not(:disabled):bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Anterior
        </button>
        
        <span class="text-gray-400 font-medium">
          Página <strong class="text-green-400 text-lg">{{ store.currentPage }}</strong> de <strong class="text-white">{{ store.totalPages }}</strong>
        </span>
        
        <button 
          @click="goToPage(store.currentPage + 1)"
          :disabled="store.currentPage === store.totalPages"
          class="bg-gray-800 text-white border border-gray-600 px-4 py-2 rounded-md font-medium cursor-pointer hover:not(:disabled):bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Próxima
        </button>
      </div>

    </main>

    <CharacterModal 
      :is-open="store.isModalOpen" 
      :character="store.selectedCharacter" 
      @close="store.closeModal"
    />
  </div>
</template>