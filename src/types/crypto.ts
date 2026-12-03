export const CRIPTOMONEDAS = [
  { id: 'bitcoin', nombre: 'Bitcoin', simbolo: 'BTC' },
  { id: 'ethereum', nombre: 'Ethereum', simbolo: 'ETH' },
  { id: 'solana', nombre: 'Solana', simbolo: 'SOL' },
] as const;
export type CryptoId = (typeof CRIPTOMONEDAS)[number]['id'];
export interface Criptomoneda { id: CryptoId; nombre: string; simbolo: string; precioUsd: number }
export type EstadoConsulta = 'inicial' | 'carga' | 'resultado' | 'vacio' | 'error';
export function esCryptoId(id: string): id is CryptoId { return CRIPTOMONEDAS.some(c => c.id === id); }
