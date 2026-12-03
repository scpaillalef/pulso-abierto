import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CLAVE_FAVORITOS, useFavoritosStore } from '../store/favoritosStore';
import { renderizarApp, respuestaJson, RESPUESTA_OK, simularFetch } from './utilidades';

async function buscar(usuario: ReturnType<typeof renderizarApp>['usuario'], texto: string) {
  await usuario.type(screen.getByLabelText('Buscar criptomoneda'), texto);
  await usuario.click(screen.getByRole('button', { name: 'Consultar precios' }));
}

describe('A. Favoritos', () => {
  it('permite marcar y desmarcar una criptomoneda y la interfaz refleja el cambio', async () => {
    simularFetch(respuestaJson(RESPUESTA_OK));
    const { usuario } = renderizarApp();
    await buscar(usuario, 'bitcoin');

    const tarjeta = (await screen.findByRole('heading', { name: /Bitcoin/, level: 3 })).closest('li')!;
    const boton = within(tarjeta).getByRole('button', { name: /favorita bitcoin/i });
    expect(boton).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByText(/Favoritas:/)).toHaveTextContent('Favoritas: 0');

    await usuario.click(boton);
    expect(boton).toHaveAttribute('aria-pressed', 'true');
    expect(within(tarjeta).getByText('En favoritos')).toBeInTheDocument();
    expect(screen.getByText(/Favoritas:/)).toHaveTextContent('Favoritas: 1');

    await usuario.click(boton);
    expect(boton).toHaveAttribute('aria-pressed', 'false');
    expect(within(tarjeta).queryByText('En favoritos')).not.toBeInTheDocument();
    expect(screen.getByText(/Favoritas:/)).toHaveTextContent('Favoritas: 0');
  });

  it('la selección hecha en el listado aparece en el detalle, y el cambio del detalle se ve al volver', async () => {
    simularFetch(respuestaJson(RESPUESTA_OK), respuestaJson(RESPUESTA_OK), respuestaJson(RESPUESTA_OK));
    const { usuario } = renderizarApp();
    await buscar(usuario, 'sol');

    await usuario.click(await screen.findByRole('button', { name: /favorita solana/i }));
    await usuario.click(screen.getByRole('link', { name: 'Ver detalle de Solana' }));

    const botonDetalle = await screen.findByRole('button', { name: /favorita solana/i });
    expect(botonDetalle).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('En favoritos')).toBeInTheDocument();
    await usuario.click(botonDetalle);
    expect(botonDetalle).toHaveAttribute('aria-pressed', 'false');
    expect(screen.queryByText('En favoritos')).not.toBeInTheDocument();

    await usuario.click(screen.getByRole('link', { name: /volver a resultados/i }));
    await buscar(usuario, 'sol');
    expect(await screen.findByRole('button', { name: /favorita solana/i })).toHaveAttribute('aria-pressed', 'false');
  });

  it('se puede activar con el teclado', async () => {
    simularFetch(respuestaJson(RESPUESTA_OK));
    const { usuario } = renderizarApp('/criptomonedas/ethereum');
    const boton = screen.getByRole('button', { name: /favorita ethereum/i });
    boton.focus();
    await usuario.keyboard('{Enter}');
    expect(boton).toHaveAttribute('aria-pressed', 'true');
    await usuario.keyboard(' ');
    expect(boton).toHaveAttribute('aria-pressed', 'false');
  });

  it('una selección guardada se recupera al «recargar» (rehidratar el store)', async () => {
    localStorage.setItem(CLAVE_FAVORITOS, JSON.stringify({ state: { favoritos: ['ethereum'] }, version: 0 }));
    await useFavoritosStore.persist.rehydrate();
    simularFetch(respuestaJson(RESPUESTA_OK));
    renderizarApp('/criptomonedas/ethereum');
    expect(screen.getByRole('button', { name: /favorita ethereum/i })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/Favoritas:/)).toHaveTextContent('Favoritas: 1');
  });
});
