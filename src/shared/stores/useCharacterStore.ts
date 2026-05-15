import { defineStore } from 'pinia';
import { ref } from 'vue';
import { characterService } from '../services/CharacterService';
import type { Character } from '../types/Characters';

export const useCharacterStore = defineStore('character', () => {
  const characters = ref<Character[]>([]);
  const currentPage = ref(1);
  const totalPages = ref(0);
  const isLoading = ref(false);
  const error = ref<string | null>(null);
  
  const isModalOpen = ref(false);
  const selectedCharacter = ref<Character | null>(null);

  const currentFilters = ref({ name: '', status: '', species: '', gender: '' });

  const loadCharacters = async (page: number) => {
    isLoading.value = true;
    error.value = null;

    try {
      const data = await characterService.fetchCharacters(page, currentFilters.value);
      characters.value = data.results;
      totalPages.value = data.info.pages;
      currentPage.value = page;
    } catch (err) {
      error.value = 'Nenhum personagem encontrado com estes filtros.';
      characters.value = [];
      totalPages.value = 0;
    } finally {
      isLoading.value = false;
    }
  };

  const applyFilters = (filters: { name: string; status: string; species: string; gender: string }) => {
    currentFilters.value = { ...filters };
    loadCharacters(1);
  };

  const openModal = (character: Character) => {
    selectedCharacter.value = character;
    isModalOpen.value = true;
  };

  const closeModal = () => {
    isModalOpen.value = false;
    selectedCharacter.value = null;
  };

  return {
    characters,
    currentPage,
    totalPages,
    isLoading,
    error,
    isModalOpen,
    selectedCharacter,
    loadCharacters,
    applyFilters,
    openModal,
    closeModal
  };
});