import type { Criptomoneda } from '../types/crypto';
import { CryptoCard } from './CryptoCard';

interface Props { criptomonedas: Criptomoneda[] }

export function CryptoList({ criptomonedas }: Props) {
  return <ul className="resultados">{criptomonedas.map(cripto => <CryptoCard key={cripto.id} cripto={cripto} />)}</ul>;
}
