import { describe, expect, it } from 'vitest';
import { adaptarPrecios, ErrorConsulta, obtenerPrecios } from './cryptoService';
import { respuestaJson, RESPUESTA_OK, simularFetch } from '../test/utilidades';

describe('D. Servicio obtenerPrecios', () => {
  it('con respuesta HTTP exitosa devuelve los datos con la forma que usa la aplicación', async () => {
    const fetchMock = simularFetch(respuestaJson(RESPUESTA_OK));

    const resultado = await obtenerPrecios();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(String(fetchMock.mock.calls[0][0])).toContain('api.coingecko.com/api/v3/simple/price');
    expect(resultado).toEqual([
      { id: 'bitcoin', nombre: 'Bitcoin', simbolo: 'BTC', precioUsd: 65000 },
      { id: 'ethereum', nombre: 'Ethereum', simbolo: 'ETH', precioUsd: 3200.5 },
      { id: 'solana', nombre: 'Solana', simbolo: 'SOL', precioUsd: 150 },
    ]);
  });

  it('con ok: false rechaza con un ErrorConsulta que informa el estado HTTP', async () => {
    simularFetch(respuestaJson({ error: 'rate limit' }, 429));

    const promesa = obtenerPrecios();

    await expect(promesa).rejects.toBeInstanceOf(ErrorConsulta);
    await expect(promesa).rejects.toMatchObject({ status: 429, message: expect.stringContaining('429') });
  });

  it('la transformación descarta precios ausentes o inválidos y conserva un orden fijo', () => {
    const resultado = adaptarPrecios({ solana: { usd: 150 }, bitcoin: { usd: 'caro' }, ethereum: { usd: -1 }, cardano: { usd: 0.4 } });
    expect(resultado).toEqual([{ id: 'solana', nombre: 'Solana', simbolo: 'SOL', precioUsd: 150 }]);
    expect(adaptarPrecios(null)).toEqual([]);
  });
});
