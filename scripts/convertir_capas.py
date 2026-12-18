"""
Convierte tus capas reales (shapefile o GeoPackage, EPSG:32614) a GeoJSON
ligeros para el visor: reproyecta a EPSG:4326, recorta a distritotec + margen,
simplifica un poco y reemplaza los datos de ejemplo en public/data/.

El nombre de cada archivo (o capa del GPKG) debe coincidir con el "Nombre de la Capa"
del Excel, por ejemplo ZON_DT.shp, VIA_DT.shp, ARBOLES_DT_2019.shp …

Requisitos (en Miniforge/conda):
    conda install -c conda-forge geopandas pyogrio

Uso:
    python scripts/convertir_capas.py ruta/a/carpeta_con_shapes
    python scripts/convertir_capas.py ruta/a/capas.gpkg
    python scripts/convertir_capas.py ruta/a/carpeta --margen 800 --tolerancia 0.5
"""
import argparse
import json
import math
import warnings
from pathlib import Path

import geopandas as gpd
import numpy as np
import shapely
from shapely.geometry import box

warnings.filterwarnings("ignore")  # avisos de geopandas/shapely que no afectan la conversión

RAIZ = Path(__file__).resolve().parent.parent
DATA = RAIZ / "public" / "data"
CAPAS = DATA / "capas.json"


def fuentes(ruta: Path):
    """Devuelve {NOMBRE: (ruta, capa_gpkg_o_None)}.
    Acepta un .gpkg con varias capas o una carpeta con .gpkg (uno por tema, cada uno con varias capas), .shp o .geojson."""
    import pyogrio
    archivos = [ruta] if ruta.is_file() else [*ruta.rglob("*.gpkg"), *ruta.rglob("*.shp"), *ruta.rglob("*.geojson")]
    out = {}
    for f in archivos:
        if f.suffix.lower() == ".gpkg":
            for nombre, tipo_geom in pyogrio.list_layers(f):
                if tipo_geom is None:  # tablas sin geometría, como layer_styles de QGIS
                    continue
                if nombre.upper() in out:
                    print(f"⚠ {nombre} aparece en {out[nombre.upper()][0].name} y en {f.name}; uso la primera")
                    continue
                out[nombre.upper()] = (f, nombre)
        else:
            out.setdefault(f.stem.upper(), (f, None))
    return out


DIM = {"Point": 0, "MultiPoint": 0, "LineString": 1, "MultiLineString": 1, "LinearRing": 1, "Polygon": 2, "MultiPolygon": 2}


def limpiar(gdf):
    """Quita geometrías vacías o con coordenadas NaN/Inf y repara las inválidas.
    Devuelve (gdf, descartadas, reparadas)."""
    n0 = len(gdf)
    gdf = gdf[~gdf.geometry.isna() & ~gdf.geometry.is_empty]
    coords, idx = shapely.get_coordinates(gdf.geometry.values, return_index=True)
    malas = np.unique(idx[~np.isfinite(coords).all(axis=1)])
    if len(malas):
        gdf = gdf.drop(gdf.index[malas])
    descartadas = n0 - len(gdf)
    invalidas = ~gdf.geometry.is_valid
    reparadas = int(invalidas.sum())
    if reparadas:
        dim = max((DIM.get(t, 0) for t in gdf.geometry.geom_type.unique()), default=0)

        def arreglar(geom):
            g = shapely.make_valid(geom)
            if g.geom_type == "GeometryCollection":  # conservar solo las partes del mismo tipo que la capa
                partes = [p for p in g.geoms if DIM.get(p.geom_type, -1) == dim]
                g = shapely.unary_union(partes) if partes else None
            return g

        gdf.loc[invalidas, gdf.geometry.name] = gdf.geometry[invalidas].apply(arreglar)
        gdf = gdf[~gdf.geometry.isna() & ~gdf.geometry.is_empty]
    return gdf, descartadas, reparadas


def convertir(ruta, capa_gpkg, capa, recorte, tolerancia):
    gdf = gpd.read_file(ruta, layer=capa_gpkg) if capa_gpkg else gpd.read_file(ruta)
    if gdf.crs is None:
        gdf = gdf.set_crs(32614)  # el Excel indica SRC 32614 (UTM 14N)
    gdf = gdf.to_crs(32614)
    gdf, descartadas, reparadas = limpiar(gdf)
    gdf = gpd.clip(gdf, recorte.to_crs(32614))
    if tolerancia > 0 and capa["geometria"] != "punto":
        gdf["geometry"] = gdf.geometry.simplify(tolerancia, preserve_topology=True)
    gdf = gdf.to_crs(4326)
    for c in gdf.columns:  # fechas y otros tipos no numéricos a texto
        if c != "geometry" and not str(gdf[c].dtype).startswith(("int", "float", "bool")):
            gdf[c] = gdf[c].astype(str).replace({"None": None, "nan": None, "NaT": None, "<NA>": None})
    return gdf, descartadas, reparadas


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("origen", type=Path, help="Carpeta con .shp/.gpkg o un .gpkg con varias capas")
    ap.add_argument("--margen", type=float, default=500, help="metros extra alrededor de distritotec al recortar")
    ap.add_argument("--tolerancia", type=float, default=0.5, help="simplificación en metros (0 = no simplificar)")
    args = ap.parse_args()

    cfg = json.loads(CAPAS.read_text(encoding="utf-8"))
    lon0, lat0 = cfg["centro"]
    r = cfg.get("radio_m", 1400) + args.margen
    dlat, dlon = r / 110540, r / (111320 * math.cos(math.radians(lat0)))
    recorte = gpd.GeoSeries([box(lon0 - dlon, lat0 - dlat, lon0 + dlon, lat0 + dlat)], crs=4326)

    disponibles = fuentes(args.origen)
    hechos, faltan, errores = set(), [], []
    for cat in cfg["categorias"]:
        for capa in cat["capas"]:
            nombre = capa["nombre"]
            if nombre in hechos:
                capa["ejemplo"] = False
                continue
            src = disponibles.get(nombre.upper())
            if not src:
                faltan.append(nombre)
                continue
            ruta, capa_gpkg = src
            try:
                gdf, descartadas, reparadas = convertir(ruta, capa_gpkg, capa, recorte, args.tolerancia)
            except Exception as ex:  # noqa: BLE001
                print(f"✗ {nombre:28s} no se pudo convertir → {ex}")
                errores.append(nombre)
                continue
            destino = DATA / f"{nombre}.geojson"
            gdf.to_file(destino, driver="GeoJSON", COORDINATE_PRECISION=6)
            capa["ejemplo"] = False
            capa["objetos"] = int(len(gdf))
            notas = []
            if descartadas:
                notas.append(f"{descartadas} geometrías vacías/rotas descartadas")
            if reparadas:
                notas.append(f"{reparadas} reparadas")
            print(f"✓ {nombre:28s} {len(gdf):7d} objetos  {destino.stat().st_size/1e6:6.2f} MB" + (f"  ({', '.join(notas)})" if notas else ""))
            hechos.add(nombre)

    CAPAS.write_text(json.dumps(cfg, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"\nConvertidas {len(hechos)} capas.")
    if errores:
        print("Con error (revisa estas capas en QGIS):", ", ".join(errores))
    if faltan:
        print("Sin archivo (siguen con datos de ejemplo):", ", ".join(sorted(set(faltan))))
    grandes = [p for p in DATA.glob("*.geojson") if p.stat().st_size > 50e6]
    if grandes:
        print("⚠ GitHub no acepta archivos > 100 MB y Pages recomienda < 50 MB:", [p.name for p in grandes])


if __name__ == "__main__":
    main()
