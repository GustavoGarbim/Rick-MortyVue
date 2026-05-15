import type { PaginatedCharacters } from '../types/Characters';

export class CharacterService {
  private readonly baseUrl = import.meta.env.VITE_BASE_URL;

  async fetchCharacters(page: number = 1, filters: { name?: string; status?: string; species?: string; gender?: string } = {}): Promise<PaginatedCharacters> {
    const params = new URLSearchParams({
      page: page.toString(),
    });

    if (filters.name) params.append('name', filters.name);
    if (filters.status) params.append('status', filters.status);
    if (filters.species) params.append('species', filters.species);
    if (filters.gender) params.append('gender', filters.gender);

    try {
      const response = await fetch(`${this.baseUrl}/?${params.toString()}`);

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Nenhum personagem encontrado com os filtros aplicados.');
        }
        throw new Error(`Erro na comunicação com a API (Status: ${response.status}).`);
      }

      const data = await response.json();
      return data as PaginatedCharacters;
    } catch (error) {
      throw error;
    }
  }
}

export const characterService = new CharacterService();