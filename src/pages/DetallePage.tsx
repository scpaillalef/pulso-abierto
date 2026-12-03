import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BotonFavorito } from '../components/BotonFavorito';
import { EstadoOperacion } from '../components/EstadoOperacion';
import { EtiquetaFavorito } from '../components/EtiquetaFavorito';
import { obtenerPrecios } from '../services/cryptoService';
import { CRIPTOMONEDAS, esCryptoId, type Criptomoneda, type CryptoId, type EstadoConsulta } from '../types/crypto';
import { formatearUsd } from '../utils/formato';

export function DetallePage() {
  const { id } = useParams<{ id: string }>();
  if (id === undefined || !esCryptoId(id)) {
    return <main id="contenido"><h2>Criptomoneda no encontrada</h2><p>El identificador solicitado no pertenece a Bitcoin, Ethereum o Solana.</p><Link to="/">Volver a la consulta</Link></main>;
  }
  return <DetalleCripto key={id} id={id} />;
}

function DetalleCripto({ id }: { id: CryptoId }) {
  const [estado, setEstado] = useState<EstadoConsulta>('carga');
  const [cripto, setCripto] = useState<Criptomoneda | null>(null);
  const [intento, setIntento] = useState(0);
  const base = CRIPTOMONEDAS.find(item => item.id === id)!;

  useEffect(() => {
    const controlador = new AbortController();
    async function cargar() {
      setEstado('carga'); setCripto(null);
      try {
        const registros = await obtenerPrecios(controlador.signal);
        if (controlador.signal.aborted) return;
        const encontrado = registros.find(item => item.id === id) ?? null;
        setCripto(encontrado); setEstado(encontrado ? 'resultado' : 'vacio');
      } catch (error) { if (!controlador.signal.aborted) { console.error(error); setEstado('error'); } }
    }
    void cargar();
    return () => controlador.abort();
  }, [id, intento]);

  return <main id="contenido"><Link to="/">← Volver a resultados</Link>
    <div className="titulo-seccion"><h2>Detalle de {base.nombre} ({base.simbolo})</h2><EtiquetaFavorito id={id} /></div>
    <BotonFavorito id={id} nombre={base.nombre} />
    {estado === 'carga' || estado === 'error' || estado === 'vacio' ? <EstadoOperacion estado={estado} mensaje={estado === 'vacio' ? 'No hay datos disponibles para esta criptomoneda.' : undefined} onReintentar={() => setIntento(n => n + 1)} /> : null}
    {estado === 'resultado' && cripto && <article className="detalle"><h3>{cripto.nombre} ({cripto.simbolo})</h3><p>Identificador: <strong>{cripto.id}</strong></p><p>Precio actual en USD:</p><p className="tarjeta__precio">{formatearUsd(cripto.precioUsd)}</p><p>Fuente: CoinGecko. Los valores pueden variar.</p></article>}
  </main>;
}
