import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { esCryptoId, type CryptoId } from '../types/crypto';

/**
 * Estado global de favoritos.
 * Solo vive aquí lo que se comparte entre vistas (listado y detalle).
 * Carga, error, filtros y cantidad de resultados siguen siendo locales o derivados.
 */
export interface FavoritosState {
  favoritos: CryptoId[];
  alternarFavorito: (id: CryptoId) => void;
}

export const CLAVE_FAVORITOS = 'pulso-abierto-favoritos';

/** Limpia lo que llega desde localStorage: solo ids conocidos y sin duplicados. */
export function sanearFavoritos(valor: unknown): CryptoId[] {
  if (!Array.isArray(valor)) return [];
  const validos = valor.filter((item): item is CryptoId => typeof item === 'string' && esCryptoId(item));
  return [...new Set(validos)];
}

export const useFavoritosStore = create<FavoritosState>()(
  persist(
    set => ({
      favoritos: [],
      // Actualización inmutable: siempre se crea un arreglo nuevo.
      alternarFavorito: id =>
        set(state => ({
          favoritos: state.favoritos.includes(id)
            ? state.favoritos.filter(favorito => favorito !== id)
            : [...state.favoritos, id],
        })),
    }),
    {
      name: CLAVE_FAVORITOS,
      storage: createJSONStorage(() => localStorage),
      // Se persiste únicamente la colección de favoritos (nunca acciones ni estados de vista).
      partialize: state => ({ favoritos: state.favoritos }),
      merge: (persistido, actual) => ({
        ...actual,
        favoritos: sanearFavoritos((persistido as { favoritos?: unknown } | undefined)?.favoritos),
      }),
    },
  ),
);

/* ===== Selectores: cada componente pide solo lo que necesita ===== */
export const seleccionarEsFavorito = (id: CryptoId) => (state: FavoritosState) => state.favoritos.includes(id);
/** Dato derivado: se calcula desde la colección, no se guarda aparte. */
export const seleccionarCantidadFavoritos = (state: FavoritosState) => state.favoritos.length;
export const seleccionarAlternarFavorito = (state: FavoritosState) => state.alternarFavorito;
