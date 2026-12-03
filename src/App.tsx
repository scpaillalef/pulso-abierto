import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { ContadorFavoritos } from './components/ContadorFavoritos';
import { ConsultaPage } from './pages/ConsultaPage';
import { DetallePage } from './pages/DetallePage';
import { NoEncontradaPage } from './pages/NoEncontradaPage';

export function AppRoutes() {
  return <><a className="saltar" href="#contenido">Saltar al contenido</a>
    <header><Link to="/" className="marca"><h1>Pulso Abierto</h1></Link><p>Información clara sobre Bitcoin, Ethereum y Solana.</p><ContadorFavoritos /></header>
    <Routes><Route path="/" element={<ConsultaPage />} /><Route path="/criptomonedas/:id" element={<DetallePage />} /><Route path="*" element={<NoEncontradaPage />} /></Routes>
    <footer><p>Datos proporcionados por <a href="https://www.coingecko.com/" target="_blank" rel="noopener noreferrer">CoinGecko</a>. Precios de referencia en USD.</p></footer></>;
}

export default function App() { return <BrowserRouter><AppRoutes /></BrowserRouter>; }
