import   { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
// Crie o contexto com:
// ✓ Interface FavoritosContextType:
//     favoritos: number[]
//     toggleFavorito: (id: number) => void
//     isFavorito: (id: number) => boolean
//     totalFavoritos: number
// ✓ createContext + FavoritosProvider com useLocalStorage
// ✓ Hook useFavoritos com validação (throw se fora do Provider)

interface FavoritosContextType {
  favoritos: number[];
  toggleFavorito: (id: number) => void;
  isFavorito: (id: number) => boolean;
  totalFavoritos: number;
}

const FavoritosContext = createContext<FavoritosContextType | undefined>(undefined);

export function FavoritosProvider({ children }: { children: ReactNode }) {
  const [favoritos, setFavoritos] = useLocalStorage<number[]>("favoritos", []);

  // alterna entre adicionar/remover
  const toggleFavorito = (id: number) => {
    setFavoritos((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  // verifica se está nos favoritos
  const isFavorito = (id: number) => favoritos.includes(id);

  const totalFavoritos = favoritos.length;

  return (
    <FavoritosContext.Provider
      value={{ favoritos, toggleFavorito, isFavorito, totalFavoritos }}
    >
      {children}
    </FavoritosContext.Provider>
  );
}

export function useFavoritos() {
  const context = useContext(FavoritosContext);
  if (!context) {
    throw new Error("useFavoritos deve ser usado dentro de FavoritosProvider");
  }
  return context;
}