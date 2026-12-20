import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FavoritesState {
  favorites: Record<string, string[]>;
  toggleFavorite: (userId: string, psychologistId: string) => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      favorites: {},

      toggleFavorite: (userId, psychologistId) =>
        set((state) => {
          const userFavorites = state.favorites[userId] ?? [];

          const isFavorite = userFavorites.includes(psychologistId);

          return {
            favorites: {
              ...state.favorites,
              [userId]: isFavorite
                ? userFavorites.filter((id) => id !== psychologistId)
                : [...userFavorites, psychologistId],
            },
          };
        }),
    }),
    {
      name: "psychologists-favorites",
    },
  ),
);
