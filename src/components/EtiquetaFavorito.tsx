import { seleccionarEsFavorito, useFavoritosStore } from '../store/favoritosStore';
import type { CryptoId } from '../types/crypto';

/** Indicador visual «En favoritos». Único lugar que decide cuándo y cómo se muestra. */
export function EtiquetaFavorito({ id }: { id: CryptoId }) {
  const esFavorito = useFavoritosStore(seleccionarEsFavorito(id));
  return esFavorito ? <span className="etiqueta">En favoritos</span> : null;
}
