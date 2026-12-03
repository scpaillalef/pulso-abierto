import { useState, type FormEvent } from 'react';
import { esquemaConsulta, type ValoresConsulta } from '../utils/formulario';
interface Props { onBuscar: (valores: ValoresConsulta) => void; cargando: boolean }
export function ConsultaForm({ onBuscar, cargando }: Props) {
  const [busqueda, setBusqueda] = useState('');
  const [criterio, setCriterio] = useState('todos');
  const [errores, setErrores] = useState<{ busqueda?: string; criterio?: string }>({});
  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const resultado = esquemaConsulta.safeParse({ busqueda, criterio });
    if (!resultado.success) {
      const campos = resultado.error.flatten().fieldErrors;
      setErrores({ busqueda: campos.busqueda?.[0], criterio: campos.criterio?.[0] });
      return;
    }
    setErrores({});
    onBuscar(resultado.data);
  }
  return <form onSubmit={enviar} noValidate className="formulario">
    <div className="campo"><label htmlFor="busqueda">Buscar criptomoneda</label>
      <input id="busqueda" value={busqueda} onChange={e => setBusqueda(e.target.value)} placeholder="Ej.: bitcoin, BTC o solana" aria-invalid={Boolean(errores.busqueda)} aria-describedby={errores.busqueda ? 'error-busqueda' : 'ayuda-busqueda'} />
      {errores.busqueda ? <p id="error-busqueda" className="error-campo">Error: {errores.busqueda}</p> : <small id="ayuda-busqueda">Escribe al menos dos caracteres. La búsqueda no distingue mayúsculas.</small>}
    </div>
    <div className="campo"><label htmlFor="criterio">Buscar por</label>
      <select id="criterio" value={criterio} onChange={e => setCriterio(e.target.value)} aria-invalid={Boolean(errores.criterio)} aria-describedby={errores.criterio ? 'error-criterio' : undefined}>
        <option value="todos">Nombre o símbolo</option><option value="nombre">Nombre</option><option value="simbolo">Símbolo</option>
      </select>{errores.criterio && <p id="error-criterio" className="error-campo">Error: {errores.criterio}</p>}
    </div>
    <button type="submit" disabled={cargando}>{cargando ? 'Consultando…' : 'Consultar precios'}</button>
  </form>;
}
