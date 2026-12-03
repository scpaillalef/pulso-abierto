import { seleccionarCantidadFavoritos, useFavoritosStore } from '../store/favoritosStore';

export function ContadorFavoritos() {
  const cantidad = useFavoritosStore(seleccionarCantidadFavoritos);
  return (
    <p className="contador-favoritos" role="status" aria-live="polite">
      Favoritas: <strong>{cantidad}</strong>
    </p>
  );
}
