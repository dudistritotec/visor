// Todo lo que toca a Mapbox: mapas base, marco de distritotec, capas, 3D, calor, filtros y transparencia.

export const MAPAS_BASE = {
  oscuro: { nombre: 'Oscuro', url: 'mapbox://styles/mapbox/dark-v11', edificio: '#3b4452', mascara: '#05080d', mascaraOp: 0.55 },
  claro: { nombre: 'Claro', url: 'mapbox://styles/mapbox/light-v11', edificio: '#d5d8dd', mascara: '#1f2937', mascaraOp: 0.28 },
  calles: { nombre: 'Calles', url: 'mapbox://styles/mapbox/streets-v12', edificio: '#e0dcd4', mascara: '#1f2937', mascaraOp: 0.3 },
  satelite: { nombre: 'Satélite', url: 'mapbox://styles/mapbox/satellite-streets-v12', edificio: '#cfd3d8', mascara: '#000000', mascaraOp: 0.5 }
};

export const ID_EDIFICIOS = 'edificios-3d';
const PREFIJO = 'capa:';
const FUENTES = ['DIN Pro Medium', 'Arial Unicode MS Regular'];
const SUFIJOS = ['relleno', 'borde', 'linea', 'punto', 'calor', 'volumen', 'etiqueta'];

export const idsDeCapa = (id) => SUFIJOS.map((s) => `${PREFIJO}${id}:${s}`);
export const esCapaNuestra = (layerId) => layerId.startsWith(PREFIJO);
export const idCapaDeLayer = (layerId) => layerId.slice(PREFIJO.length).split(':')[0];

const primeraEtiqueta = (map) => map.getStyle().layers.find((l) => l.type === 'symbol' && !esCapaNuestra(l.id))?.id;
const debajoDe = (map) => (map.getLayer(ID_EDIFICIOS) ? ID_EDIFICIOS : primeraEtiqueta(map));

function anchoLinea(cfg) {
  const n = cfg.nombre;
  if (n === 'TRANS_MAS') return [2.5, 5, 9];
  if (n === 'CUERPOS_AGUA') return [1.5, 4, 8];
  if (n.startsWith('VIA')) return [1.2, 3, 6];
  if (n === 'CURVAS_NIVEL') return [0.5, 0.9, 1.4];
  if (n === 'CALLES_AMM') return [0.4, 1, 2.2];
  if (n.startsWith('TRANS_PUB')) return [1, 2, 4];
  return [0.8, 1.8, 3.5];
}

// Opacidades base de cada sub-capa; el control de transparencia las multiplica
function opacidadesBase(cfg) {
  return {
    relleno: cfg.contorno ? 0.03 : cfg.estilo ? 0.62 : 0.35,
    borde: cfg.contorno ? 0.95 : 0.55,
    linea: 0.95,
    punto: 1,
    calor: 0.85,
    volumen: 0.82,
    etiqueta: 1
  };
}

// ---------- Edificios 3D del mapa base ----------
export function agregarEdificios(map, base, visible) {
  if (map.getLayer(ID_EDIFICIOS) || !map.getSource('composite')) return;
  map.addLayer({
    id: ID_EDIFICIOS, type: 'fill-extrusion', source: 'composite', 'source-layer': 'building',
    filter: ['==', ['get', 'extrude'], 'true'], minzoom: 13,
    layout: { visibility: visible ? 'visible' : 'none' },
    paint: {
      'fill-extrusion-color': MAPAS_BASE[base].edificio,
      'fill-extrusion-height': ['interpolate', ['linear'], ['zoom'], 13, 0, 13.6, ['get', 'height']],
      'fill-extrusion-base': ['interpolate', ['linear'], ['zoom'], 13, 0, 13.6, ['get', 'min_height']],
      'fill-extrusion-opacity': 0.75
    }
  }, primeraEtiqueta(map));
}

// ---------- Marco: exterior atenuado y contorno luminoso ----------
export function agregarMarco(map, limite, base) {
  if (!limite?.features?.length || map.getSource('marco')) return;
  const huecos = [];
  for (const f of limite.features) {
    const g = f.geometry;
    if (g.type === 'Polygon') huecos.push(g.coordinates[0]);
    if (g.type === 'MultiPolygon') g.coordinates.forEach((p) => huecos.push(p[0]));
  }
  const mundo = [[-180, -85], [180, -85], [180, 85], [-180, 85], [-180, -85]];
  map.addSource('marco', { type: 'geojson', data: { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [mundo, ...huecos] } } });
  map.addSource('marco-linea', { type: 'geojson', data: limite });
  const antes = primeraEtiqueta(map);
  map.addLayer({ id: 'marco-mascara', type: 'fill', source: 'marco', paint: { 'fill-color': MAPAS_BASE[base].mascara, 'fill-opacity': MAPAS_BASE[base].mascaraOp } }, antes);
  map.addLayer({ id: 'marco-brillo', type: 'line', source: 'marco-linea', paint: { 'line-color': '#22D3EE', 'line-width': 10, 'line-blur': 8, 'line-opacity': 0.35 } }, antes);
  map.addLayer({ id: 'marco-borde', type: 'line', source: 'marco-linea', paint: { 'line-color': '#67E8F9', 'line-width': 1.6, 'line-opacity': 0.95 } }, antes);
}

// Punto representativo (centro del rectángulo envolvente del anillo exterior más grande) para etiquetar polígonos
function puntosEtiqueta(fc, campo) {
  const feats = [];
  for (const f of fc.features) {
    const v = f.properties?.[campo];
    if (v === null || v === undefined || v === '') continue;
    const g = f.geometry; if (!g) continue;
    const anillos = g.type === 'Polygon' ? [g.coordinates[0]] : g.type === 'MultiPolygon' ? g.coordinates.map((p) => p[0]) : [];
    if (!anillos.length) continue;
    const r = anillos.reduce((a, b) => (b.length > a.length ? b : a));
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const [x, y] of r) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    feats.push({ type: 'Feature', properties: { [campo]: v }, geometry: { type: 'Point', coordinates: [(x0 + x1) / 2, (y0 + y1) / 2] } });
  }
  return { type: 'FeatureCollection', features: feats };
}

// ---------- Capas de datos ----------
export function agregarCapa(map, cfg, fc, estilo, { opacidad = 1, ocultos = [], es3D = false, base = 'oscuro' } = {}) {
  const src = `${PREFIJO}${cfg.id}`;
  if (!map.getSource(src)) map.addSource(src, { type: 'geojson', data: fc });
  const [relleno, borde, linea, punto, calor, volumen, etiqueta] = idsDeCapa(cfg.id);
  const antes = debajoDe(map);
  const color = estilo.expr;
  const op = opacidadesBase(cfg);
  const oscuro = base === 'oscuro' || base === 'satelite';

  if (cfg.geometria === 'poligono') {
    map.addLayer({ id: relleno, type: 'fill', source: src, paint: { 'fill-color': color, 'fill-opacity': op.relleno * opacidad } }, antes);
    map.addLayer({ id: borde, type: 'line', source: src, paint: {
      'line-color': cfg.contorno ? color : (oscuro ? '#0b1219' : '#ffffff'),
      'line-width': cfg.contorno ? ['interpolate', ['linear'], ['zoom'], 12, 0.8, 16, 2] : ['interpolate', ['linear'], ['zoom'], 13, 0, 15, 0.6, 17, 1.2],
      'line-opacity': op.borde * opacidad } }, antes);
    if (cfg.extrusion) {
      const { campo, factor } = cfg.extrusion;
      map.addLayer({ id: volumen, type: 'fill-extrusion', source: src, layout: { visibility: es3D ? 'visible' : 'none' }, paint: {
        'fill-extrusion-color': color,
        'fill-extrusion-height': ['*', ['coalesce', ['to-number', ['get', campo]], 0], factor],
        'fill-extrusion-opacity': op.volumen * opacidad,
        'fill-extrusion-vertical-gradient': true } }, antes);
    }
  } else if (cfg.geometria === 'linea') {
    const [a, b, c] = anchoLinea(cfg);
    map.addLayer({ id: linea, type: 'line', source: src, layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': color, 'line-width': ['interpolate', ['linear'], ['zoom'], 11, a, 14, b, 17, c], 'line-opacity': op.linea * opacidad } }, antes);
  } else if (cfg.arboles) {
    // Árboles: mapa de calor al alejar, puntos al acercar
    map.addLayer({ id: calor, type: 'heatmap', source: src, maxzoom: 17, paint: {
      'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 12, 6, 15, 18, 16.5, 26],
      'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 12, 0.6, 16, 1.4],
      'heatmap-color': ['interpolate', ['linear'], ['heatmap-density'], 0, 'rgba(0,0,0,0)', 0.15, 'rgba(20,83,45,0.5)', 0.4, '#15803d', 0.7, '#4ade80', 1, '#d9f99d'],
      'heatmap-opacity': ['interpolate', ['linear'], ['zoom'], 15, op.calor * opacidad, 16.5, 0] } }, antes);
    map.addLayer({ id: punto, type: 'circle', source: src, minzoom: 14.5, paint: {
      'circle-color': cfg.estilo ? color : cfg.color,
      'circle-radius': ['interpolate', ['linear'], ['zoom'], 15, 2, 18, 6],
      'circle-stroke-color': '#052e16', 'circle-stroke-width': 0.6,
      'circle-opacity': ['interpolate', ['linear'], ['zoom'], 14.5, 0, 15.8, opacidad] } }, antes);
  } else {
    map.addLayer({ id: punto, type: 'circle', source: src, paint: {
      'circle-color': color,
      'circle-radius': ['interpolate', ['linear'], ['zoom'], 11, 2.5, 15, 5.5, 18, 9],
      'circle-stroke-color': oscuro ? '#0b1219' : '#ffffff', 'circle-stroke-width': 1.4,
      'circle-opacity': op.punto * opacidad, 'circle-stroke-opacity': opacidad } }, antes);
  }

  // Etiquetas (nombres de colonias, cotas de curvas de nivel)
  if (cfg.etiquetas) {
    const campo = cfg.etiquetas;
    const esLinea = cfg.geometria === 'linea';
    const fuenteEtiq = esLinea ? src : `${src}:etiquetas`;
    if (!esLinea && !map.getSource(fuenteEtiq)) map.addSource(fuenteEtiq, { type: 'geojson', data: puntosEtiqueta(fc, campo) });
    map.addLayer({ id: etiqueta, type: 'symbol', source: fuenteEtiq, minzoom: esLinea ? 14 : 13, layout: {
      'text-field': esLinea ? ['concat', ['to-string', ['get', campo]], ' m'] : ['get', campo],
      'text-font': FUENTES, 'text-size': esLinea ? 10 : ['interpolate', ['linear'], ['zoom'], 13, 10, 16, 14],
      'text-transform': esLinea ? 'none' : 'uppercase', 'text-letter-spacing': esLinea ? 0 : 0.08,
      'text-max-width': 8, 'symbol-placement': esLinea ? 'line' : 'point', 'text-allow-overlap': false },
      paint: { 'text-color': oscuro ? '#E2E8F0' : '#1E293B', 'text-halo-color': oscuro ? 'rgba(11,18,25,0.85)' : 'rgba(255,255,255,0.9)', 'text-halo-width': 1.4, 'text-opacity': opacidad } });
  }
  aplicarFiltro(map, cfg, estilo, ocultos);
}

export function quitarCapa(map, id) {
  for (const l of idsDeCapa(id)) if (map.getLayer(l)) map.removeLayer(l);
  for (const s of [`${PREFIJO}${id}`, `${PREFIJO}${id}:etiquetas`]) if (map.getSource(s)) map.removeSource(s);
}

// Transparencia de toda la capa (0–1)
export function aplicarOpacidad(map, cfg, opacidad) {
  const op = opacidadesBase(cfg);
  const [relleno, borde, linea, punto, calor, volumen, etiqueta] = idsDeCapa(cfg.id);
  const set = (l, p, v) => map.getLayer(l) && map.setPaintProperty(l, p, v);
  set(relleno, 'fill-opacity', op.relleno * opacidad);
  set(borde, 'line-opacity', op.borde * opacidad);
  set(linea, 'line-opacity', op.linea * opacidad);
  set(volumen, 'fill-extrusion-opacity', op.volumen * opacidad);
  set(etiqueta, 'text-opacity', opacidad);
  if (cfg.arboles) {
    set(calor, 'heatmap-opacity', ['interpolate', ['linear'], ['zoom'], 15, op.calor * opacidad, 16.5, 0]);
    set(punto, 'circle-opacity', ['interpolate', ['linear'], ['zoom'], 14.5, 0, 15.8, opacidad]);
  } else {
    set(punto, 'circle-opacity', op.punto * opacidad);
    set(punto, 'circle-stroke-opacity', opacidad);
  }
}

// Oculta las categorías que el usuario apagó en la leyenda
export function aplicarFiltro(map, cfg, estilo, ocultos = []) {
  const filtro = ocultos.length && estilo?.campo
    ? ['!', ['in', ['coalesce', ['to-string', ['get', estilo.campo]], ''], ['literal', ocultos]]]
    : null;
  for (const l of idsDeCapa(cfg.id)) {
    if (!map.getLayer(l) || l.endsWith(':etiqueta')) continue;
    map.setFilter(l, filtro);
  }
}

export function mostrarVolumenes(map, visible) {
  for (const l of map.getStyle().layers) {
    if (l.id === ID_EDIFICIOS || (esCapaNuestra(l.id) && l.id.endsWith(':volumen'))) map.setLayoutProperty(l.id, 'visibility', visible ? 'visible' : 'none');
  }
}

// La última capa encendida queda arriba; polígonos siempre debajo de líneas y puntos; etiquetas hasta arriba
export function ordenar(map, activas, capasPorId) {
  const antes = debajoDe(map);
  const grupos = [[], []];
  for (const id of activas) grupos[capasPorId.get(id)?.geometria === 'poligono' ? 0 : 1].push(id);
  for (const id of [...grupos[0], ...grupos[1]])
    for (const l of idsDeCapa(id)) {
      if (!map.getLayer(l)) continue;
      if (l.endsWith(':etiqueta')) map.moveLayer(l); else map.moveLayer(l, antes);
    }
  for (const id of activas) {
    const [, , , punto, calor] = idsDeCapa(id);
    if (map.getLayer(calor) && map.getLayer(punto)) map.moveLayer(calor, punto);
  }
  if (map.getLayer('seleccion')) map.moveLayer('seleccion');
}

// Contorno del objeto seleccionado
export function marcarSeleccion(map, feature) {
  const data = feature ? { type: 'Feature', properties: {}, geometry: feature.geometry } : { type: 'FeatureCollection', features: [] };
  if (!map.getSource('seleccion')) {
    map.addSource('seleccion', { type: 'geojson', data });
    map.addLayer({ id: 'seleccion', type: 'line', source: 'seleccion', paint: { 'line-color': '#ffffff', 'line-width': 3, 'line-opacity': 0.95 } });
    map.addLayer({ id: 'seleccion-punto', type: 'circle', source: 'seleccion', filter: ['==', ['geometry-type'], 'Point'],
      paint: { 'circle-radius': 10, 'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 2.5 } });
  } else {
    map.getSource('seleccion').setData(data);
  }
}
