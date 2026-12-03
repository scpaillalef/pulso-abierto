import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';
import { useFavoritosStore } from '../store/favoritosStore';

beforeEach(() => {
  // Ninguna prueba realiza solicitudes reales: si alguna olvida simular fetch, falla de inmediato.
  vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('fetch real no permitido en pruebas'))));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  localStorage.clear();
  useFavoritosStore.setState({ favoritos: [] });
  window.history.pushState({}, '', '/');
});
