import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { prepararEstilo } from './lib/estilos.js';
import {
  MAPAS_BASE, agregarCapa, agregarEdificios, agregarMarco, aplicarFiltro, aplicarOpacidad,
  esCapaNuestra, idCapaDeLayer, marcarSeleccion, mostrarVolumenes, ordenar, quitarCapa
} from './lib/mapa.js';
import PanelCapas from './components/PanelCapas.jsx';
import Leyenda from './components/Leyenda.jsx';
import Ficha from './components/Ficha.jsx';

const BASE = import.meta.env.BASE_URL;
const url = (p) => new URL(BASE + p, window.location.href).href;
const TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;
// ?sinbase en la URL: fondo liso (sirve para probar sin token ni internet)
const SIN_BASE = new URLSearchParams(window.location.search).has('sinbase');
const ESTILO_VACIO = { version: 8, glyphs: 'mapbox://fonts/mapbox/{fontstack}/{range}.pbf', sources: {}, layers: [{ id: 'fondo', type: 'background', paint: { 'background-color': '#111821' } }] };

export default function App() {
  const contRef = useRef(null);
  const mapRef = useRef(null);
  const datos = useRef(new Map()); // archivo -> FeatureCollection | { error }
  const estilos = useRef(new Map()); // `${id}|${campo}` -> estilo
  const firmas = useRef(new Map()); // id -> firma con la que se dibujó (para redibujar si cambia)
  const limiteRef = useRef(null);
  const estiloOK = useRef(false); // true entre 'style.load' y el siguiente cambio de mapa base
  const [cfg, setCfg] = useState(null);
  const [error, setError] = useState(null);
  const [estiloListo, setEstiloListo] = useState(0);
  const [activas, setActivas] = useState([]);
  const [cargando, setCargando] = useState(new Set());
  const [cargadas, setCargadas] = useState(0);
  const [base, setBase] = useState('oscuro');
  const [es3D, setEs3D] = useState(false);
  const [ficha, setFicha] = useState(null);
  const [panelAbierto, setPanelAbierto] = useState(window.innerWidth > 800);
  const [opacidades, setOpacidades] = useState({});
  const [ocultos, setOcultos] = useState({});
  const [campos, setCampos] = useState({});
  const refs = useRef({});
  refs.current = { base, es3D, opacidades, ocultos, campos, activas };

  const capasPorId = useMemo(() => {
    const m = new Map();
    cfg?.categorias.forEach((c) => c.capas.forEach((k) => m.set(k.id, k)));
    return m;
  }, [cfg]);

  const estiloDe = useCallback((id) => {
    const capa = capasPorId.get(id);
    const fc = datos.current.get(capa?.archivo);
    if (!capa || !fc || fc.error) return null;
    const campo = campos[id] || capa.estilo?.campo;
    const k = `${id}|${campo}`;
    if (!estilos.current.has(k)) estilos.current.set(k, prepararEstilo(capa, fc, campo));
    return estilos.current.get(k);
  }, [capasPorId, campos]);

  // 1) configuración y límite de distritotec
  useEffect(() => {
    fetch(url('data/capas.json')).then((r) => r.json()).then((c) => {
      setCfg(c); setActivas(c.activas_inicio || []);
      if (c.limite) fetch(url(c.limite)).then((r) => r.json()).then((fc) => { limiteRef.current = fc; setEstiloListo((n) => n + 1); }).catch(() => {});
    }).catch((e) => setError('No se pudo leer data/capas.json: ' + e.message));
  }, []);

  // 2) mapa
  useEffect(() => {
    if (!cfg) return;
    if (!TOKEN && !SIN_BASE) { setError('falta-token'); return; }
    mapboxgl.accessToken = TOKEN || 'sin-token';
    const map = new mapboxgl.Map({
      container: contRef.current, style: SIN_BASE ? ESTILO_VACIO : MAPAS_BASE.oscuro.url,
      center: cfg.centro, zoom: cfg.zoom || 14.3, pitch: 0, bearing: 0,
      language: 'es', antialias: true, hash: true, maxPitch: 70, attributionControl: { compact: true }
    });
    mapRef.current = map; window.__mapa = map;
    map.addControl(new mapboxgl.NavigationControl({ visualizePitch: true }), 'top-right');
    map.addControl(new mapboxgl.ScaleControl({ unit: 'metric' }), 'bottom-left');
    map.addControl(new mapboxgl.FullscreenControl(), 'top-right');
    map.on('style.load', () => {
      estiloOK.current = true;
      firmas.current.clear();
      agregarEdificios(map, refs.current.base, refs.current.es3D);
      setEstiloListo((n) => n + 1);
    });
    map.on('error', (e) => { if (String(e?.error?.status) === '401') setError('token-invalido'); });
    const capasClic = () => map.getStyle().layers.filter((l) => esCapaNuestra(l.id) && !l.id.endsWith(':etiqueta') && !l.id.endsWith(':calor')).map((l) => l.id);
    map.on('click', (e) => {
      const hits = map.queryRenderedFeatures(e.point, { layers: capasClic() });
      const vistas = new Set(), lista = [];
      for (const f of hits) {
        const id = idCapaDeLayer(f.layer.id);
        if (vistas.has(id)) continue;
        vistas.add(id); lista.push({ id, props: f.properties || {}, feature: f });
      }
      marcarSeleccion(map, lista[0]?.feature);
      setFicha(lista.length ? { lista } : null);
    });
    map.on('mousemove', (e) => {
      const capas = capasClic();
      map.getCanvas().style.cursor = capas.length && map.queryRenderedFeatures(e.point, { layers: capas }).length ? 'pointer' : '';
    });
    return () => map.remove();
  }, [cfg]);

  // 3) cargar los archivos de las capas encendidas (un archivo puede alimentar varias capas)
  useEffect(() => {
    if (!cfg) return;
    activas.forEach((id) => {
      const capa = capasPorId.get(id);
      if (!capa || datos.current.has(capa.archivo) || cargando.has(capa.archivo)) return;
      setCargando((s) => new Set(s).add(capa.archivo));
      fetch(url(capa.archivo)).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then((fc) => datos.current.set(capa.archivo, fc))
        .catch((e) => { console.warn('Capa', capa.nombre, e); datos.current.set(capa.archivo, { error: true }); })
        .finally(() => {
          setCargando((s) => { const n = new Set(s); n.delete(capa.archivo); return n; });
          setCargadas((n) => n + 1);
        });
    });
  }, [activas, cfg, capasPorId]); // eslint-disable-line react-hooks/exhaustive-deps

  // 4) sincronizar el mapa con las capas encendidas
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !estiloListo || !estiloOK.current) return;
    agregarMarco(map, limiteRef.current, base);
    for (const id of [...firmas.current.keys()]) if (!activas.includes(id)) { quitarCapa(map, id); firmas.current.delete(id); }
    for (const id of activas) {
      const capa = capasPorId.get(id);
      const fc = datos.current.get(capa?.archivo);
      const estilo = estiloDe(id);
      if (!capa || !fc || fc.error || !estilo) continue;
      const firma = `${campos[id] || ''}`;
      if (firmas.current.get(id) === firma) continue;
      quitarCapa(map, id);
      agregarCapa(map, capa, fc, estilo, { opacidad: opacidades[id] ?? 1, ocultos: ocultos[id] || [], es3D, base });
      firmas.current.set(id, firma);
    }
    ordenar(map, activas, capasPorId);
  }, [activas, cargadas, estiloListo, capasPorId, campos, estiloDe]); // eslint-disable-line react-hooks/exhaustive-deps

  // transparencia y filtros sin redibujar
  useEffect(() => {
    const map = mapRef.current; if (!map || !estiloOK.current) return;
    for (const id of firmas.current.keys()) {
      const capa = capasPorId.get(id);
      aplicarOpacidad(map, capa, opacidades[id] ?? 1);
      aplicarFiltro(map, capa, estiloDe(id), ocultos[id] || []);
    }
  }, [opacidades, ocultos, capasPorId, estiloDe]);

  const cambiarBase = (b) => {
    setBase(b);
    if (!SIN_BASE) { estiloOK.current = false; mapRef.current?.setStyle(MAPAS_BASE[b].url); } // 'style.load' vuelve a poner marco, edificios y capas
  };

  // 2D / 3D: inclina el mapa y muestra edificios + volúmenes (altura permitida, población)
  useEffect(() => {
    const map = mapRef.current; if (!map || !estiloOK.current) return;
    mostrarVolumenes(map, es3D);
    map.easeTo({ pitch: es3D ? 58 : 0, bearing: es3D ? -20 : 0, zoom: es3D ? Math.max(map.getZoom(), 15) : map.getZoom(), duration: 1000 });
  }, [es3D]);

  const alternar = useCallback((id) => setActivas((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id])), []);
  const alternarCategoria = useCallback((id, valor) => setOcultos((o) => {
    const s = new Set(o[id] || []); s.has(valor) ? s.delete(valor) : s.add(valor);
    return { ...o, [id]: [...s] };
  }), []);

  const leyendas = activas.map((id) => ({ capa: capasPorId.get(id), estilo: estiloDe(id) })).filter((x) => x.estilo && x.capa).reverse();
  const hayVolumenes = activas.some((id) => capasPorId.get(id)?.extrusion);

  return (
    <div className="app">
      <header className="barra">
        <button className="icono solo-movil" aria-label="Mostrar u ocultar capas" aria-expanded={panelAbierto} onClick={() => setPanelAbierto((v) => !v)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 3 2 8l10 5 10-5-10-5Z" /><path d="m2 16 10 5 10-5" /><path d="m2 12 10 5 10-5" /></svg>
        </button>
        <div className="marca">
          <span className="punto-marca" aria-hidden="true" />
          <h1>Visor Urbano <span>distritotec</span></h1>
        </div>
        <span className="sub">Datos urbanos del distrito · {cfg ? cfg.categorias.reduce((n, c) => n + c.capas.length, 0) : '…'} capas</span>
        <div className="grupo-botones">
          <label className="selector">
            <span className="oculto">Mapa base</span>
            <select value={base} onChange={(e) => cambiarBase(e.target.value)}>
              {Object.entries(MAPAS_BASE).map(([k, v]) => <option key={k} value={k}>{v.nombre}</option>)}
            </select>
          </label>
          <div className="toggle" role="group" aria-label="Modo de vista">
            <button className={!es3D ? 'on' : ''} aria-pressed={!es3D} onClick={() => setEs3D(false)}>2D</button>
            <button className={es3D ? 'on' : ''} aria-pressed={es3D} onClick={() => setEs3D(true)}>3D</button>
          </div>
        </div>
      </header>

      <div className="cuerpo">
        {cfg && (
          <PanelCapas cfg={cfg} activas={activas} cargando={cargando} datos={datos.current} onAlternar={alternar}
            abierto={panelAbierto} campos={campos} onCampo={(id, c) => setCampos((s) => ({ ...s, [id]: c }))} />
        )}
        <main className="lienzo">
          <div ref={contRef} className="mapa" />
          {error === 'falta-token' && (
            <div className="aviso error">
              <div>
                <strong>Falta el token de Mapbox.</strong>
                <p>En GitHub: Settings → Secrets and variables → Actions → New repository secret, con el nombre <code>MAPBOX_TOKEN</code>.<br />
                  En tu compu: crea un archivo <code>.env.local</code> con <code>VITE_MAPBOX_TOKEN=pk....</code></p>
              </div>
            </div>
          )}
          {error === 'token-invalido' && <div className="aviso-barra">Mapbox rechazó el token: revisa que sea válido y que su restricción de URL incluya este sitio.</div>}
          {error && !['falta-token', 'token-invalido'].includes(error) && <div className="aviso error">{error}</div>}
          {hayVolumenes && !es3D && (
            <button className="pista-3d" onClick={() => setEs3D(true)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" /><path d="m3 7 9 5 9-5" /><path d="M12 12v10" /></svg>
              Ver en 3D
            </button>
          )}
          <Leyenda leyendas={leyendas} es3D={es3D} opacidades={opacidades} ocultos={ocultos}
            onOpacidad={(id, v) => setOpacidades((o) => ({ ...o, [id]: v }))}
            onCategoria={alternarCategoria} onMostrarTodo={(id) => setOcultos((o) => ({ ...o, [id]: [] }))}
            onQuitar={alternar} />
          {ficha && <Ficha ficha={ficha} capasPorId={capasPorId} estiloDe={estiloDe}
            onCerrar={() => { setFicha(null); mapRef.current && marcarSeleccion(mapRef.current, null); }} />}
        </main>
      </div>
    </div>
  );
}
