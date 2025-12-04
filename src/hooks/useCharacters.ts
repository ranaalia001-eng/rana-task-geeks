import { useQuery } from '@tanstack/react-query';
import { characterApi } from '../api';

export const useCharacters = (page: number = 1) => {
  return useQuery({
    queryKey: ['characters', page],
    queryFn: () => characterApi.getCharacters(page),
    staleTime: 5 * 60 * 1000,
  });
};

export const useSearchCharacters = (name: string, page: number = 1) => {
  return useQuery({
    queryKey: ['characters', 'search', name, page],
    queryFn: () => characterApi.searchCharacters(name, page),
    enabled: true,
    staleTime: 5 * 60 * 1000,
  });
};

export const useCharacter = (id: number) => {
  return useQuery({
    queryKey: ['character', id],
    queryFn: () => characterApi.getCharacterById(id),
    staleTime: 5 * 60 * 1000,
  });
};

export const useCharacterEpisodes = (episodeUrls: string[]) => {
  return useQuery({
    queryKey: ['episodes', episodeUrls],
    queryFn: () => characterApi.getEpisodesByUrls(episodeUrls),
    enabled: episodeUrls.length > 0,
    staleTime: 10 * 60 * 1000,
  });
};
