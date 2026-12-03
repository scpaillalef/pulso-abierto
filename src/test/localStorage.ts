/**
 * Node 25 trae un `localStorage` global experimental (sin métodos si no se configura)
 * que reemplaza al de jsdom durante las pruebas. Este archivo se carga ANTES que el store
 * e instala un almacenamiento en memoria con la interfaz Storage estándar.
 */
class AlmacenamientoEnMemoria implements Storage {
  private datos = new Map<string, string>();
  get length() { return this.datos.size; }
  clear() { this.datos.clear(); }
  getItem(clave: string) { return this.datos.has(clave) ? this.datos.get(clave)! : null; }
  key(indice: number) { return [...this.datos.keys()][indice] ?? null; }
  removeItem(clave: string) { this.datos.delete(clave); }
  setItem(clave: string, valor: string) { this.datos.set(clave, String(valor)); }
}

if (typeof globalThis.localStorage?.setItem !== 'function') {
  const almacenamiento = new AlmacenamientoEnMemoria();
  Object.defineProperty(globalThis, 'localStorage', { value: almacenamiento, configurable: true, writable: true });
  if (typeof window !== 'undefined') {
    Object.defineProperty(window, 'localStorage', { value: almacenamiento, configurable: true, writable: true });
  }
}
