import { CRIPTOMONEDAS, type Criptomoneda } from '../types/crypto';

/**
 * Capa de servicios: único lugar que conoce la dirección de CoinGecko
 * y la forma de su respuesta. Los componentes solo reciben Criptomoneda[].
 */
const URL_API = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd';

/** Forma externa (no confiable) que entrega la API. */
type RespuestaCoinGecko = Record<string, { usd?: unknown } | undefined>;

/** Error con un mensaje comprensible y el estado HTTP, si existe. */
export class ErrorConsulta extends Error {
  readonly status?: number;
  constructor(mensaje: string, status?: number) {
    super(mensaje);
    this.name = 'ErrorConsulta';
    this.status = status;
  }
}

/** Transforma la respuesta externa en la forma que usa la interfaz (orden fijo y precios válidos). */
export function adaptarPrecios(datos: unknown): Criptomoneda[] {
  if (typeof datos !== 'object' || datos === null) return [];
  const respuesta = datos as RespuestaCoinGecko;
  return CRIPTOMONEDAS.flatMap(cripto => {
    const precio = respuesta[cripto.id]?.usd;
    return typeof precio === 'number' && Number.isFinite(precio) && precio >= 0
      ? [{ id: cripto.id, nombre: cripto.nombre, simbolo: cripto.simbolo, precioUsd: precio }]
      : [];
  });
}

/** Simulaciones heredadas del módulo anterior (?simular=lento|vacio|error), útiles para diagnóstico manual. */
function leerSimulacion(): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('simular');
}

export async function obtenerPrecios(signal?: AbortSignal): Promise<Criptomoneda[]> {
  const simulacion = leerSimulacion();
  if (simulacion === 'error') throw new ErrorConsulta('Error simulado');
  if (simulacion === 'vacio') return [];
  if (simulacion === 'lento') await new Promise<void>(resolve => setTimeout(resolve, 3000));
  if (signal?.aborted) throw new DOMException('Consulta cancelada', 'AbortError');

  const respuesta = await fetch(URL_API, { signal, headers: { Accept: 'application/json' } });
  if (!respuesta.ok) throw new ErrorConsulta(`La API respondió con el estado HTTP ${respuesta.status}`, respuesta.status);

  const datos: unknown = await respuesta.json();
  return adaptarPrecios(datos);
}
