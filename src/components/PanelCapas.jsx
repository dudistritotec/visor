import { useState } from 'react';

// Íconos de trazo para cada categoría (decorativos)
const ICONOS = {
  mapa: <><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z" /><path d="M9 4v14" /><path d="M15 6v14" /></>,
  capas: <><path d="M12 3 2 8l10 5 10-5-10-5Z" /><path d="m2 16 10 5 10-5" /><path d="m2 12 10 5 10-5" /></>,
  personas: <><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><circle cx="17" cy="9" r="2.5" /><path d="M16 14c2.8 0 5 2.2 5 5" /></>,
  bus: <><rect x="4" y="3" width="16" height="14" rx="3" /><path d="M4 11h16" /><circle cx="8" cy="20" r="1.5" /><circle cx="16" cy="20" r="1.5" /></>,
  tubo: <><path d="M3 8h8a3 3 0 0 1 3 3v10" /><path d="M3 13h5a1 1 0 0 1 1 1v7" /><path d="M14 4h7" /><path d="M17.5 4v4" /></>,
  hoja: <><path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15" /><path d="M5 19 14 10" /></>,
  alerta: <><path d="M12 3 2 21h20L12 3Z" /><path d="M12 10v5" /><path d="M12 18h.01" /></>
};

export default function PanelCapas({ cfg, activas, cargando, datos, onAlternar, abierto, campos, onCampo }) {
  const [filtro, setFiltro] = useState('');
  const [cerradas, setCerradas] = useState({});
  const [info, setInfo] = useState(null);
  const f = filtro.trim().toLowerCase();

  return (
    <aside className={'panel' + (abierto ? ' abierto' : '')} aria-label="Capas">
      <label className="buscar">
        <span className="oculto">Buscar capa</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <input type="search" placeholder="Buscar capa…" value={filtro} onChange={(e) => setFiltro(e.target.value)} />
      </label>
      <div className="lista">
        {cfg.categorias.map((cat) => {
          const capas = cat.capas.filter((c) => !f || `${c.titulo} ${c.nombre} ${c.descripcion || ''}`.toLowerCase().includes(f));
          if (!capas.length) return null;
          const n = capas.filter((c) => activas.includes(c.id)).length;
          const cerrada = cerradas[cat.id] && !f;
          let grupoPrevio = null;
          return (
            <section key={cat.id} className="categoria">
              <button className="cat-titulo" aria-expanded={!cerrada} onClick={() => setCerradas((s) => ({ ...s, [cat.id]: !s[cat.id] }))}>
                <span className="cat-icono" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{ICONOS[cat.icono]}</svg>
                </span>
                <span className="cat-nombre">{cat.nombre}</span>
                {n > 0 && <span className="cuenta">{n}</span>}
                <svg className="flecha" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" style={{ transform: cerrada ? 'rotate(-90deg)' : 'none' }}><path d="m6 9 6 6 6-6" /></svg>
              </button>
              {!cerrada && capas.map((c) => {
                const on = activas.includes(c.id);
                const err = datos.get(c.archivo)?.error;
                const vacia = c.objetos === 0;
                const encabezado = c.grupo && c.grupo !== grupoPrevio ? c.grupo : null;
                grupoPrevio = c.grupo || grupoPrevio;
                return (
                  <div key={c.id}>
                    {encabezado && <div className="subgrupo">{encabezado}</div>}
                    <div className={'capa' + (on ? ' on' : '') + (vacia ? ' vacia' : '')}>
                      <label>
                        <input type="checkbox" checked={on} onChange={() => onAlternar(c.id)} />
                        <span className="muestra" style={{ background: c.color }} aria-hidden="true" />
                        <span className="nombre">
                          {c.titulo}
                          {c.nuevo && <span className="etiqueta-mini">nueva</span>}
                        </span>
                      </label>
                      {cargando.has(c.archivo) && <span className="spin" aria-label="Cargando" />}
                      {err && <span className="err" title="No se encontró el archivo">!</span>}
                      <button className="info" aria-label={'Información de ' + c.titulo} aria-expanded={info === c.id} onClick={() => setInfo(info === c.id ? null : c.id)}>i</button>
                      {on && c.estilo?.opciones && (
                        <label className="indicador">
                          <span>Indicador</span>
                          <select value={campos[c.id] || c.estilo.campo} onChange={(e) => onCampo(c.id, e.target.value)}>
                            {c.estilo.opciones.map((o) => <option key={o} value={o}>{c.campos?.[o] || o}</option>)}
                          </select>
                        </label>
                      )}
                      {info === c.id && (
                        <div className="detalle">
                          {c.descripcion && <p>{c.descripcion}</p>}
                          <dl>
                            <dt>Capa</dt><dd><code>{c.nombre}</code></dd>
                            {c.anio && <><dt>Año</dt><dd>{c.anio}</dd></>}
                            {c.objetos !== undefined && <><dt>Objetos</dt><dd>{Number(c.objetos).toLocaleString('es-MX')}</dd></>}
                            {c.fuente && <><dt>Fuente</dt><dd>{c.fuente}</dd></>}
                            {c.estilo && <><dt>Color por</dt><dd>{c.campos?.[c.estilo.campo] || c.estilo.campo}</dd></>}
                            {c.extrusion && <><dt>En 3D</dt><dd>{c.extrusion.etiqueta}</dd></>}
                          </dl>
                          {c.nota && <p className="nota">{c.nota}</p>}
                          {vacia && <p className="nota">No tiene objetos dentro de distritotec.</p>}
                          {c.ejemplo && <p className="ejemplo">Datos de ejemplo: reemplázalos con convertir_capas.py</p>}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </section>
          );
        })}
      </div>
      <p className="pie">Fuente: distrototec 2026 · ITESM</p>
    </aside>
  );
}
