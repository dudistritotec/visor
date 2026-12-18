import { useState } from 'react';

// Leyenda interactiva: un clic en una categoría la oculta o la muestra; control de transparencia por capa.
export default function Leyenda({ leyendas, es3D, opacidades, ocultos, onOpacidad, onCategoria, onMostrarTodo, onQuitar }) {
  const [abierta, setAbierta] = useState(window.innerWidth > 800);
  if (!leyendas.length) return null;
  return (
    <div className="caja leyenda">
      <button className="caja-titulo" aria-expanded={abierta} onClick={() => setAbierta(!abierta)}>
        <span>Capas activas <span className="cuenta">{leyendas.length}</span></span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" style={{ transform: abierta ? 'none' : 'rotate(180deg)' }}><path d="m6 9 6 6 6-6" /></svg>
      </button>
      {abierta && (
        <div className="leyenda-cuerpo">
          {leyendas.map(({ capa, estilo }) => {
            const op = Math.round((opacidades[capa.id] ?? 1) * 100);
            const fuera = new Set(ocultos[capa.id] || []);
            return (
              <div key={capa.id} className="ley-capa">
                <div className="ley-cab">
                  <span className="ley-nombre">{capa.titulo}</span>
                  <button className="quitar" aria-label={'Apagar ' + capa.titulo} onClick={() => onQuitar(capa.id)}>×</button>
                </div>
                {estilo.alias && estilo.leyenda.length > 1 && <div className="ley-campo">{estilo.alias}</div>}
                <div className={'ley-filas' + (estilo.leyenda.length > 8 ? ' dos-col' : '')}>
                  {estilo.leyenda.map((l) => estilo.categorias && l.valor !== undefined ? (
                    <button key={l.etiqueta} className={'sw boton' + (fuera.has(l.valor) ? ' apagado' : '')} aria-pressed={!fuera.has(l.valor)}
                      onClick={() => onCategoria(capa.id, l.valor)} title={fuera.has(l.valor) ? 'Mostrar' : 'Ocultar'}>
                      <span className="caja-color" style={{ background: l.color }} />{l.etiqueta}
                    </button>
                  ) : (
                    <div key={l.etiqueta} className="sw"><span className="caja-color" style={{ background: l.color }} />{l.etiqueta}</div>
                  ))}
                </div>
                {fuera.size > 0 && <button className="enlace" onClick={() => onMostrarTodo(capa.id)}>Mostrar todas</button>}
                {capa.extrusion && <div className="ley-nota">{es3D ? `Altura en 3D: ${capa.extrusion.etiqueta}` : 'Cambia a 3D para ver volúmenes'}</div>}
                <label className="transparencia">
                  <span>Opacidad</span>
                  <input type="range" min="0" max="100" value={op} onChange={(e) => onOpacidad(capa.id, Number(e.target.value) / 100)} />
                  <span className="valor">{op}%</span>
                </label>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
