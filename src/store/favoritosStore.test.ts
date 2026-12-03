import { describe, expect, it } from 'vitest';
import { CLAVE_FAVORITOS, sanearFavoritos, seleccionarCantidadFavoritos, useFavoritosStore } from './favoritosStore';

describe('Store de favoritos', () => {
  it('alterna de forma inmutable y la cantidad es un dato derivado', () => {
    const antes = useFavoritosStore.getState().favoritos;
    useFavoritosStore.getState().alternarFavorito('solana');
    const despues = useFavoritosStore.getState().favoritos;

    expect(despues).toEqual(['solana']);
    expect(despues).not.toBe(antes); // nueva referencia
    expect(antes).toEqual([]); // el arreglo anterior no se mutó
    expect(seleccionarCantidadFavoritos(useFavoritosStore.getState())).toBe(1);

    useFavoritosStore.getState().alternarFavorito('solana');
    expect(useFavoritosStore.getState().favoritos).toEqual([]);
  });

  it('persiste solo la colección de favoritos en localStorage', () => {
    useFavoritosStore.getState().alternarFavorito('bitcoin');
    const guardado = JSON.parse(localStorage.getItem(CLAVE_FAVORITOS) ?? '{}');
    expect(guardado.state).toEqual({ favoritos: ['bitcoin'] });
  });

  it('al recuperar datos persistidos descarta valores desconocidos o corruptos', async () => {
    localStorage.setItem(CLAVE_FAVORITOS, JSON.stringify({ state: { favoritos: ['ethereum', 'cardano', 'ethereum', 7] }, version: 0 }));
    await useFavoritosStore.persist.rehydrate();
    expect(useFavoritosStore.getState().favoritos).toEqual(['ethereum']);
    expect(sanearFavoritos('bitcoin')).toEqual([]);
  });
});
