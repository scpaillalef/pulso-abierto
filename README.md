# Pulso Abierto

Aplicación web que consulta y muestra los precios en dólares (USD) de **Bitcoin, Ethereum y Solana** usando la API pública de [CoinGecko](https://www.coingecko.com/). Permite buscar por nombre o símbolo, ver el detalle de cada criptomoneda y marcar favoritas, que se conservan al recargar la página.

**Repositorio:** https://github.com/scpaillalef/pulso-abierto  
**Aplicación publicada:** https://pulso-abierto-ivory.vercel.app

## Tecnologías principales
- **React 19** + **TypeScript**, con **Vite** como herramienta de desarrollo y build.
- **React Router**: navegación entre el listado (`/`) y el detalle (`/criptomonedas/:id`).
- **Zustand** (con el middleware `persist`): estado global de favoritos guardado en `localStorage`.
- **Zod**: validación del formulario de búsqueda.
- **Vitest** + **Testing Library** + **user-event**: pruebas automatizadas.
- **ESLint**: análisis estático del código.
- **Vercel**: despliegue de la versión productiva.

## Requisitos
- Node.js 20 o superior y npm.

## Instalación
```bash
git clone https://github.com/scpaillalef/pulso-abierto.git
cd pulso-abierto
npm install
```

## Comandos
| Acción | Comando |
|---|---|
| Ejecutar en desarrollo (http://localhost:5173) | `npm run dev` |
| Ejecutar las pruebas | `npm run test` |
| Revisar el código con ESLint | `npm run lint` |
| Generar el build de producción (carpeta `dist/`) | `npm run build` |
| Comprobar el build localmente (http://localhost:4173) | `npm run preview` |

## Variables de entorno
El proyecto **no utiliza variables de entorno**. La API de CoinGecko es pública y no requiere clave; su dirección está definida en `src/services/cryptoService.ts`.

## Despliegue en Vercel
- Repositorio vinculado: este repositorio de GitHub (rama `main`).
- Framework detectado: **Vite**.
- Build Command: `npm run build`.
- Output Directory: `dist`.
- Install Command: `npm install`.
- `vercel.json` redirige todas las rutas a `index.html`. Así, una ruta de detalle como `/criptomonedas/bitcoin` puede abrirse directamente o recargarse sin error 404, porque la navegación la resuelve React Router en el navegador.

## Estructura
```
src/
  components/   componentes de interfaz (formulario, tarjetas, botón y etiqueta de favorito…)
  pages/        vistas: consulta, detalle y página no encontrada
  services/     acceso a la API (fetch, validación de la respuesta y transformación)
  store/        store de favoritos con Zustand + persist
  test/         configuración y pruebas de interfaz
  types/ utils/ tipos, validación, filtro y formato
```

## Mejora de mantenibilidad (Módulo 4)
- **Problema identificado:** código duplicado. El indicador «En favoritos» se construía en dos lugares (`CryptoCard.tsx` y `DetallePage.tsx`), cada uno con su propio selector del store y su propio `<span className="etiqueta">`. Un cambio en el texto o en el estilo obligaba a modificar ambos archivos.
- **Cambio realizado:** se creó `src/components/EtiquetaFavorito.tsx`, que lee el store y decide cuándo mostrar la etiqueta. `CryptoCard` y `DetallePage` ahora solo usan `<EtiquetaFavorito id={…} />`. En `DetallePage` se eliminaron el selector y la importación del store, que ya no eran necesarios.
- **Cómo se comprobó que no hubo regresiones:**
  - `npm run build` (incluye `tsc -b`) y `npm run lint` sin errores.
  - `npm run test`: 14/14 pruebas aprobadas. La prueba de favoritos ahora también verifica que la etiqueta aparece y desaparece en la página de detalle.
  - Revisión manual: marcar y desmarcar en el listado y en el detalle muestra y oculta la etiqueta igual que antes.

## Nota sobre Node 25
Node 25 trae un `localStorage` experimental incompleto que reemplaza al de jsdom durante las pruebas. Por eso, `src/test/localStorage.ts` (primer archivo de `setupFiles`) instala un almacenamiento en memoria cuando falta `setItem`. El aviso `ExperimentalWarning: localStorage is not available…` es solo informativo.

## Verificación final
- **Pruebas ejecutadas:** `npm run test` → 4 archivos, 14 pruebas aprobadas. `npm run lint` sin errores.
- **Build generado correctamente:** `npm run build` sin errores (carpeta `dist/`).
- **Preview comprobado:** `npm run preview` → carga, consulta de precios, validación del formulario, navegación listado ↔ detalle, favoritos tras recargar, vista móvil y de escritorio, sin errores en la consola.
- **Despliegue realizado:** https://pulso-abierto-ivory.vercel.app (Vercel, rama `main`, preset Vite, build `npm run build`, salida `dist`). Se comprobaron: consulta a la API, navegación al detalle, recarga de `/criptomonedas/bitcoin` sin 404, favoritos tras recargar, formulario, vista móvil y consola sin errores.
- **Fecha de verificación:** 3 de diciembre de 2026.

### Evidencias
Capturas guardadas en [`docs/evidencia`](docs/evidencia):

| Etapa | Captura |
|---|---|
| Build y preview local | [02-build-preview](docs/evidencia/02-build-preview.png) |
| Preview: validación del formulario | [03-preview-validacion](docs/evidencia/03-preview-validacion.png) |
| Preview: consulta | [04a-preview-consulta](docs/evidencia/04a-preview-consulta.png) |
| Preview: favorito en el detalle | [04b-preview-favorito-detalle](docs/evidencia/04b-preview-favorito-detalle.png) |
| Git: archivos versionados (sin `node_modules`) | [08-git-status](docs/evidencia/08-git-status.png) |
| Git: push a GitHub | [09-git-push](docs/evidencia/09-git-push.png) |
| Vercel: repositorio y preset | [10-vercel-config](docs/evidencia/10-vercel-config.png) |
| Vercel: build y directorio de salida | [11-vercel-build-settings](docs/evidencia/11-vercel-build-settings.png) |
| Vercel: despliegue a producción | [12-vercel-deploy](docs/evidencia/12-vercel-deploy.png) |
| Producción: inicio | [13-vercel-inicio](docs/evidencia/13-vercel-inicio.png) |
| Producción: consulta a la API | [14-vercel-consulta](docs/evidencia/14-vercel-consulta.png) |
| Producción: favorito en el detalle | [15-vercel-detalle-favorito](docs/evidencia/15-vercel-detalle-favorito.png) |
| Producción: recarga de la ruta de detalle (sin 404) | [16-vercel-recarga-detalle](docs/evidencia/16-vercel-recarga-detalle.png) |
| Producción: vista móvil | [17-vercel-movil](docs/evidencia/17-vercel-movil.png) |
| Producción: consola sin errores | [18-vercel-consola](docs/evidencia/18-vercel-consola.png) |
