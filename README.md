# SEGUIMIENTO BOCANNADA DEFINITIVO

Aplicación web en React + Firebase para registrar y monitorear un cultivo indoor (hidroponía recirculante y sustrato). Cubre dos salas y una carpa con dashboards, formularios de registro y filtros históricos.

## Requerimientos de entorno

1. Node.js 18+
2. Cuenta de Firebase con un proyecto y Firestore habilitado (modo producción o prueba).
3. Variables de entorno en un archivo `.env`:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

## Scripts

- `npm install` – instala dependencias.
- `npm run dev` – arranca Vite en modo desarrollo.
- `npm run build` – compila el proyecto.
- `npm run preview` – sirve la build generada.
- `npm run lint` – ejecuta ESLint sobre `src/`.

## Modelo de datos sugerido (colecciones Firestore)

- `areas`: documentos con `name`, `notes`.
- `systems`: documentos con `name`, `areaId`, `substrate` (bool).
- `readings`: `areaId`, `systemId`, `airTemp`, `airHumidity`, `ec`, `ph`, `orp`, `waterTemp?`, `createdAt`.
- `pests`: `date`, `pest`, `method`, `systemId`, `notes?`.
- `genetics`: `name`, `type` (THC/CBD/Mixta), `breeder`, `traits`, `references?`.

## Flujo funcional

- **Dashboard**: promedio de temperatura, humedad, EC y pH + últimas lecturas, totales de plagas y genéticas.
- **Parámetros ambientales**: formulario para registrar lecturas por área/sistema (aire y solución nutritiva).
- **Control preventivo**: formulario de plagas con fecha, método, plaga, sistema y notas.
- **Genéticas**: alta y listado de variedades con tipo y referencias.
- **Historial**: filtros por fecha y tipo para plagas/genéticas y tablas de resultados.

## Notas de despliegue

- Los formularios guardan en Firestore mediante el SDK modular de Firebase. Si no hay conexión o credenciales, se muestran mensajes informativos y el dashboard usa datos de muestra para evitar fallos.
- Ajustá los seeds de áreas/sistemas en `src/services/data.ts` para reflejar tu infraestructura real.
