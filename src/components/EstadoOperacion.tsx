import type { EstadoConsulta } from '../types/crypto';
interface Props { estado: EstadoConsulta; mensaje?: string; onReintentar: () => void }
export function EstadoOperacion({ estado, mensaje, onReintentar }: Props) {
  const textos: Record<EstadoConsulta, string> = {
    inicial: 'Escribe una criptomoneda y presiona «Consultar precios» para comenzar.',
    carga: 'Cargando precios. Espera un momento…',
    resultado: 'Consulta realizada correctamente.',
    vacio: 'No se encontraron criptomonedas para esta búsqueda.',
    error: 'No se pudieron obtener los precios. Comprueba tu conexión e inténtalo nuevamente.',
  };
  return <div className={`estado estado--${estado}`} role={estado === 'error' ? 'alert' : 'status'} aria-live={estado === 'error' ? 'assertive' : 'polite'} aria-busy={estado === 'carga'}>
    <p>{mensaje ?? textos[estado]}</p>{estado === 'error' && <button type="button" onClick={onReintentar}>Reintentar consulta</button>}
  </div>;
}
