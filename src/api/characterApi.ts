import type { Character, CharactersResponse, Episode } from '../types';
import { apiClient } from './client';

export const characterApi = {
  getCharacters: async (page: number = 1): Promise<CharactersResponse> => {
    return apiClient.get<CharactersResponse>(`/character/?page=${page}`);
  },

  searchCharacters: async (name: string, page: number = 1): Promise<CharactersResponse> => {
    if (!name.trim()) {
      return characterApi.getCharacters(page);
    }
    return apiClient.get<CharactersResponse>(`/character/?name=${encodeURIComponent(name)}&page=${page}`);
  },

  getCharacterById: async (id: number): Promise<Character> => {
    return apiClient.get<Character>(`/character/${id}`);
  },

  getEpisodesByUrls: async (urls: string[]): Promise<Episode[]> => {
    if (urls.length === 0) return [];
    
    const episodeIds = urls.map((url) => url.split('/').pop()).filter(Boolean);

    if (episodeIds.length === 1) {
      const episode = await apiClient.get<Episode>(`/episode/${episodeIds[0]}`);
      return [episode];
    }

    return apiClient.get<Episode[]>(`/episode/${episodeIds.join(',')}`);
  },
};
