# Ruta del Analista de Datos — Landing v2

Landing estática (HTML sin framework) servida con nginx en Dokploy:
https://rutadelanalista.academiacodium.com

La v1 (Astro + React) queda en el tag `v1.13`.

## Estructura

| Ruta | Qué es | Quién la mantiene |
|------|--------|-------------------|
| `site/` | Copia **exacta** del zip que envía Kevin | Kevin (no editar a mano) |
| `tracking/tiktok.js` | Píxel de TikTok + eventos de conversión | Nosotros |
| `docs/LEEME-PROGRAMADOR.txt` | Instrucciones originales del zip | Kevin |
| `Dockerfile` | nginx + inyección de `tiktok.js` en `index.html` | Nosotros |

## Actualizar con un zip nuevo

1. Borrar el contenido de `site/` y copiar ahí **todo** el zip (sin `LEEME-PROGRAMADOR.txt`, que va a `docs/`).
2. `git diff --stat` para revisar qué cambió.
3. Actualizar `CHANGELOG.md`, commit en `develop` y seguir el flujo develop → beta → main.

El píxel de TikTok no se pierde al reemplazar `site/` porque vive en `tracking/`.

## Píxel de TikTok

Poner el ID en `TIKTOK_PIXEL_ID` dentro de `tracking/tiktok.js`. Con el ID vacío no se carga nada.

Eventos enviados:

- `PageView` (automático al cargar)
- `Contact` — clic en cualquier botón de WhatsApp (`.js-wa`); `content_id` = el `data-cta` del botón
- `ViewContent` — clic en descargar el temario (`[data-temario-pdf]`)

Los píxeles de Meta y Google ya vienen soportados en el bloque `window.CAMPANA` de `site/index.html` (vacíos a propósito en esta versión).

## Probar en local

Con el Caddy local levantado (`ruta.test` → puerto 4321):

```bash
docker compose -f docker-compose.dev.yml up -d --build
# http://ruta.test
```

Para apagarlo: `docker compose -f docker-compose.dev.yml down`

Sin Docker (sin el píxel inyectado): `python3 -m http.server 4321 -d site`
