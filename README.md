# Visor Urbano · distritotec

Visor web de las capas de **INFO_CAPAS_VISORURBANO2023** (sin DENUE), hecho con **React + Mapbox GL JS**
y publicado gratis en **GitHub Pages**.

- 41 capas en 7 categorías (sin DENUE), con nombres legibles; cada capa se carga solo al encenderla.
- distritotec enmarcado: el exterior se atenúa y el contorno brilla.
- Leyenda interactiva: clic en una categoría para ocultarla; transparencia por capa.
- Predios en 4 vistas: zonificación secundaria, altura máxima permitida, uso actual y política de ordenamiento.
- Censo 2020 por manzana con selector de indicador (población, % de 60+, escolaridad…).
- Botón 3D: inclina el mapa, muestra los edificios de Mapbox y levanta la altura máxima permitida y la población por manzana.
- Árboles como mapa de calor al alejar y como puntos por estado de salud o especie al acercar.
- Clic en el mapa → ficha con los atributos de todas las capas en ese punto.
- Mapa base Oscuro, Claro, Calles o Satélite.

> ⚠️ Los datos en `public/data/` son **de ejemplo**. Ve el paso 4 para poner los reales.

---

## 1. Crear tu token de Mapbox

1. Crea una cuenta en https://account.mapbox.com (pide tarjeta para el plan gratuito completo; sin tarjeta el límite mensual es más bajo).
2. En **Tokens → Create a token**: deja solo los permisos públicos (los que vienen marcados por defecto).
3. En **URL restrictions** agrega `https://TU_USUARIO.github.io/visor-urbano-3d/` (y `http://localhost:5173` si vas a probar en tu compu).
   Así, aunque el token sea visible en la página, nadie lo puede usar en otro sitio.
4. Copia el token (empieza con `pk.`).

Mapbox cobra por "map loads" (cada vez que alguien abre el mapa); moverse o hacer zoom no cuenta.
Para pocos usuarios entra en lo gratuito. Revisa el consumo en account.mapbox.com → Statistics.

## 2. Subirlo a GitHub

```bash
git init
git add .
git commit -m "Visor urbano distritotec con Mapbox"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/visor-urbano-3d.git
git push -u origin main
```

(Si subes los archivos desde la web, **incluye la carpeta oculta `.github`**.)

## 3. Guardar el token y publicar

1. En el repo: **Settings → Secrets and variables → Actions → New repository secret**
   - Name: `MAPBOX_TOKEN`
   - Secret: tu token `pk....`
2. **Settings → Pages → Source: "GitHub Actions"**.
3. **Actions → "Publicar en GitHub Pages" → Run workflow** (o haz cualquier `push`).
4. Queda en `https://TU_USUARIO.github.io/visor-urbano-3d/`.

El token nunca se escribe en el código: GitHub lo inyecta al compilar.

## 4. Poner tus capas reales

Con tus GeoPackages por tema (01_mapa_base.gpkg, 02_zonificacion.gpkg…) en una carpeta:

```bash
conda install -c conda-forge geopandas pyogrio     # una vez, en Miniforge
python scripts/inspeccionar_capas.py C:/ruta/shapes   # opcional: reporte de nombres, campos y tipos
python scripts/convertir_capas.py C:/ruta/shapes
git add . && git commit -m "Capas reales" && git push
```

El convertidor sigue lo que dice `public/data/capas.json`:

- toma cada capa de su **origen** real (p. ej. las 4 capas de predios salen de `ALT_MAX`; el censo, de `MZA_CENSO_2020_POB_VIV_POLIGONO_DT`);
- conserva solo los **campos** listados, con nombre legible, y descarta los demás (incluidos los datos personales de árboles);
- convierte "N/A", "-", "Nulo", "*" (confidencial INEGI) en vacío, repara acentos rotos y descarta alturas de árbol imposibles;
- reproyecta a EPSG:4326, recorta a distritotec + 500 m, simplifica 0.5 m y repara geometrías.

Al final lista las capas de origen que no encontró y las de tus GeoPackage que el visor no usa.

## 5. Ajustar capas y estilos (`public/data/capas.json`)

| Campo | Para qué |
|---|---|
| `titulo` | nombre que se ve en el panel |
| `origen` | nombre de la capa dentro de tus GeoPackage |
| `campos` | atributos que se conservan y su nombre legible en la ficha |
| `estilo.tipo` / `estilo.campo` | `categorias` o `graduado`, y el campo que colorea |
| `estilo.colores` / `estilo.orden` | colores fijos por valor y orden en la leyenda |
| `estilo.opciones` | indicadores a elegir en el panel (censo) |
| `extrusion` | campo y factor para el volumen en 3D (altura permitida, población) |
| `arboles` | mapa de calor al alejar, puntos al acercar |
| `etiquetas` | campo con el que se rotulan (colonias, curvas de nivel) |
| `contorno` | dibujar solo el borde (límite, colonias, manzanas) |
| `activas_inicio` | capas encendidas al abrir |

Después de cambiar `campos`, `numericos` u `origen`, vuelve a correr `convertir_capas.py`.

## 6. Probarlo en tu compu (opcional)

Con Node 22:

```bash
copy .env.example .env.local      # en Mac/Linux: cp .env.example .env.local
# edita .env.local y pon tu token
npm install
npm run dev                       # http://localhost:5173
```

Sin token puedes revisar las capas con un fondo vacío: `http://localhost:5173/?sinbase`.

## Estructura

```
public/data/capas.json     configuración generada del Excel
public/data/*.geojson      una capa por archivo (EPSG:4326)
src/lib/mapa.js            mapas base, capas en Mapbox, edificios 3D
src/lib/estilos.js         colores y leyenda por capa
src/components/            panel de capas, leyenda, ficha de atributos
scripts/                   inspeccionar_capas.py (reporte) y convertir_capas.py (GPKG → GeoJSON)
.github/workflows/         compilación y publicación en Pages
```
