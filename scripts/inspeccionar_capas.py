"""
Genera un reporte de tus capas (GeoPackage, shapefile o GeoJSON) para revisar
nombres, geometrías, sistemas de coordenadas, campos y tipos de dato.

No copia geometrías ni tablas completas: solo conteos, tipos, rangos y algunos
valores de ejemplo por campo.

Uso (en Miniforge, desde la carpeta del proyecto):
    python scripts/inspeccionar_capas.py C:/ruta/carpeta_con_gpkg
    python scripts/inspeccionar_capas.py C:/ruta/un_archivo.gpkg

Crea en la carpeta actual:
    reporte_capas.md    -> para leerlo / compartirlo
    reporte_capas.json  -> el mismo contenido en formato de datos
"""
import json
import math
import sys
import warnings
from pathlib import Path

import geopandas as gpd
import pandas as pd
import pyogrio
from shapely.geometry import Point

warnings.filterwarnings("ignore")  # avisos de geopandas/shapely que no afectan el reporte

RAIZ = Path(__file__).resolve().parent.parent
CAPAS_JSON = RAIZ / "public" / "data" / "capas.json"
MAX_CATEGORIAS = 25   # campos con pocos valores distintos: se listan todos (hasta este número)
MAX_TEXTO = 60        # recorta textos largos de ejemplo


def corto(v):
    s = str(v)
    return s if len(s) <= MAX_TEXTO else s[:MAX_TEXTO] + "…"


def tamano_geojson(gdf):
    """Tamaño aproximado como GeoJSON (fechas y otros tipos se pasan a texto)."""
    if len(gdf) >= 300000:
        return None
    try:
        g = gdf.copy()
        for c in g.columns:
            if c != g.geometry.name and not pd.api.types.is_numeric_dtype(g[c]):
                g[c] = g[c].astype(str)
        return round(len(g.to_json(drop_id=True)) / 1e6, 2)
    except Exception:  # noqa: BLE001
        return None


def listar_capas(origen: Path):
    archivos = [origen] if origen.is_file() else sorted(
        [*origen.rglob("*.gpkg"), *origen.rglob("*.shp"), *origen.rglob("*.geojson")])
    for f in archivos:
        if f.suffix.lower() == ".gpkg":
            for nombre, geom in pyogrio.list_layers(f):
                yield f, nombre
        else:
            yield f, None


def resumen_campo(serie: pd.Series):
    n = len(serie)
    nulos = int(serie.isna().sum() + (serie.astype(str).str.strip() == "").sum() if serie.dtype == object else serie.isna().sum())
    info = {"tipo": str(serie.dtype), "nulos_pct": round(100 * nulos / n, 1) if n else 0}
    s = serie.dropna()
    if s.empty:
        return info
    if pd.api.types.is_numeric_dtype(s):
        info.update({"min": float(s.min()), "mediana": float(s.median()), "max": float(s.max()),
                     "distintos": int(s.nunique()), "enteros": bool((s % 1 == 0).all())})
        if info["distintos"] <= MAX_CATEGORIAS:
            info["valores"] = {str(k): int(v) for k, v in s.value_counts().sort_index().items()}
        return info
    if pd.api.types.is_datetime64_any_dtype(s):
        info.update({"min": str(s.min()), "max": str(s.max())})
        return info
    s = s.astype(str)
    d = int(s.nunique())
    info["distintos"] = d
    if d <= MAX_CATEGORIAS:
        info["valores"] = {corto(k): int(v) for k, v in s.value_counts().items()}
    else:
        info["mas_comunes"] = {corto(k): int(v) for k, v in s.value_counts().head(8).items()}
        info["ejemplos"] = [corto(x) for x in s.sample(min(3, len(s)), random_state=1)]
    # ¿texto que en realidad es número?
    num = pd.to_numeric(s.str.replace(",", "", regex=False), errors="coerce")
    if num.notna().mean() > 0.95:
        info["parece_numero"] = True
    return info


def main():
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    origen = Path(sys.argv[1])
    cfg = json.loads(CAPAS_JSON.read_text(encoding="utf-8")) if CAPAS_JSON.exists() else None
    esperadas = {c["nombre"].upper(): (cat["id"], c["geometria"]) for cat in cfg["categorias"] for c in cat["capas"]} if cfg else {}
    centro_ll = cfg["centro"] if cfg else [-100.2895, 25.6515]
    radio = (cfg or {}).get("radio_m", 1400) + 500

    reporte = {"origen": str(origen), "capas": []}
    for archivo, capa in listar_capas(origen):
        etiqueta = f"{archivo.name}:{capa}" if capa else archivo.name
        print("Revisando", etiqueta, "…")
        try:
            gdf = gpd.read_file(archivo, layer=capa) if capa else gpd.read_file(archivo)
        except Exception as ex:  # noqa: BLE001
            reporte["capas"].append({"archivo": archivo.name, "capa": capa, "error": str(ex)})
            continue
        if not isinstance(gdf, gpd.GeoDataFrame) or gdf.geometry.name not in gdf.columns:
            # tabla sin geometría (p. ej. layer_styles, donde QGIS guarda los estilos)
            if capa == "layer_styles" and "f_table_name" in gdf.columns:
                for _, fila in gdf.iterrows():
                    reporte.setdefault("estilos_qgis", []).append({
                        "archivo": archivo.name, "capa": fila.get("f_table_name"),
                        "estilo": fila.get("stylename"), "predeterminado": bool(fila.get("useasdefault"))})
            else:
                reporte.setdefault("tablas_sin_geometria", []).append(f"{archivo.name}:{capa}")
            continue
        try:
            nombre = (capa or archivo.stem)
            geom = gdf.geometry
            tipos = geom.geom_type.value_counts().to_dict()
            r = {
                "archivo": archivo.name, "capa": nombre,
                "en_excel": nombre.upper() in esperadas,
                "categoria_excel": esperadas.get(nombre.upper(), (None,))[0],
                "geometria_excel": esperadas.get(nombre.upper(), (None, None))[1],
                "objetos": int(len(gdf)),
                "crs": gdf.crs.to_string() if gdf.crs else "SIN CRS",
                "tipos_geometria": {k: int(v) for k, v in tipos.items()},
                "vacias": int(geom.is_empty.sum() + geom.isna().sum()),
                "invalidas": int((~geom[~geom.isna() & ~geom.is_empty].is_valid).sum()),
                "con_z": bool(geom.has_z.any()),
            }
            if gdf.crs and len(gdf):
                b = gdf.to_crs(4326).total_bounds
                r["bbox_4326"] = [round(float(x), 5) for x in b]
                m = gdf.to_crs(32614)
                c = gpd.GeoSeries([Point(centro_ll)], crs=4326).to_crs(32614).iloc[0]
                dentro = m.geometry.intersects(c.buffer(radio))
                r["objetos_en_distritotec"] = int(dentro.sum())
                if r["tipos_geometria"] and any("Polygon" in k for k in r["tipos_geometria"]):
                    r["area_m2_mediana"] = round(float(m.geometry.area.median()), 1)
                if any("Line" in k for k in r["tipos_geometria"]):
                    r["longitud_total_km"] = round(float(m.geometry.length.sum() / 1000), 2)
            r["tamano_mb_aprox"] = tamano_geojson(gdf)
            r["campos"] = {col: resumen_campo(gdf[col]) for col in gdf.columns if col != gdf.geometry.name}
            reporte["capas"].append(r)
        except Exception as ex:  # noqa: BLE001
            print("  ⚠ no pude analizar", etiqueta, "→", ex)
            reporte["capas"].append({"archivo": archivo.name, "capa": capa or archivo.stem, "error": str(ex)})

    encontradas = {(c.get("capa") or "").upper() for c in reporte["capas"]}
    reporte["faltan_del_excel"] = sorted(n for n in esperadas if n not in encontradas)
    reporte["no_estan_en_excel"] = sorted(c["capa"] for c in reporte["capas"] if c.get("capa") and not c.get("en_excel"))

    Path("reporte_capas.json").write_text(json.dumps(reporte, ensure_ascii=False, indent=1, default=str), encoding="utf-8")

    # versión legible
    L = [f"# Reporte de capas\n\nOrigen: `{origen}`  ·  {len(reporte['capas'])} capas\n"]
    L.append(f"**Del Excel sin encontrar:** {', '.join(reporte['faltan_del_excel']) or 'ninguna'}  ")
    L.append(f"**Encontradas que no están en el Excel:** {', '.join(reporte['no_estan_en_excel']) or 'ninguna'}\n")
    for c in reporte["capas"]:
        if "error" in c:
            L.append(f"## {c['archivo']} : {c['capa']}\nERROR al leer: {c['error']}\n"); continue
        L.append(f"## {c['capa']}  ({c['archivo']})")
        L.append(f"- Excel: {'sí, categoría ' + str(c['categoria_excel']) + ', ' + str(c['geometria_excel']) if c['en_excel'] else 'NO'}")
        L.append(f"- Objetos: {c['objetos']:,} (en distritotec + margen: {c.get('objetos_en_distritotec', 'n/d')})")
        L.append(f"- CRS: {c['crs']} · Geometrías: {c['tipos_geometria']} · vacías {c['vacias']} · inválidas {c['invalidas']}{' · con Z' if c['con_z'] else ''}")
        extra = [f"bbox {c['bbox_4326']}" if 'bbox_4326' in c else "",
                 f"área mediana {c['area_m2_mediana']} m²" if 'area_m2_mediana' in c else "",
                 f"longitud total {c['longitud_total_km']} km" if 'longitud_total_km' in c else "",
                 f"GeoJSON ≈ {c['tamano_mb_aprox']} MB sin recortar" if c.get('tamano_mb_aprox') is not None else ""]
        L.append("- " + " · ".join(x for x in extra if x))
        L.append("\n| Campo | Tipo | Nulos % | Distintos | Rango / valores |\n|---|---|---|---|---|")
        for k, f in c["campos"].items():
            if "valores" in f:
                det = ", ".join(f"{a} ({b})" for a, b in list(f["valores"].items())[:MAX_CATEGORIAS])
            elif "min" in f and "mediana" in f:
                det = f"{f['min']:g} … {f['mediana']:g} … {f['max']:g}"
            elif "min" in f:
                det = f"{f['min']} … {f['max']}"
            elif "mas_comunes" in f:
                det = "más comunes: " + ", ".join(f"{a} ({b})" for a, b in f["mas_comunes"].items())
            else:
                det = ""
            if f.get("parece_numero"):
                det = "⚠ texto que parece número · " + det
            det = det.replace("|", "/")
            L.append(f"| {k} | {f['tipo']} | {f['nulos_pct']} | {f.get('distintos', '')} | {det} |")
        L.append("")
    if reporte.get("estilos_qgis"):
        L.append("## Estilos de QGIS guardados en los GeoPackage\n")
        for e in reporte["estilos_qgis"]:
            L.append(f"- {e['archivo']} → {e['capa']} (estilo: {e['estilo']}{', predeterminado' if e['predeterminado'] else ''})")
        L.append("")
    if reporte.get("tablas_sin_geometria"):
        L.append("**Tablas sin geometría (omitidas):** " + ", ".join(reporte["tablas_sin_geometria"]) + "\n")
    Path("reporte_capas.md").write_text("\n".join(L), encoding="utf-8")
    print(f"\nListo: reporte_capas.md y reporte_capas.json ({len(reporte['capas'])} capas)")


if __name__ == "__main__":
    main()
