import { Link } from 'react-router-dom';
import { seleccionarEsFavorito, useFavoritosStore } from '../store/favoritosStore';
import type { Criptomoneda } from '../types/crypto';
import { formatearUsd } from '../utils/formato';
import { BotonFavorito } from './BotonFavorito';
import { EtiquetaFavorito } from './EtiquetaFavorito';

interface Props { cripto: Criptomoneda }

export function CryptoCard({ cripto }: Props) {
  const esFavorito = useFavoritosStore(seleccionarEsFavorito(cripto.id));
  return <li className={`tarjeta ${esFavorito ? 'tarjeta--destacada' : ''}`}>
    <div className="tarjeta__encabezado"><h3>{cripto.nombre} <span>({cripto.simbolo})</span></h3><EtiquetaFavorito id={cripto.id} /></div>
    <p className="tarjeta__precio">{formatearUsd(cripto.precioUsd)}</p>
    <div className="acciones"><Link to={`/criptomonedas/${cripto.id}`}>Ver detalle de {cripto.nombre}</Link>
      <BotonFavorito id={cripto.id} nombre={cripto.nombre} /></div>
  </li>;
}
