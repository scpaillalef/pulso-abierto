const usd = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'USD', maximumFractionDigits: 6 });
export function formatearUsd(valor: number): string { return usd.format(valor); }
