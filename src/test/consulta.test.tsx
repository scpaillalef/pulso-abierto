import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderizarApp, respuestaJson, RESPUESTA_OK, simularFetch } from './utilidades';

describe('B. Consulta de datos', () => {
  it('muestra la carga y luego el resultado exitoso', async () => {
    let responder!: (r: Response) => void;
    simularFetch(() => new Promise<Response>(resolve => { responder = resolve; }));
    const { usuario } = renderizarApp();

    await usuario.type(screen.getByLabelText('Buscar criptomoneda'), 'eth');
    await usuario.click(screen.getByRole('button', { name: 'Consultar precios' }));

    expect(screen.getByRole('status', { busy: true })).toHaveTextContent('Cargando precios');
    expect(screen.getByRole('button', { name: 'Consultando…' })).toBeDisabled();

    responder(respuestaJson(RESPUESTA_OK));

    expect(await screen.findByRole('heading', { name: /Ethereum \(ETH\)/ })).toBeInTheDocument();
    expect(screen.getByText(/Precios actualizados a las/)).toBeInTheDocument();
    expect(screen.getByText('1 resultado')).toBeInTheDocument();
    expect(screen.queryByText(/Cargando precios/)).not.toBeInTheDocument();
  });

  it('cuando no hay coincidencias muestra el mensaje de ausencia de datos', async () => {
    simularFetch(respuestaJson(RESPUESTA_OK));
    const { usuario } = renderizarApp();
    await usuario.type(screen.getByLabelText('Buscar criptomoneda'), 'cardano');
    await usuario.click(screen.getByRole('button', { name: 'Consultar precios' }));
    expect(await screen.findByText('No se encontraron criptomonedas para esta búsqueda.')).toBeInTheDocument();
    expect(screen.getByText('0 resultados')).toBeInTheDocument();
  });
});

describe('C. Error y recuperación', () => {
  it('ante un error muestra un mensaje comprensible y el reintento recupera los datos', async () => {
    const consola = vi.spyOn(console, 'error').mockImplementation(() => {});
    const fetchMock = simularFetch(respuestaJson({}, 500), respuestaJson(RESPUESTA_OK));
    const { usuario } = renderizarApp();
    await usuario.type(screen.getByLabelText('Buscar criptomoneda'), 'btc');
    await usuario.click(screen.getByRole('button', { name: 'Consultar precios' }));

    const alerta = await screen.findByRole('alert');
    expect(alerta).toHaveTextContent('No se pudieron obtener los precios. Comprueba tu conexión e inténtalo nuevamente.');
    const reintentar = screen.getByRole('button', { name: 'Reintentar consulta' });

    await usuario.click(reintentar);

    expect(await screen.findByRole('heading', { name: /Bitcoin \(BTC\)/ })).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(consola).toHaveBeenCalledWith('Error al consultar CoinGecko:', expect.objectContaining({ status: 500 }));
  });

  it('en el detalle también existe el reintento tras un error', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    simularFetch(() => Promise.reject(new TypeError('Failed to fetch')), respuestaJson(RESPUESTA_OK));
    const { usuario } = renderizarApp('/criptomonedas/bitcoin');
    await usuario.click(await screen.findByRole('button', { name: 'Reintentar consulta' }));
    expect(await screen.findByText('Identificador:')).toBeInTheDocument();
  });
});
