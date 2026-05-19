import { defineStore } from 'pinia';
import { ref } from 'vue';
import { characterService } from '../services/CharacterService';
import type { Character } from '../types/Characters';

export const useCharacterStore = defineStore('character', () => {
  const characters = ref<Character[]>([]);
  const currentPage = ref(1);
  const totalPages = ref(0);
  const totalCharacters = ref(0);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const isModalOpen = ref(false);
  const selectedCharacter = ref<Character | null>(null);

  const currentFilters = ref({ name: '', status: '', species: '', gender: '' });

  const loadCharacters = async (page: number) : Promise<void> => {
    isLoading.value = true;
    error.value = null;

    try {
      const data = await characterService.fetchCharacters(page, currentFilters.value);
      characters.value = data.results;
      totalPages.value = data.info.pages;
      totalCharacters.value = data.info.count;
      currentPage.value = page;
    } catch {
      error.value = 'Nenhum personagem encontrado com estes filtros.';
      characters.value = [];
      totalPages.value = 0;
      totalCharacters.value = 0;
    } finally {
      isLoading.value = false;
    }
  };

  const applyFilters = (filters: { name: string; status: string; species: string; gender: string }) : void => {
    currentFilters.value = { ...filters };
    loadCharacters(1);
  };

  const openModal = (character: Character) : void => {
    selectedCharacter.value = character;
    isModalOpen.value = true;
  };

  const closeModal = () : void => {
    isModalOpen.value = false;
    selectedCharacter.value = null;
  };

  return {
    characters,
    currentPage,
    totalPages,
    totalCharacters,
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
