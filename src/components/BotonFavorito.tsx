import { seleccionarAlternarFavorito, seleccionarEsFavorito, useFavoritosStore } from '../store/favoritosStore';
import type { CryptoId } from '../types/crypto';

interface Props { id: CryptoId; nombre: string }

/** Botón alternable (aria-pressed). El nombre accesible es estable: «Favorita <nombre>». */
export function BotonFavorito({ id, nombre }: Props) {
  const esFavorito = useFavoritosStore(seleccionarEsFavorito(id));
  const alternarFavorito = useFavoritosStore(seleccionarAlternarFavorito);
  return (
    <button type="button" className="secundario boton-favorito" aria-pressed={esFavorito} onClick={() => alternarFavorito(id)}>
      <span aria-hidden="true">{esFavorito ? '★' : '☆'}</span> Favorita<span className="sr-only"> {nombre}</span>
    </button>
  );
}
