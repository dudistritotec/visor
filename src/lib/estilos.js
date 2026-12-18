// Estilo de cada capa a partir de capas.json:
//  - sin estilo: un color
//  - categorias: un color por valor (con orden, prefijo y etiquetas opcionales)
//  - graduado: 5 clases por cuantiles de un campo numérico
// Devuelve la expresión de color de Mapbox, la leyenda y, para categorías, los valores filtrables.
const PALETA = ['#4C9AFF', '#F08A4B', '#3FB27F', '#E5484D', '#F2C14E', '#A78BFA', '#22D3EE', '#F472B6', '#94A3B8', '#84CC16', '#FB923C', '#2DD4BF', '#C084FC', '#FDE047'];
const RAMPA = ['#fef3c7', '#fbbf24', '#f97316', '#dc2626', '#7f1d1d'];
const GRIS = '#64748B';

const fmt = (v) => (Math.abs(v) >= 100 ? Math.round(v) : Math.round(v * 100) / 100).toLocaleString('es-MX');

export function prepararEstilo(cfg, fc, campoElegido) {
  const base = cfg.estilo;
  if (!base) return { expr: cfg.color, leyenda: [{ etiqueta: cfg.titulo, color: cfg.color }] };
  const e = { ...base, campo: campoElegido || base.campo };
  const alias = cfg.campos?.[e.campo] || e.campo;
  const crudos = fc.features.map((f) => f.properties?.[e.campo]);
  const hayNulos = crudos.some((v) => v === null || v === undefined || v === '');
  const valores = crudos.filter((v) => v !== null && v !== undefined && v !== '');
  const filaNula = hayNulos ? [{ etiqueta: e.sin_dato || 'Sin dato', color: GRIS, valor: '' }] : [];

  if (e.tipo === 'graduado') {
    const nums = valores.map(Number).filter((v) => !Number.isNaN(v)).sort((a, b) => a - b);
    const rampa = e.rampa || RAMPA;
    if (!nums.length) return { expr: GRIS, leyenda: filaNula, campo: e.campo, alias };
    const cortes = [];
    for (let i = 1; i < rampa.length; i++) {
      const v = nums[Math.floor((i * nums.length) / rampa.length)];
      if (v !== undefined && v > nums[0] && (!cortes.length || v > cortes[cortes.length - 1])) cortes.push(v);
    }
    const n = cortes.length; // reparte la rampa si hay menos clases que colores
    const colores = n === 0 ? [rampa[Math.floor(rampa.length / 2)]] : Array.from({ length: n + 1 }, (_, i) => rampa[Math.round((i * (rampa.length - 1)) / n)]);
    const paso = ['step', ['to-number', ['get', e.campo]], colores[0]];
    cortes.forEach((c, i) => paso.push(c, colores[i + 1] || colores[colores.length - 1]));
    const expr = ['case', ['==', ['typeof', ['get', e.campo]], 'number'], paso, GRIS];
    const leyenda = colores.map((c, i) => ({
      color: c,
      etiqueta: !cortes.length ? `${fmt(nums[0])} – ${fmt(nums[nums.length - 1])}`
        : i === 0 ? `menos de ${fmt(cortes[0])}`
        : i === colores.length - 1 ? `${fmt(cortes[i - 1])} o más`
        : `${fmt(cortes[i - 1])} – ${fmt(cortes[i])}`
    }));
    return { expr, leyenda: [...leyenda, ...filaNula], campo: e.campo, alias, graduado: true, rango: [nums[0], nums[nums.length - 1]] };
  }

  // categorías: primero las del orden indicado, luego el resto alfabético
  const unicos = [...new Set(valores.map(String))];
  const orden = e.orden || [];
  unicos.sort((a, b) => {
    const ia = orden.indexOf(a), ib = orden.indexOf(b);
    if (ia >= 0 || ib >= 0) return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
    return a.localeCompare(b, 'es', { numeric: true });
  });
  if (!unicos.length) return { expr: GRIS, leyenda: filaNula, campo: e.campo, alias };
  let k = 0;
  const filas = unicos.map((v) => ({
    valor: v,
    etiqueta: e.etiquetas?.[v] ?? (e.prefijo ? e.prefijo + v : v),
    color: e.colores?.[v] || PALETA[k++ % PALETA.length]
  }));
  const expr = ['match', ['to-string', ['get', e.campo]]];
  filas.forEach((f) => expr.push(f.valor, f.color));
  expr.push(hayNulos ? GRIS : cfg.color);
  return { expr, leyenda: [...filas, ...filaNula], campo: e.campo, alias, categorias: true };
}
