import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import { AppRoutes } from '../App';

export const RESPUESTA_OK = { bitcoin: { usd: 65000 }, ethereum: { usd: 3200.5 }, solana: { usd: 150 } };

export function respuestaJson(cuerpo: unknown, status = 200): Response {
  return new Response(JSON.stringify(cuerpo), { status, headers: { 'Content-Type': 'application/json' } });
}

/** Reemplaza fetch por un doble de prueba controlado. */
export function simularFetch(...respuestas: Array<Response | (() => Promise<Response>)>) {
  const mock = vi.fn<typeof fetch>();
  for (const r of respuestas) mock.mockImplementationOnce(() => (typeof r === 'function' ? r() : Promise.resolve(r)));
  vi.stubGlobal('fetch', mock);
  return mock;
}

export function renderizarApp(ruta = '/') {
  const usuario = userEvent.setup();
  const utilidades = render(<MemoryRouter initialEntries={[ruta]}><AppRoutes /></MemoryRouter>);
  return { usuario, ...utilidades };
}
