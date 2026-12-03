import { useEffect, useMemo, useRef, useState } from 'react';
import { ConsultaForm } from '../components/ConsultaForm';
import { EstadoOperacion } from '../components/EstadoOperacion';
import { CryptoList } from '../components/CryptoList';
import { obtenerPrecios } from '../services/cryptoService';
import type { Criptomoneda, EstadoConsulta } from '../types/crypto';
import { coincideConFiltro } from '../utils/filtro';
import type { ValoresConsulta } from '../utils/formulario';

export function ConsultaPage() {
  // Estado local de la vista: datos, carga/error, filtro y hora. Los favoritos viven en el store global.
  const [datos, setDatos] = useState<Criptomoneda[]>([]);
  const [estado, setEstado] = useState<EstadoConsulta>('inicial');
  const [filtro, setFiltro] = useState<ValoresConsulta | null>(null);
  const [hora, setHora] = useState('');
  const controlador = useRef<AbortController | null>(null);
  useEffect(() => () => controlador.current?.abort(), []);

  // Datos derivados: no se guardan en estado.
  const visibles = useMemo(() => datos.filter(cripto => coincideConFiltro(cripto, filtro)), [datos, filtro]);

  async function consultar(nuevoFiltro: ValoresConsulta) {
    // Estrategia anti-respuestas obsoletas: se cancela la consulta anterior
    // y solo la consulta vigente puede actualizar la interfaz.
    controlador.current?.abort();
    const actual = new AbortController();
    controlador.current = actual;
    setFiltro(nuevoFiltro); setDatos([]); setEstado('carga');
    try {
      const respuesta = await obtenerPrecios(actual.signal);
      if (controlador.current !== actual || actual.signal.aborted) return;
      setDatos(respuesta);
      setHora(new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }));
      setEstado(respuesta.some(cripto => coincideConFiltro(cripto, nuevoFiltro)) ? 'resultado' : 'vacio');
    } catch (error) {
      if (controlador.current !== actual || actual.signal.aborted) return;
      console.error('Error al consultar CoinGecko:', error);
      setEstado('error');
    }
  }

  return <main id="contenido"><section aria-labelledby="titulo-consulta"><h2 id="titulo-consulta">Consultar precios</h2>
    <p className="introduccion">Busca Bitcoin, Ethereum o Solana y revisa sus valores en dólares estadounidenses.</p>
    <ConsultaForm onBuscar={consultar} cargando={estado === 'carga'} /></section>
    <EstadoOperacion estado={estado} mensaje={estado === 'resultado' ? `Precios actualizados a las ${hora}` : undefined} onReintentar={() => { if (filtro) void consultar(filtro); }} />
    <section aria-labelledby="titulo-resultados"><div className="titulo-seccion"><h2 id="titulo-resultados">Resultados</h2>{(estado === 'resultado' || estado === 'vacio') && <p>{visibles.length} {visibles.length === 1 ? 'resultado' : 'resultados'}</p>}</div>
      {estado === 'resultado' && <CryptoList criptomonedas={visibles} />}</section></main>;
}
