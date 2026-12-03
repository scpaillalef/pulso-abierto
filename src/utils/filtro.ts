import type { Criptomoneda } from '../types/crypto';
import type { ValoresConsulta } from './formulario';

/** Dato derivado: las criptomonedas visibles se calculan desde los datos y el filtro. */
export function coincideConFiltro(cripto: Criptomoneda, filtro: ValoresConsulta | null): boolean {
  if (!filtro) return true;
  const texto = filtro.busqueda.toLocaleLowerCase('es');
  return (filtro.criterio !== 'simbolo' && cripto.nombre.toLocaleLowerCase('es').includes(texto)) ||
    (filtro.criterio !== 'nombre' && cripto.simbolo.toLocaleLowerCase('es').includes(texto));
}
