import { onMounted, onUnmounted, ref, type Ref } from 'vue';
import type { Character } from '../types/Characters';

interface UseDateTimeReturn {
  dateTime: Ref<string>
}

export function translateStatus (status: Character['status']) : string {
  const statusMap: Record<Character['status'], string> = {
    Alive: 'Vivo',
    Dead: 'Morto',
    unknown: 'Desconhecido'
  };

  return statusMap[status];
};

export function translateSpecie (species: Character['species']) : string {
  const specieMap: Record<string, string> = {
    Human: 'Humano',
    Alien: 'Alienígena',
    Humanoid: 'Humanoide',
    'Mythological Creature': 'Criatura mitológica',
    Animal: 'Animal',
    Robot: 'Robô',
    Cronenberg: 'Cronenberg',
    Disease: 'Doença',
    Poopybutthole: 'Poopybutthole',
    unknown: 'Desconhecido',
  };

  return specieMap[species] ?? species;
};

export function translateGender (gender: Character['gender']) : string {
  const genderMap: Record<Character['gender'], string> = {
    Female: 'Feminino',
    Male: 'Masculino',
    Genderless: 'Sem gênero',
    unknown: 'Desconhecido'
  };

  return genderMap[gender] ?? gender;
};

export function useDateTime(): UseDateTimeReturn {
  const dateTime = ref<string>('');
  let intervalId: number | null = null;

  function updateDateTime(): void {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    };
    dateTime.value = now.toLocaleDateString('pt-BR', options);
  }

  onMounted(() => {
    updateDateTime();
    intervalId = window.setInterval(updateDateTime, 1000);
  });

  onUnmounted(() => {
    if (intervalId) clearInterval(intervalId);
  });

  return {
    dateTime,
  };
}
