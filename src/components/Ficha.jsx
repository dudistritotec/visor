// Ficha con lo que hay bajo el clic: una sección por capa, con nombres legibles y números formateados.
const ES_CLAVE = /c[oó]digo|clave|a[ñn]o/i; // códigos postales, claves catastrales o de manzana: sin comas

function formatear(v, etiqueta) {
  if (v === null || v === undefined || v === '' || v === 'null') return null;
  if (typeof v !== 'number') return String(v);
  if (ES_CLAVE.test(etiqueta)) return String(Math.round(v));
  return v.toLocaleString('es-MX', { maximumFractionDigits: Math.abs(v) >= 100 ? 0 : 2 });
}

export default function Ficha({ ficha, capasPorId, estiloDe, onCerrar }) {
  const principal = capasPorId.get(ficha.lista[0].id);
  return (
    <div className="caja ficha" role="dialog" aria-label="Información del lugar seleccionado">
      <div className="ficha-cab">
        <div>
          <div className="ficha-capa">{ficha.lista.length === 1 ? principal?.titulo : `${ficha.lista.length} capas en este punto`}</div>
        </div>
        <button aria-label="Cerrar" onClick={onCerrar}>×</button>
      </div>
      {ficha.lista.map(({ id, props }) => {
        const capa = capasPorId.get(id);
        const estilo = estiloDe(id);
        const alias = capa?.campos || {};
        const claves = Object.keys(alias).length ? Object.keys(alias) : Object.keys(props);
        const filas = claves.map((k) => [alias[k] || k, formatear(props[k], alias[k] || k)]).filter(([, v]) => v !== null);
        const fila = estilo?.leyenda?.find((l) => l.valor === String(props[estilo.campo] ?? ''));
        const color = fila?.color || capa?.color;
        return (
          <div key={id} className="cruce">
            {ficha.lista.length > 1 && <div className="cruce-nombre"><span style={{ background: color }} />{capa?.titulo}</div>}
            {fila && ficha.lista.length === 1 && (
              <div className="ficha-valor"><span style={{ background: color }} />{fila.etiqueta}</div>
            )}
            {filas.length ? (
              <dl>
                {filas.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
            ) : <p className="vacio">Sin atributos.</p>}
          </div>
        );
      })}
    </div>
  );
}
