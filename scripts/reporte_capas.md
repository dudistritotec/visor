# Reporte de capas

Origen: `..\shapes`  ·  42 capas

**Del Excel sin encontrar:** MEDIDAS_PREDIOS, MUN_NL, MZA_DT, MZA_POB_VIV_2020_DT, PREDIOS_DT, SUBCENTRO_DT, TRANS_PUB, TRANS_PUB_DT, VIA_DT, VIA__PRI_NOM_AMM, ZON_DT  
**Encontradas que no están en el Excel:** ESTACIONAMIENTOS, MZA_CENSO_2020_POB_VIV_POLIGONO_DT, RUTAS_TRANS_PUB, RUTAS_TRANS_PUB_DT, Ríos, VIA_PRI_NOM_AMM, eje_vial, manzanas_DT, parques de bolsillo_dt, poligono_dt

## AV_DT  (01_mapa_base.gpkg)
- Excel: sí, categoría 06, poligono
- Objetos: 93 (en distritotec + margen: 88)
- CRS: EPSG:32614 · Geometrías: {'MultiPolygon': 93} · vacías 0 · inválidas 0
- bbox [-100.29781, 25.64082, -100.26898, 25.66261] · área mediana 508.1 m² · GeoJSON ≈ 0.09 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| FID_Munici | int64 | 0.0 | 2 | 2 (91), 14 (2) |
| CVE_ENT | object | 0.0 | 1 | ⚠ texto que parece número · 19 (93) |
| CVE_MUN | object | 0.0 | 3 | ⚠ texto que parece número · 039 (83), 036 (8), 026 (2) |
| NOM_MUN | object | 0.0 | 2 | Monterrey (91), Guadalupe (2) |
| Area | float64 | 0.0 | 91 | 1.5956 … 680.141 … 1.43755e+06 |
| NOM_ABREV | object | 0.0 | 2 | Mty (91), Guadalupe (2) |
| FID_AreasV | float64 | 8.6 | 80 | 1871 … 9844 … 15519 |
| Uso2019 | object | 0.0 | 4 | Camellón (57), Parque (33), Área Natural Protegida (2), Jardin (1) |
| Nombre | object | 0.0 | 25 | Nulo (64), Parque Fraccionamiento Florida 1er Sector
 (3), Parque Altavista
 (2), Nuevo Parque Ecológico La Pastora (2), Parque Ancón del Huajuco
 (2), Parque Estadio 2do Sector
 (1), Parque Estadio 1er Sector
 (1), Parque Punta del Este
 (1), Parque LTH
 (1), Parque "Tecnológico" (1), Parque de Residencial Florida
 (1), Parque calle América del Sur
 (1), Parque Roma
 (1), Parque Roma (1), Parque la Primavera (1), Parque Valle Primavera
 (1), Rotonda de Altavista
 (1), Parque Central (1), Parque Residencial Florida
 (1), Parque México
 (1), Parque Narvarte (1), Parque de bolsillo Luis Elizondo
 (1), Parque Bolsillo CDT (1), Parque de bolsillo Junco de la Vega
 (1), Parque Villa Florida (1) |
| ParqueCat | float64 | 8.6 | 5 | 2.0 (15), 3.0 (10), 4.0 (1), 8.0 (2), 9.0 (57) |
| ParqueID | object | 8.6 | 80 | más comunes: PVMe0265 (2), ANP-0006 (2), PVMe0487 (2), PVMe0299 (2), Ca-10864 (2), PVMi1427 (1), PVMi1429 (1), PVMi1476 (1) |
| area_2 | float64 | 0.0 | 91 | 0.858765 … 508.079 … 32469.2 |
| perimeter | float64 | 0.0 | 91 | 5.80048 … 174.938 … 901.531 |

## COL_DT_2023  (01_mapa_base.gpkg)
- Excel: sí, categoría 01, poligono
- Objetos: 25 (en distritotec + margen: 25)
- CRS: EPSG:32614 · Geometrías: {'MultiPolygon': 25} · vacías 0 · inválidas 0
- bbox [-100.3, 25.64065, -100.26896, 25.6626] · área mediana 104159.6 m² · GeoJSON ≈ 0.04 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| ID | float64 | 4.0 | 16 | 0.0 (3), 68.0 (1), 72.0 (1), 79.0 (3), 81.0 (1), 128.0 (2), 133.0 (1), 167.0 (1), 169.0 (2), 171.0 (2), 177.0 (1), 179.0 (1), 181.0 (1), 184.0 (1), 186.0 (1), 191.0 (2) |
| ENTIDAD | float64 | 4.0 | 2 | 0.0 (3), 19.0 (21) |
| MUNICIPIO | int64 | 0.0 | 3 | 0 (3), 19 (1), 40 (21) |
| NOMBRE | object | 0.0 | 24 | ALTAVISTA (2), BUENOS AIRES (1), VILLA FLORIDA (1), ANCON DEL HUAJUCO (1), SIN NOMBRE 35 (1), ROMA (1), MEXICO (1), SIN NOMBRE 34 (1), VALLE PRIMAVERA (1), NARVARTE (1), FRACCIONAMIENTO ESTADIO (1), LTH (1), PRIMAVERA 1ER SECTOR (1), FRACCIONAMIENTO FLORIDA (1), RESIDENCIAL FLORIDA (1), VILLA ESTADIO (1), LADRILLERA (1), PLAZA REVOLUCION (1), PRIMAVERA 3ER SECTOR (1), JARDINES DE ALTAVISTA (1), NUEVA ESPANA (1), TECNOLOGICO (1), CERRO DE LA SILLA (1), NUEVO SUR (1) |
| CLASIFICAC | float64 | 4.0 | 3 | 0.0 (3), 1.0 (20), 2.0 (1) |
| CP | float64 | 4.0 | 8 | 0.0 (3), 64700.0 (3), 64740.0 (1), 64800.0 (1), 64810.0 (4), 64820.0 (1), 64830.0 (8), 64840.0 (3) |
| OTROS_CP | object | 96.0 | 1 | ⚠ texto que parece número · 64846 (1) |
| CONTROL | float64 | 4.0 | 16 | 0.0 (3), 72.0 (1), 76.0 (1), 83.0 (3), 85.0 (1), 134.0 (2), 139.0 (1), 173.0 (1), 175.0 (2), 177.0 (2), 183.0 (1), 185.0 (1), 187.0 (1), 190.0 (1), 192.0 (1), 197.0 (2) |
| GEOMETRY1_ | object | 16.0 | 5 | 1=X+h\ (9), 1=X+h\a (7), 1=X+h\> (3), 1=X+h\d (1), 1=X+h\c> (1) |
| OID_1 | float64 | 4.0 | 16 | 0.0 (3), 68.0 (1), 72.0 (1), 79.0 (3), 81.0 (1), 128.0 (2), 133.0 (1), 167.0 (1), 169.0 (2), 171.0 (2), 177.0 (1), 179.0 (1), 181.0 (1), 184.0 (1), 186.0 (1), 191.0 (2) |
| AREA | float64 | 4.0 | 1 | 0.0 (24) |
| AREA M2 | float64 | 0.0 | 25 | 18046.541 (1), 23794.558 (1), 37110.721 (1), 40633.232 (1), 47252.435 (1), 58652.102 (1), 72227.179 (1), 80851.886 (1), 89580.15 (1), 95691.541 (1), 97319.703 (1), 103959.042 (1), 104200.232 (1), 123172.187 (1), 126856.057 (1), 132954.645 (1), 178330.074 (1), 202882.638 (1), 223407.333 (1), 294159.403 (1), 302737.182 (1), 328721.64 (1), 486208.315 (1), 512622.4 (1), 724426.732 (1) |

## eje_vial  (01_mapa_base.gpkg)
- Excel: NO
- Objetos: 209,112 (en distritotec + margen: 2829)
- CRS: EPSG:6372 · Geometrías: {'MultiLineString': 209112} · vacías 0 · inválidas 0
- bbox [-100.6393, 23.41455, -99.16939, 27.25854] · longitud total 18409.53 km · GeoJSON ≈ 71.58 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| CVEGEO | object | 0.0 | 104 | ⚠ texto que parece número · más comunes: 190390001 (41937), 190260001 (20469), 190060001 (16189), 190210001 (13516), 190460001 (13509), 190480001 (9568), 190310001 (9230), 190180001 (5828) |
| CVEVIAL | object | 0.0 | 15456 | ⚠ texto que parece número · más comunes: 00032 (391), 00028 (381), 00040 (372), 00001 (355), 00025 (354), 00022 (352), 00049 (350), 00003 (350) |
| NOMVIAL | object | 0.0 | 25165 | más comunes: Ninguno (14007), Benito Juárez (972), 5 de Mayo (647), Francisco I. Madero (599), Vicente Guerrero (554), Miguel Hidalgo y Costilla (537), Hidalgo (466), Emiliano Zapata (465) |
| TIPOVIAL | object | 0.0 | 20 | Calle (169107), Avenida (18808), Privada (10028), Callejón (3846), Andador (2514), Boulevard (1335), Carretera (815), Circuito (609), Retorno (561), Prolongación (403), Cerrada (341), Peatonal (316), Calzada (290), Circunvalació (55), Autopista (45), Periférico (20), Ampliación (11), Continuación (4), Pasaje (3), Corredor (1) |
| SENTIDO | object | 0.0 | 3 | Dos sentidos (185596), Un sentido (22759), Peatonal (757) |
| OID | int32 | 0.0 | 209112 | 1 … 104556 … 209112 |

## manzanas_DT  (01_mapa_base.gpkg)
- Excel: NO
- Objetos: 291 (en distritotec + margen: 291)
- CRS: EPSG:32614 · Geometrías: {'MultiPolygon': 291} · vacías 0 · inválidas 0
- bbox [-100.29993, 25.64058, -100.26901, 25.66258] · área mediana 6316.4 m² · GeoJSON ≈ 0.8 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| CVEGEO | object | 0.0 | 291 | más comunes: 190390001192A025 (1), 1903900012025055 (1), 190390001445A011 (1), 1903900012097024 (1), 1903900012097023 (1), 1903900012097018 (1), 1903900012097017 (1), 1903900012097029 (1) |
| POB1 | int32 | 0.0 | 122 | 0 … 48 … 415 |
| POB2 | int32 | 0.0 | 9 | -9 (1), -6 (119), 0 (130), 3 (28), 4 (7), 5 (3), 6 (1), 11 (1), 19 (1) |
| POB2_R | float64 | 0.0 | 36 | -9 … -6 … 10 |
| POB3 | int32 | 0.0 | 13 | -9 (1), -6 (118), 0 (100), 3 (26), 4 (18), 5 (7), 6 (6), 7 (6), 8 (5), 9 (1), 16 (1), 18 (1), 29 (1) |
| POB3_R | float64 | 0.0 | 55 | -9 … -6 … 20 |
| POB4 | int32 | 0.0 | 10 | -9 (1), -6 (105), 0 (139), 3 (24), 4 (13), 6 (5), 9 (1), 10 (1), 12 (1), 18 (1) |
| POB4_R | float64 | 0.0 | 35 | -9 … 0 … 10 |
| POB5 | int32 | 0.0 | 17 | -9 (1), -6 (97), 0 (92), 3 (21), 4 (20), 5 (16), 6 (13), 7 (8), 8 (6), 9 (3), 10 (5), 11 (1), 12 (4), 13 (1), 15 (1), 26 (1), 44 (1) |
| POB5_R | float64 | 0.0 | 71 | -9 … 0 … 22.2 |
| POB6 | int32 | 0.0 | 20 | -9 (1), -6 (79), 0 (89), 3 (26), 4 (22), 5 (21), 6 (13), 7 (11), 8 (4), 9 (5), 10 (5), 11 (1), 12 (4), 13 (2), 14 (1), 15 (2), 16 (1), 17 (2), 41 (1), 44 (1) |
| POB6_R | float64 | 0.0 | 79 | -9 … 0 … 20.7 |
| POB7 | int32 | 0.0 | 12 | -9 (1), -6 (112), 0 (126), 3 (22), 4 (12), 5 (6), 6 (5), 7 (1), 8 (2), 9 (2), 16 (1), 23 (1) |
| POB7_R | float64 | 0.0 | 41 | -9 … -6 … 12.9 |
| POB8 | int32 | 0.0 | 29 | -9 … 4 … 97 |
| POB8_R | float64 | 0.0 | 118 | -9 … 7.1 … 42.5 |
| POB9 | int32 | 0.0 | 14 | -9 (1), -6 (118), 0 (116), 3 (19), 4 (12), 5 (9), 6 (4), 7 (6), 8 (1), 9 (1), 10 (1), 13 (1), 15 (1), 23 (1) |
| POB9_R | float64 | 0.0 | 41 | -9 … -6 … 9.4 |
| POB10 | int32 | 0.0 | 55 | -9 … 8 … 118 |
| POB10_R | float64 | 0.0 | 170 | -9 … 16.1 … 81.4 |
| POB11 | int32 | 0.0 | 64 | -9 … 14 … 144 |
| POB11_R | float64 | 0.0 | 181 | -9 … 25.4 … 100 |
| POB12 | int32 | 0.0 | 101 | -9 … 33 … 260 |
| POB12_R | float64 | 0.0 | 175 | -9 … 67.7 … 100 |
| POB13 | int32 | 0.0 | 54 | -9 … 7 … 113 |
| POB13_R | float64 | 0.0 | 161 | -9 … 12.7 … 81.4 |
| POB14 | int32 | 0.0 | 47 | -9 … 10 … 103 |
| POB14_R | float64 | 0.0 | 149 | -9 … 20 … 50 |
| POB15 | int32 | 0.0 | 25 | -9 (1), -6 (52), 0 (54), 3 (24), 4 (26), 5 (24), 6 (26), 7 (11), 8 (15), 9 (10), 10 (6), 11 (6), 12 (7), 13 (3), 14 (5), 15 (1), 16 (2), 17 (3), 18 (3), 19 (4), 22 (3), 23 (2), 28 (1), 34 (1), 49 (1) |
| POB15_R | float64 | 0.0 | 114 | -9 … 6.9 … 28.6 |
| POB16 | int32 | 0.0 | 18 | -9 (1), -6 (74), 0 (86), 3 (33), 4 (26), 5 (24), 6 (9), 7 (7), 8 (3), 9 (6), 10 (6), 11 (4), 12 (2), 13 (2), 14 (4), 15 (1), 17 (2), 21 (1) |
| POB16_R | float64 | 0.0 | 85 | -9 … 0 … 26.7 |
| POB17 | int32 | 0.0 | 121 | -9 … 46 … 397 |
| POB17_R | float64 | 0.0 | 80 | -9 … 97.2 … 100 |
| POB18 | int32 | 0.0 | 114 | -9 … 45 … 391 |
| POB18_R | float64 | 0.0 | 95 | -9 … 95.7 … 100 |
| POB19 | int32 | 0.0 | 114 | -9 … 43 … 361 |
| POB19_R | float64 | 0.0 | 128 | -9 … 89.7 … 100 |
| POB20 | int32 | 0.0 | 111 | -9 … 42 … 338 |
| POB20_R | float64 | 0.0 | 141 | -9 … 87 … 100 |
| POB21 | int32 | 0.0 | 108 | -9 … 41 … 323 |
| POB21_R | float64 | 0.0 | 154 | -9 … 84.7 … 100 |
| POB22 | int32 | 0.0 | 90 | -9 … 31 … 283 |
| POB22_R | float64 | 0.0 | 182 | -9 … 63.6 … 100 |
| POB23 | int32 | 0.0 | 46 | -9 … 9 … 95 |
| POB23_R | float64 | 0.0 | 164 | -9 … 17.2 … 68.4 |
| POB24 | int32 | 0.0 | 37 | -9 … 7 … 78 |
| POB24_R | float64 | 0.0 | 148 | -9 … 12.6 … 55.6 |
| POB25 | int32 | 0.0 | 26 | -9 … 5 … 62 |
| POB25_R | float64 | 0.0 | 128 | -9 … 7.7 … 47.4 |
| POB26_R | float64 | 0.0 | 175 | -9 … 93.7 … 800 |
| POB27_R | float64 | 0.0 | 186 | -9 … 31.3 … 142.9 |
| POB28_R | float64 | 0.0 | 151 | -9 … 10.3 … 73.9 |
| POB29_R | float64 | 0.0 | 176 | -9 … 17.5 … 142.9 |
| POB30_R | float64 | 0.0 | 45 | -9 … 31 … 65 |
| POB31 | int32 | 0.0 | 78 | -9 … 23 … 235 |
| POB31_R | float64 | 0.0 | 146 | -9 … 48.7 … 83.3 |
| POB32 | int32 | 0.0 | 7 | -9 (1), -6 (102), 0 (173), 3 (11), 4 (2), 5 (1), 8 (1) |
| POB32_R | float64 | 0.0 | 18 | -9.0 (1), -8.0 (39), -6.0 (102), 0.0 (134), 2.4 (1), 2.6 (1), 4.8 (1), 4.9 (1), 5.2 (1), 5.6 (2), 6.3 (1), 6.4 (1), 7.0 (1), 7.7 (1), 7.9 (1), 8.3 (1), 12.5 (1), 14.3 (1) |
| POB33 | int32 | 0.0 | 11 | -9 (1), -6 (113), 0 (147), 3 (14), 4 (8), 5 (3), 6 (1), 7 (1), 8 (1), 9 (1), 13 (1) |
| POB33_R | float64 | 0.0 | 32 | -9 … -6 … 20.8 |
| POB34 | int32 | 0.0 | 7 | -9 (1), -6 (86), 0 (191), 3 (8), 4 (3), 5 (1), 11 (1) |
| POB34_R | float64 | 0.0 | 16 | -9.0 (1), -8.0 (39), -6.0 (86), 0.0 (152), 2.1 (1), 3.3 (1), 3.5 (1), 4.1 (1), 4.5 (1), 4.9 (1), 5.5 (2), 6.0 (1), 6.3 (1), 6.6 (1), 9.1 (1), 10.7 (1) |
| POB35 | int32 | 0.0 | 11 | -9 (1), -6 (100), 0 (139), 3 (19), 4 (11), 5 (13), 6 (3), 7 (2), 8 (1), 16 (1), 23 (1) |
| POB35_R | float64 | 0.0 | 44 | -9 … 0 … 27.3 |
| POB36 | int32 | 0.0 | 13 | -9 (1), -6 (101), 0 (128), 3 (28), 4 (14), 5 (5), 6 (2), 7 (5), 9 (1), 10 (3), 11 (1), 20 (1), 27 (1) |
| POB36_R | float64 | 0.0 | 52 | -9 … 0 … 25 |
| POB37 | int32 | 0.0 | 9 | -9 (1), -6 (97), 0 (172), 3 (13), 4 (2), 5 (2), 6 (2), 7 (1), 15 (1) |
| POB37_R | float64 | 0.0 | 24 | -9.0 (1), -8.0 (39), -6.0 (97), 0.0 (133), 2.3 (1), 3.5 (2), 3.6 (1), 3.7 (1), 4.1 (1), 4.2 (1), 5.1 (1), 5.5 (1), 5.6 (1), 6.0 (1), 6.4 (1), 7.1 (1), 7.4 (1), 7.8 (1), 8.8 (1), 9.1 (1), 10.5 (1), 12.5 (1), 12.8 (1), 17.6 (1) |
| POB38 | int32 | 0.0 | 20 | -9 (1), -6 (95), 0 (82), 3 (27), 4 (30), 5 (11), 6 (6), 7 (11), 8 (7), 9 (5), 10 (5), 11 (2), 12 (1), 13 (1), 14 (1), 15 (2), 16 (1), 21 (1), 38 (1), 49 (1) |
| POB38_R | float64 | 0.0 | 85 | -9 … 0 … 38.1 |
| POB39 | int32 | 0.0 | 9 | -9 (1), -6 (102), 0 (164), 3 (12), 4 (5), 5 (1), 6 (4), 7 (1), 10 (1) |
| POB39_R | float64 | 0.0 | 26 | -9 … 0 … 12.5 |
| POB40 | int32 | 0.0 | 33 | -9 … 4 … 46 |
| POB40_R | float64 | 0.0 | 125 | -9 … 12.5 … 85.7 |
| POB41 | int32 | 0.0 | 38 | -9 … 6 … 58 |
| POB41_R | float64 | 0.0 | 161 | -9 … 21.4 … 94.3 |
| POB42 | int32 | 0.0 | 52 | -9 … 12 … 93 |
| POB42_R | float64 | 0.0 | 156 | -9 … 47.4 … 100 |
| POB43 | int32 | 0.0 | 59 | -9 … 16 … 139 |
| POB43_R | float64 | 0.0 | 150 | -9 … 65.9 … 100 |
| POB44 | int32 | 0.0 | 28 | -9 … 3 … 44 |
| POB44_R | float64 | 0.0 | 126 | -9 … 9.6 … 85.7 |
| POB45 | int32 | 0.0 | 29 | -9 … 5 … 49 |
| POB45_R | float64 | 0.0 | 110 | -9 … 19 … 60 |
| POB46 | int32 | 0.0 | 20 | -9 (1), -6 (99), 0 (62), 3 (29), 4 (32), 5 (19), 6 (16), 7 (5), 8 (4), 9 (7), 10 (4), 11 (2), 12 (4), 13 (1), 14 (1), 15 (1), 16 (1), 17 (1), 22 (1), 34 (1) |
| POB46_R | float64 | 0.0 | 84 | -9 … 0 … 34.4 |
| POB47 | int32 | 0.0 | 13 | -9 (1), -6 (100), 0 (109), 3 (35), 4 (17), 5 (8), 6 (8), 7 (2), 8 (3), 9 (3), 10 (2), 12 (1), 13 (2) |
| POB47_R | float64 | 0.0 | 63 | -9 … 0 … 36.4 |
| POB48 | int32 | 0.0 | 77 | -9 … 22 … 226 |
| POB48_R | float64 | 0.0 | 75 | -9 … 96.8 … 100 |
| POB49 | int32 | 0.0 | 71 | -9 … 22 … 222 |
| POB49_R | float64 | 0.0 | 84 | -9 … 95.7 … 100 |
| POB50 | int32 | 0.0 | 72 | -9 … 21 … 205 |
| POB50_R | float64 | 0.0 | 111 | -9 … 89.7 … 100 |
| POB51 | int32 | 0.0 | 66 | -9 … 21 … 190 |
| POB51_R | float64 | 0.0 | 114 | -9 … 87.5 … 100 |
| POB52 | int32 | 0.0 | 66 | -9 … 20 … 184 |
| POB52_R | float64 | 0.0 | 114 | -9 … 85.2 … 100 |
| POB53 | int32 | 0.0 | 60 | -9 … 16 … 166 |
| POB53_R | float64 | 0.0 | 150 | -9 … 66.3 … 100 |
| POB54 | int32 | 0.0 | 31 | -9 … 6 … 63 |
| POB54_R | float64 | 0.0 | 133 | -9 … 18.8 … 70 |
| POB55 | int32 | 0.0 | 26 | -9 … 4 … 51 |
| POB55_R | float64 | 0.0 | 116 | -9 … 12.5 … 60 |
| POB56 | int32 | 0.0 | 19 | -9 (1), -6 (75), 0 (65), 3 (28), 4 (26), 5 (33), 6 (20), 7 (14), 8 (8), 9 (7), 10 (1), 11 (4), 13 (2), 14 (1), 15 (2), 16 (1), 24 (1), 28 (1), 40 (1) |
| POB56_R | float64 | 0.0 | 96 | -9 … 5.8 … 60 |
| POB57 | int32 | 0.0 | 81 | -9 … 23 … 180 |
| POB57_R | float64 | 0.0 | 147 | -9 … 48.4 … 88.9 |
| POB58 | int32 | 0.0 | 7 | -9 (1), -6 (104), 0 (180), 3 (3), 4 (1), 6 (1), 11 (1) |
| POB58_R | float64 | 0.0 | 10 | -9.0 (1), -8.0 (39), -6.0 (104), 0.0 (141), 2.5 (1), 4.8 (1), 5.0 (1), 6.8 (1), 7.1 (1), 10.0 (1) |
| POB59 | int32 | 0.0 | 9 | -9 (1), -6 (113), 0 (147), 3 (17), 4 (7), 5 (3), 8 (1), 9 (1), 16 (1) |
| POB59_R | float64 | 0.0 | 31 | -9 … -6 … 25 |
| POB60 | int32 | 0.0 | 8 | -9 (1), -6 (106), 0 (168), 3 (11), 4 (1), 5 (2), 7 (1), 8 (1) |
| POB60_R | float64 | 0.0 | 18 | -9.0 (1), -8.0 (39), -6.0 (106), 0.0 (129), 2.0 (1), 2.8 (1), 4.1 (2), 4.3 (1), 4.8 (1), 4.9 (1), 6.0 (1), 6.1 (1), 6.7 (1), 7.7 (2), 10.8 (1), 12.0 (1), 13.0 (1), 15.8 (1) |
| POB61 | int32 | 0.0 | 11 | -9 (1), -6 (101), 0 (129), 3 (27), 4 (8), 5 (11), 6 (5), 7 (4), 8 (3), 10 (1), 21 (1) |
| POB61_R | float64 | 0.0 | 50 | -9 … 0 … 21.1 |
| POB62 | int32 | 0.0 | 12 | -9 (1), -6 (95), 0 (120), 3 (31), 4 (10), 5 (15), 6 (9), 7 (6), 8 (1), 9 (1), 14 (1), 24 (1) |
| POB62_R | float64 | 0.0 | 58 | -9 … 0 … 26.7 |
| POB63 | int32 | 0.0 | 8 | -9 (1), -6 (96), 0 (172), 3 (13), 4 (6), 5 (1), 8 (1), 9 (1) |
| POB63_R | float64 | 0.0 | 25 | -9.0 (1), -8.0 (39), -6.0 (96), 0.0 (133), 3.3 (1), 3.6 (1), 3.8 (1), 4.1 (1), 4.2 (1), 4.4 (1), 5.6 (2), 5.9 (1), 6.1 (1), 6.3 (1), 6.4 (1), 6.5 (1), 6.6 (1), 6.7 (1), 7.0 (1), 8.2 (1), 8.5 (1), 9.4 (1), 10.0 (1), 12.5 (1), 17.9 (1) |
| POB64 | int32 | 0.0 | 20 | -9 (1), -6 (78), 0 (81), 3 (36), 4 (23), 5 (13), 6 (16), 7 (8), 8 (11), 9 (5), 10 (7), 11 (2), 12 (1), 13 (1), 14 (3), 15 (1), 19 (1), 20 (1), 24 (1), 48 (1) |
| POB64_R | float64 | 0.0 | 88 | -9 … 0 … 47.4 |
| POB65 | int32 | 0.0 | 9 | -9 (1), -6 (95), 0 (167), 3 (16), 4 (5), 5 (4), 6 (1), 9 (1), 13 (1) |
| POB65_R | float64 | 0.0 | 30 | -9 … 0 … 18.5 |
| POB66 | int32 | 0.0 | 39 | -9 … 4 … 72 |
| POB66_R | float64 | 0.0 | 129 | -9 … 16.4 … 100 |
| POB67 | int32 | 0.0 | 48 | -9 … 7 … 95 |
| POB67_R | float64 | 0.0 | 149 | -9 … 28.6 … 100 |
| POB68 | int32 | 0.0 | 68 | -9 … 17 … 122 |
| POB68_R | float64 | 0.0 | 138 | -9 … 69 … 100 |
| POB69 | int32 | 0.0 | 37 | -9 … 4 … 69 |
| POB69_R | float64 | 0.0 | 127 | -9 … 11.8 … 100 |
| POB70 | int32 | 0.0 | 27 | -9 … 5 … 54 |
| POB70_R | float64 | 0.0 | 113 | -9 … 18.8 … 66.7 |
| POB71 | int32 | 0.0 | 15 | -9 (1), -6 (116), 0 (79), 3 (28), 4 (19), 5 (16), 6 (10), 7 (6), 8 (4), 9 (5), 10 (3), 11 (1), 12 (1), 14 (1), 15 (1) |
| POB71_R | float64 | 0.0 | 72 | -9 … -6 … 33.3 |
| POB72 | int32 | 0.0 | 10 | -9 (1), -6 (110), 0 (126), 3 (24), 4 (18), 5 (4), 6 (4), 7 (1), 8 (2), 10 (1) |
| POB72_R | float64 | 0.0 | 45 | -9 … -6 … 27.3 |
| POB73 | int32 | 0.0 | 76 | -9 … 22 … 171 |
| POB73_R | float64 | 0.0 | 69 | -9 … 97.3 … 100 |
| POB74 | int32 | 0.0 | 74 | -9 … 22 … 169 |
| POB74_R | float64 | 0.0 | 85 | -9 … 95 … 100 |
| POB75 | int32 | 0.0 | 73 | -9 … 20 … 156 |
| POB75_R | float64 | 0.0 | 111 | -9 … 89.1 … 100 |
| POB76 | int32 | 0.0 | 74 | -9 … 20 … 148 |
| POB76_R | float64 | 0.0 | 112 | -9 … 87 … 100 |
| POB77 | int32 | 0.0 | 68 | -9 … 20 … 139 |
| POB77_R | float64 | 0.0 | 123 | -9 … 83.3 … 100 |
| POB78 | int32 | 0.0 | 55 | -9 … 15 … 117 |
| POB78_R | float64 | 0.0 | 153 | -9 … 59.3 … 100 |
| POB79 | int32 | 0.0 | 24 | -9 (1), -6 (72), 0 (56), 3 (19), 4 (12), 5 (23), 6 (21), 7 (15), 8 (15), 9 (15), 10 (7), 11 (7), 12 (4), 13 (2), 14 (7), 15 (3), 16 (1), 17 (3), 18 (2), 19 (2), 23 (1), 26 (1), 29 (1), 32 (1) |
| POB79_R | float64 | 0.0 | 124 | -9 … 9.5 … 75 |
| POB80 | int32 | 0.0 | 19 | -9 (1), -6 (77), 0 (62), 3 (33), 4 (27), 5 (18), 6 (22), 7 (8), 8 (10), 9 (9), 10 (7), 11 (3), 12 (3), 13 (3), 14 (2), 15 (2), 17 (1), 21 (2), 27 (1) |
| POB80_R | float64 | 0.0 | 101 | -9 … 4.8 … 62.5 |
| POB81 | int32 | 0.0 | 16 | -9 (1), -6 (105), 0 (75), 3 (34), 4 (25), 5 (16), 6 (12), 7 (8), 8 (6), 9 (3), 10 (1), 11 (1), 12 (1), 18 (1), 19 (1), 22 (1) |
| POB81_R | float64 | 0.0 | 81 | -9 … 0 … 50 |
| OID_1 | int32 | 0.0 | 291 | 43480 … 45906 … 47761 |

## MZA_AMM  (01_mapa_base.gpkg)
- Excel: sí, categoría 01, poligono
- Objetos: 64,673 (en distritotec + margen: 1065)
- CRS: EPSG:32614 · Geometrías: {'MultiPolygon': 64673} · vacías 0 · inválidas 0
- bbox [-100.63926, 25.34667, -99.92368, 25.99879] · área mediana 5092.8 m² · GeoJSON ≈ 39.13 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|

## parques de bolsillo_dt  (01_mapa_base.gpkg)
- Excel: NO
- Objetos: 9 (en distritotec + margen: 9)
- CRS: EPSG:32614 · Geometrías: {'MultiPolygon': 9} · vacías 0 · inválidas 0
- bbox [-100.29212, 25.64802, -100.2846, 25.65522] · área mediana 929.5 m² · GeoJSON ≈ 0.02 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| FID_Munici | int64 | 0.0 | 1 | 2 (9) |
| CVE_ENT | object | 0.0 | 1 | ⚠ texto que parece número · 19 (9) |
| CVE_MUN | object | 0.0 | 1 | ⚠ texto que parece número · 039 (9) |
| NOM_MUN | object | 0.0 | 1 | Monterrey (9) |
| Area | float64 | 0.0 | 9 | 329.1835514008999 (1), 380.82648666758905 (1), 610.0517855380166 (1), 690.1055151360342 (1), 929.8169302474707 (1), 1145.085472532679 (1), 1237.3037315905094 (1), 1762.012090989272 (1), 2093.0476578857088 (1) |
| NOM_ABREV | object | 0.0 | 1 | Mty (9) |
| FID_AreasV | float64 | 100.0 |  |  |
| Uso2019 | object | 0.0 | 1 | Parque (9) |
| Nombre | object | 0.0 | 8 | Sin nombre (2), Parque de bolsillo Dover (1), Parque Bolsillo CDT (1), Parque de bolsillo CIAP
 (1), Parque de bolsillo A6 (1), Parque de bolsillo Nodo Cultural (1), Parque de bolsillo E3 (1), Parque de bolsillo E2 (1) |
| ParqueCat | float64 | 100.0 |  |  |
| ParqueID | object | 100.0 |  |  |
| area_2 | float64 | 66.7 | 3 | 329.055419921875 (1), 650.2711181640625 (1), 1236.8236694335938 (1) |
| perimeter | float64 | 66.7 | 3 | 88.27904410607192 (1), 116.08362516356317 (1), 171.8021023747305 (1) |

## poligono_dt  (01_mapa_base.gpkg)
- Excel: NO
- Objetos: 1 (en distritotec + margen: 1)
- CRS: EPSG:4326 · Geometrías: {'MultiPolygon': 1} · vacías 0 · inválidas 0
- bbox [-100.29999, 25.64072, -100.26898, 25.6626] · área mediana 4496828.0 m² · GeoJSON ≈ 0.0 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| id | float64 | 100.0 |  |  |
| AREA | float64 | 0.0 | 1 | 4498572.463 (1) |

## Ríos  (01_mapa_base.gpkg)
- Excel: NO
- Objetos: 1,383 (en distritotec + margen: 2)
- CRS: EPSG:32614 · Geometrías: {'MultiLineString': 1383} · vacías 0 · inválidas 0
- bbox [-100.87722, 25.24012, -99.85818, 26.10377] · longitud total 1922.98 km · GeoJSON ≈ 1.99 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| osm_id | object | 0.1 | 1382 | ⚠ texto que parece número · más comunes: 1022040601 (1), 31007751 (1), 92158484 (1), 92158508 (1), 98234181 (1), 98234185 (1), 1010360576 (1), 994259472 (1) |
| code | float64 | 0.1 | 4 | 8101.0 (93), 8102.0 (832), 8103.0 (323), 8104.0 (134) |
| fclass | object | 0.1 | 4 | stream (832), canal (323), drain (134), river (93) |
| width | float64 | 0.1 | 15 | 0.0 (1289), 1.0 (16), 2.0 (16), 3.0 (6), 4.0 (10), 5.0 (9), 6.0 (6), 7.0 (2), 8.0 (2), 9.0 (3), 10.0 (14), 15.0 (2), 20.0 (5), 170.0 (1), 200.0 (1) |
| name | object | 78.3 | 108 | más comunes: Arroyo (21), Arroyo las Lajitas del Durazno (21), Arroyo San Miguel (18), Arroyo Lomas La Espía (16), Arroyo La Carbonera (11), Arroyo El Piojo (9), Arroyo Topo Chico (9), Arroyo Talaverna (8) |

## ALT_MAX  (02_zonificacion.gpkg)
- Excel: sí, categoría 02, poligono
- Objetos: 5,656 (en distritotec + margen: 5653)
- CRS: EPSG:32614 · Geometrías: {'MultiPolygon': 5656} · vacías 2 · inválidas 0
- bbox [-100.29987, 25.64072, -100.26898, 25.66253] · área mediana 220.1 m² · GeoJSON ≈ 8.93 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| LAYER | object | 0.9 | 1 | Unknown Area Type (5603) |
| AREA | float64 | 0.0 | 5640 | 0 … 220.074 … 168892 |
| PERIMETER | float64 | 0.0 | 5633 | 0 … 64.7519 … 1647.86 |
| COLONIA | object | 0.0 | 32 | más comunes: PRIMAVERA PORCIÓN DISTRITO TEC (778), ROMA (655), FRACCIONAMIENTO FLORIDA (506), TECNOLÓGICO (471), ALTAVISTA (430), FRACCIONAMIENTO ESTADIO (429), RESIDENCIAL FLORIDA (356), MÉXICO (322) |
| D_TENENCIA | object | 29.7 | 5 | Propiedad Privada (3937), Asentamiento irregular (20), Gobierno Municipal (11), Gobierno Federal (8), Gobierno Estatal (2) |
| CLAVE_LOTE | object | 1.0 | 5527 | ⚠ texto que parece número · más comunes: 7015 (22), 7031159001 (5), 7031075032 (4), 7031095008 (3), 7015001006 (3), 7031196006 (3), 7031223002 (3), 7043077001 (3) |
| USOS_ALUMT | object | 0.9 | 18 | Residencial unifamiliar (3308), nada (592), Comercio (372), Residencial unifamiliar con unidades en renta (352), Residencial multifamiliar (332), Vacíos urbanos (149), Usos mixtos (133), Servicios (100), Residencial estudiantil (49), Estacionamiento (48), En construcción (37), Parques y áreas verdes (35), Educación (30), Industria (25), Instalaciones religiosas (17), Salud (16), Instalaciones deportivas (9), Instalaciones culturales (2) |
| CALLE | object | 1.3 | 191 | más comunes: Junco de la Vega (139), Eugenio Garza Sada (122), Marsella (120), José Alvarado (116), Playa Punta del Este (88), Pirineos (87), Helechos (86), Río Pánuco (86) |
| USO_SUELO | object | 0.0 | 10 | Uso mixto (1582), Aumento de Densidad de Baja Intensidad (1317), Habitacional unifamiliar (1150), Habitacional multifamiliar (703), Multifamiliar de Baja Densidad (524), Comercio y servicios (228), Áreas verdes (90), Educativo (55), Equipamiento (4), Espacio abierto (1) |
| DESCR | object | 0.9 | 284 | más comunes: N/A (4761), - (181), Locales comerciales (47), Estética (42), Tienda de abarrotes (26), Restaurante (25), Taller automotriz (21), Restaurant (20) |
| NOMBRE | object | 1.0 | 38 | más comunes: N/A (5197), - (307), Instituto Tecnológico y de Estudios Superiores de Monterrey (26), Torres Tec (7), Plaza 8 (6), Nuevo Sur (4), Cinépolis (4), Alce (3) |
| NOM_LOCAL | object | 1.0 | 452 | más comunes: N/A (4753), - (315), Grupo Financiero Banorte (14), OXXO (12), Seven Eleven (8), Milenio (6), Clínica Roma (5), Cinemex (4) |
| NUM_EXT | float64 | 0.0 | 39 | 0 … 0 … 3544 |
| A_ESTUDIO | object | 0.9 | 1 | SI (5607) |
| USO_GRAL | object | 0.1 | 11 | Vivienda (4733), Servicios (265), Baldío (178), Comercio (149), Equipamiento (90), Usos mixtos (62), Estacionamiento (61), Bodegas (54), Áreas verdes (29), En construcción (22), Industria (10) |
| US_EST_DEF | object | 0.0 | 9 | Habitacional unifamiliar (3234), Habitacional multifamiliar (1080), Bajo impacto (672), Alto impacto (235), Subcentro urbano (200), Habitacional mixto medio (173), Equipamientos y servicios (30), Espacios abiertos (29), Corredor De Bajo Impacto (1) |
| DENSIDAD | object | 64.2 | 4 | D5 (1548), D7 (274), D12 (121), D9 (84) |
| ZONIF_PDUM | object | 0.1 | 11 | Habitacional multifamiliar (2682), Habitacional unifamiliar (1177), Bajo impacto (606), Subcentro urbano (270), Mediano impacto (255), Habitacional mixto intenso (230), Habitacional mixto ligero (150), Alto impacto (147), Zona industrial y de transicion (62), Equipamientos y servicios (44), Espacios abiertos (30) |
| ID_POL | float64 | 0.0 | 35 | 0 … 17 … 34 |
| USO_DESAGR | object | 0.1 | 26 | más comunes: Residencia unifamiliar (3487), Residencia con unidades en renta (729), Residencia multifamiliar (269), Servicios (234), Comercio (163), Residencia con servicios (142), Vacío urbano (134), Residencia con comercio (111) |
| POL_ORD | object | 0.0 | 5 | Conservación (3216), Mejoramiento Tipo A (1089), Mejoramiento Tipo C (700), Consolidación (442), Mejoramiento Tipo B (208) |
| ALTURA | object | 0.0 | 5 | 3 pisos (3008), 5 pisos (1445), 7 pisos (676), 10 pisos (290), 25 pisos (235) |
| CORREDOR_D | float64 | 87.9 | 1 | 0.0 (683) |
| CORR_BAJO_ | float64 | 87.9 | 1 | 0.0 (683) |
| CORR_BAJO1 | object | 87.9 | 11 | JUNCO DE LA VEGA (106), RÍO PÁNUCO (91), LUIS ELIZONDO (89), RICARDO COVARRUBIAS (87), JOSÉ ALVARADO (78), AV. DEL ESTADO (59), PARICUTÍN (45), PALESTINA (39), DOVER (35), RÍO AGUANAVAL (31), 2 DE ABRIL (22) |
| ZonifSec | object | 0.0 | 7 | Habitacional unifamiliar (3185), Mejoramiento Tipo A (1082), Mejoramiento Tipo C (689), Consolidación (441), Mejoramiento Tipo B (207), Espacios abiertos (31), Equipamientos y servicios (20) |

## DENS_CONS  (02_zonificacion.gpkg)
- Excel: sí, categoría 02, poligono
- Objetos: 6 (en distritotec + margen: 6)
- CRS: EPSG:32614 · Geometrías: {'MultiPolygon': 6} · vacías 0 · inválidas 0
- bbox [-100.2996, 25.64066, -100.27528, 25.66202] · área mediana 212279.3 m² · GeoJSON ≈ 0.02 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| id | int64 | 0.0 | 6 | 1 (1), 2 (1), 3 (1), 4 (1), 5 (1), 6 (1) |
| Densidad | object | 0.0 | 1 | D3 (6) |

## VIA_ESTRATEGIA  (02_zonificacion.gpkg)
- Excel: sí, categoría 02, linea
- Objetos: 38 (en distritotec + margen: 35)
- CRS: EPSG:32614 · Geometrías: {'MultiLineString': 38} · vacías 0 · inválidas 3
- bbox [-inf, -inf, inf, inf] · longitud total 26.21 km · GeoJSON ≈ 0.05 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| Id | int32 | 0.0 | 1 | 0 (38) |
| NOM_VIAL | object | 57.9 | 14 | JUNCO DE LA VEGA (3), RÍO PÁNUCO (1), PALESTINA (1), PIRINEOS (1), AV. DEL ESTADO (1), 2 DE ABRIL (1), LUIS ELIZONDO (1), EUGENIO GARZA SADA (1), JOSÉ ALVARADO (1), JESÚS CANTÚ LEAL (1), REVOLUCIÓN (1), CLAVELES (1), FERNANDO GARCÍA ROEL (1), RICARDO COVARRUBIAS (1) |
| ESTRATEGIA | object | 0.0 | 6 | Solución peatonal (13), Calle completa (10), Calle de trafico calmado (7), Solución vial - peatonal (4), Avenida principal (2), Ampliación de puente (2) |
| LONG | float64 | 7.9 | 34 | 0 … 0.566638 … 2.90687 |

## MZA_CENSO_2020_POB_VIV_POLIGONO_DT  (03_POB_VIV.gpkg)
- Excel: NO
- Objetos: 300 (en distritotec + margen: 300)
- CRS: PROJCS["MEXICO_ITRF_2008_LCC",GEOGCS["ITRF2008",DATUM["International_Terrestrial_Reference_Frame_2008",SPHEROID["GRS 1980",6378137,298.257222101],AUTHORITY["EPSG","1061"]],PRIMEM["Greenwich",0],UNIT["Degree",0.0174532925199433],AUTHORITY["EPSG","8999"]],PROJECTION["Lambert_Conformal_Conic_2SP"],PARAMETER["latitude_of_origin",12],PARAMETER["central_meridian",-102],PARAMETER["standard_parallel_1",17.5],PARAMETER["standard_parallel_2",29.5],PARAMETER["false_easting",2500000],PARAMETER["false_northing",0],UNIT["metre",1,AUTHORITY["EPSG","9001"]],AXIS["Easting",EAST],AXIS["Northing",NORTH]] · Geometrías: {'MultiPolygon': 300} · vacías 0 · inválidas 0
- bbox [-100.29993, 25.64071, -100.269, 25.66257] · área mediana 6316.9 m² · GeoJSON ≈ 0.82 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| CVEGEO | object | 0.0 | 300 | más comunes: 190390001192A019 (1), 190390001178A032 (1), 1903900012082042 (1), 1903900012006009 (1), 1903900012025018 (1), 1903900012025006 (1), 1903900014661015 (1), 190390001445A008 (1) |
| CVE_ENT | object | 0.0 | 1 | ⚠ texto que parece número · 19 (300) |
| NOM_ENT | object | 0.0 | 1 | Nuevo León (300) |
| CVE_MUN | object | 0.0 | 1 | ⚠ texto que parece número · 039 (300) |
| NOM_MUN | object | 0.0 | 1 | Monterrey (300) |
| CVE_LOC | object | 0.0 | 1 | ⚠ texto que parece número · 0001 (300) |
| NOM_LOC | object | 0.0 | 1 | Monterrey (300) |
| CVE_AGEB | object | 0.0 | 14 | 2025 (56), 4661 (44), 2097 (32), 1934 (31), 2006 (30), 210A (30), 2082 (29), 192A (22), 445A (13), 2010 (9), 178A (1), 4731 (1), 1760 (1), 1915 (1) |
| CVE_MZA | object | 0.0 | 68 | ⚠ texto que parece número · más comunes: 002 (10), 005 (10), 006 (10), 009 (9), 007 (9), 003 (9), 011 (9), 008 (9) |
| AMBITO | object | 0.0 | 1 | Urbana (300) |
| TIPOMZA | int32 | 0.0 | 3 | 1 (1), 3 (20), 4 (279) |
| POBTOT | object | 0.0 | 148 | ⚠ texto que parece número · más comunes: 0 (40), 52 (7), 42 (5), 46 (5), 29 (4), 62 (4), 86 (4), 56 (4) |
| POBFEM | object | 0.0 | 99 | ⚠ texto que parece número · más comunes: 0 (40), 24 (8), 25 (8), 35 (7), 27 (7), 17 (7), 22 (7), 40 (6) |
| PPOBFEM | object | 0.0 | 202 | ⚠ texto que parece número · más comunes: 0.00 (40), 50 (14), 55.56 (7), * (5), 47.37 (4), 47.83 (3), 46.15 (3), 44.44 (3) |
| POBMAS | object | 0.0 | 102 | ⚠ texto que parece número · más comunes: 0 (40), 20 (12), 19 (10), 30 (8), 24 (7), 22 (7), 53 (7), * (6) |
| PPOMAS | object | 0.0 | 202 | ⚠ texto que parece número · más comunes: 0.00 (40), 50 (14), 44.44 (7), * (5), 52.63 (4), 52.17 (3), 53.85 (3), 55.56 (3) |
| POB0_14 | object | 0.0 | 29 | más comunes: 0 (58), * (45), 5 (27), 6 (20), 4 (18), 3 (17), 9 (13), 7 (13) |
| POB0_14_P | object | 0.0 | 173 | ⚠ texto que parece número · más comunes: 0.00 (58), * (12), 9.09 (5), 11.11 (5), 10 (5), 7.41 (4), 7.14 (4), 11.9 (3) |
| P15A29A | object | 0.0 | 76 | ⚠ texto que parece número · más comunes: 0 (42), * (14), 16 (11), 11 (10), 19 (10), 15 (9), 17 (9), 8 (9) |
| P15A29A_P | object | 0.0 | 215 | ⚠ texto que parece número · más comunes: 0 (42), 25 (5), * (5), 37.5 (4), 22.22 (4), 33.33 (4), 16.67 (4), 18.18 (3) |
| P30A59A | object | 0.0 | 75 | ⚠ texto que parece número · más comunes: 0 (42), 19 (12), 14 (11), 20 (11), 21 (9), 16 (9), 23 (8), * (8) |
| P30A59A_P | object | 0.0 | 209 | ⚠ texto que parece número · más comunes: 0.00 (42), 33.33 (8), * (5), 50 (4), 41.18 (3), 46.67 (3), 36.36 (3), 40 (3) |
| P_60YMAS | object | 0.0 | 61 | más comunes: 0 (42), * (15), 6 (11), 7 (11), 11 (10), 9 (10), 13 (10), 20 (9) |
| P_60YMAS_P | object | 0.0 | 218 | ⚠ texto que parece número · más comunes: 0.00 (42), * (6), 23.08 (5), 20 (3), 28.57 (3), 26.67 (3), 16.67 (3), 33.33 (3) |
| P_CD_T | object | 0.0 | 24 | * (83), 0 (68), 3 (29), 4 (28), 5 (26), 6 (14), 7 (9), 9 (7), 8 (7), 11 (6), 10 (4), 12 (3), 14 (3), 16 (2), 17 (2), 28 (1), 26 (1), 25 (1), 21 (1), 15 (1), 19 (1), 13 (1), 75 (1), 30 (1) |
| P_CD_P | object | 0.0 | 157 | más comunes: 0.00 (68), * (26), 8.33 (4), 4.88 (4), 4 (3), 6.52 (3), 4.84 (3), 3.53 (3) |
| GRAPROES | object | 0.0 | 191 | ⚠ texto que parece número · más comunes: 0.00 (40), * (5), 14.42 (3), 14.98 (3), 14.85 (3), 15.4 (3), 13.46 (3), 15.6 (3) |
| GRAPROES_F | object | 0.0 | 195 | ⚠ texto que parece número · más comunes: 0.00 (40), 14 (5), * (5), 15 (4), 14.82 (4), 13.63 (3), 13.5 (3), 13.92 (3) |
| GRAPROES_M | object | 0.0 | 189 | ⚠ texto que parece número · más comunes: 0.00 (40), 15.44 (5), * (5), 14.95 (4), 14.58 (4), 14.88 (3), 15.02 (3), 14.32 (3) |
| VIVTOT | object | 0.0 | 90 | ⚠ texto que parece número · más comunes: 0 (40), 21 (13), 24 (11), 19 (9), 18 (9), 31 (9), 16 (8), 15 (7) |
| VIVPAR | object | 0.0 | 89 | ⚠ texto que parece número · más comunes: 0 (40), 21 (12), 24 (11), 15 (8), 31 (8), 19 (8), 18 (8), 16 (7) |
| VIVPAR_P | object | 0.0 | 18 | ⚠ texto que parece número · 100 (239), 0 (40), * (5), 94.44 (2), 96.77 (1), 95.24 (1), 94.74 (1), 99.52 (1), 97.06 (1), 98.51 (1), 97.62 (1), 93.75 (1), 98 (1), 99.24 (1), 88.89 (1), 97.3 (1), 98.8 (1), 98.33 (1) |
| TVIPAHAB | object | 0.0 | 84 | ⚠ texto que parece número · más comunes: 0 (40), 16 (11), 18 (11), 23 (10), 17 (9), 24 (9), 27 (8), 31 (8) |
| TVIPAHAB_P | object | 0.0 | 130 | ⚠ texto que parece número · más comunes: 100 (56), 0.00 (40), 75 (8), 93.33 (8), 85.71 (6), 92.86 (6), * (5), 94.12 (5) |
| VIVNOHAB | object | 0.0 | 23 | * (103), 0 (96), 3 (32), 4 (13), 5 (10), 7 (9), 9 (7), 12 (4), 6 (4), 8 (3), 11 (3), 21 (3), 10 (2), 15 (2), 22 (1), 66 (1), 33 (1), 26 (1), 28 (1), 18 (1), 35 (1), 13 (1), 23 (1) |
| VIVNOHAB_P | object | 0.0 | 125 | ⚠ texto que parece número · más comunes: 0.00 (96), * (10), 25 (8), 6.67 (8), 14.29 (6), 7.14 (6), 5.88 (5), 5.26 (5) |
| PROM_OCUP | object | 0.0 | 137 | ⚠ texto que parece número · más comunes: 0.00 (40), 3 (8), 2.5 (8), 2.53 (6), * (5), 2.63 (5), 2.81 (5), 2 (5) |
| PRO_OCUP_C | object | 0.0 | 59 | ⚠ texto que parece número · más comunes: 0.00 (40), 0.61 (15), 0.59 (14), 0.52 (13), 0.57 (12), 0.58 (11), 0.6 (11), 0.51 (10) |
| V3MASOCU | object | 0.0 | 4 | 0 (275), * (23), 5 (1), 3 (1) |
| V3MASOCU_P | object | 0.0 | 16 | ⚠ texto que parece número · 0.00 (275), * (10), 8.33 (2), 5.26 (1), 2.67 (1), 3.08 (1), 0.81 (1), 2.33 (1), 2.86 (1), 2.44 (1), 0.65 (1), 6.67 (1), 0.55 (1), 0.93 (1), 0.27 (1), 0.46 (1) |
| VPH_PIDT | object | 0.0 | 86 | ⚠ texto que parece número · más comunes: 0 (40), 16 (12), 18 (11), 23 (10), 24 (9), 17 (8), 27 (8), 31 (7) |
| VPH_PIDT_P | object | 0.0 | 18 | ⚠ texto que parece número · 100 (239), 0.00 (40), * (5), 98.78 (2), 99.47 (1), 90 (1), 88.89 (1), 93.33 (1), 92.86 (1), 99.53 (1), 98.11 (1), 96.08 (1), 97.22 (1), 96.77 (1), 97.56 (1), 94.12 (1), 99.87 (1), 99.79 (1) |
| VPH_C_EL | object | 0.0 | 85 | ⚠ texto que parece número · más comunes: 0 (40), 16 (11), 18 (11), 23 (10), 24 (9), 17 (9), 31 (8), 27 (8) |
| VPH_C_EL_P | object | 0.0 | 3 | ⚠ texto que parece número · 100 (255), 0.00 (40), * (5) |
| VPH_EXSA | object | 0.0 | 85 | ⚠ texto que parece número · más comunes: 0 (40), 16 (11), 18 (11), 23 (10), 24 (9), 17 (9), 31 (8), 27 (8) |
| VPH_EXSA_P | object | 0.0 | 5 | ⚠ texto que parece número · 100 (253), 0.00 (40), * (5), 98.41 (1), 99.6 (1) |
| VPH_DREN | object | 0.0 | 85 | ⚠ texto que parece número · más comunes: 0 (40), 16 (11), 18 (11), 23 (10), 24 (9), 17 (9), 31 (8), 27 (8) |
| VPH_DREN_P | object | 0.0 | 4 | ⚠ texto que parece número · 100 (254), 0.00 (40), * (5), 97.56 (1) |
| RECUCALL_C | object | 0.0 | 3 | ⚠ texto que parece número · 1 (279), 7 (13), 2 (8) |
| RAMPAS_C | object | 0.0 | 4 | ⚠ texto que parece número · 3 (232), 2 (50), 7 (13), 1 (5) |
| PASOPEAT_C | object | 0.0 | 4 | ⚠ texto que parece número · 3 (135), 2 (106), 1 (46), 7 (13) |
| BANQUETA_C | object | 0.0 | 4 | ⚠ texto que parece número · 1 (244), 2 (42), 7 (13), 3 (1) |
| GUARNICI_C | object | 0.0 | 4 | ⚠ texto que parece número · 1 (242), 2 (42), 7 (13), 3 (3) |
| CICLOVIA_C | object | 0.0 | 3 | ⚠ texto que parece número · 3 (286), 7 (13), 2 (1) |
| CICLOCAR_C | object | 0.0 | 3 | ⚠ texto que parece número · 3 (272), 2 (15), 7 (13) |
| ALUMPUB_C | object | 0.0 | 4 | ⚠ texto que parece número · 2 (225), 1 (42), 3 (20), 7 (13) |
| LETRERO_C | object | 0.0 | 4 | ⚠ texto que parece número · 2 (194), 3 (60), 1 (33), 7 (13) |
| TELPUB_C | object | 0.0 | 3 | ⚠ texto que parece número · 3 (255), 2 (32), 7 (13) |
| ARBOLES_C | object | 0.0 | 4 | ⚠ texto que parece número · 2 (150), 1 (126), 7 (13), 3 (11) |
| SEMAPEAT_C | object | 0.0 | 4 | ⚠ texto que parece número · 3 (259), 2 (27), 7 (13), 1 (1) |
| SEMAAUDI_C | object | 0.0 | 3 | ⚠ texto que parece número · 3 (285), 7 (13), 2 (2) |
| PARATRAN_C | object | 0.0 | 3 | ⚠ texto que parece número · 3 (257), 2 (30), 7 (13) |
| ESTABICI_C | object | 0.0 | 3 | ⚠ texto que parece número · 3 (281), 7 (13), 2 (6) |
| DRENAJEP_C | object | 0.0 | 4 | ⚠ texto que parece número · 3 (266), 2 (19), 7 (13), 1 (2) |
| TRANSCOL_C | object | 0.0 | 4 | ⚠ texto que parece número · 3 (193), 2 (93), 7 (13), 1 (1) |
| ACESOPER_C | object | 0.0 | 4 | ⚠ texto que parece número · 3 (273), 7 (13), 2 (11), 1 (3) |
| ACESOAUT_C | object | 0.0 | 4 | ⚠ texto que parece número · 3 (265), 2 (19), 7 (13), 1 (3) |
| PUESSEMI_C | object | 0.0 | 4 | ⚠ texto que parece número · 3 (271), 2 (15), 7 (13), 1 (1) |
| PUESAMBU_C | object | 0.0 | 3 | ⚠ texto que parece número · 3 (271), 2 (16), 7 (13) |
| RECUCALL_D | object | 0.0 | 3 | Todas las vialidades (279), Conjunto habitacional (13), Alguna vialidad (8) |
| RAMPAS_D | object | 0.0 | 4 | Ninguna vialidad (232), Alguna vialidad (50), Conjunto habitacional (13), Todas las vialidades (5) |
| PASOPEAT_D | object | 0.0 | 4 | Ninguna vialidad (135), Alguna vialidad (106), Todas las vialidades (46), Conjunto habitacional (13) |
| BANQUETA_D | object | 0.0 | 4 | Todas las vialidades (244), Alguna vialidad (42), Conjunto habitacional (13), Ninguna vialidad (1) |
| GUARNICI_D | object | 0.0 | 4 | Todas las vialidades (242), Alguna vialidad (42), Conjunto habitacional (13), Ninguna vialidad (3) |
| CICLOVIA_D | object | 0.0 | 3 | Ninguna vialidad (286), Conjunto habitacional (13), Alguna vialidad (1) |
| CICLOCAR_D | object | 0.0 | 3 | Ninguna vialidad (272), Alguna vialidad (15), Conjunto habitacional (13) |
| ALUMPUB_D | object | 0.0 | 4 | Alguna vialidad (225), Todas las vialidades (42), Ninguna vialidad (20), Conjunto habitacional (13) |
| LETRERO_D | object | 0.0 | 4 | Alguna vialidad (194), Ninguna vialidad (60), Todas las vialidades (33), Conjunto habitacional (13) |
| TELPUB_D | object | 0.0 | 3 | Ninguna vialidad (255), Alguna vialidad (32), Conjunto habitacional (13) |
| ARBOLES_D | object | 0.0 | 4 | Alguna vialidad (150), Todas las vialidades (126), Conjunto habitacional (13), Ninguna vialidad (11) |
| SEMAPEAT_D | object | 0.0 | 4 | Ninguna vialidad (259), Alguna vialidad (27), Conjunto habitacional (13), Todas las vialidades (1) |
| SEMAAUDI_D | object | 0.0 | 3 | Ninguna vialidad (285), Conjunto habitacional (13), Alguna vialidad (2) |
| PARATRAN_D | object | 0.0 | 3 | Ninguna vialidad (257), Alguna vialidad (30), Conjunto habitacional (13) |
| ESTABICI_D | object | 0.0 | 3 | Ninguna vialidad (281), Conjunto habitacional (13), Alguna vialidad (6) |
| DRENAJEP_D | object | 0.0 | 4 | Ninguna vialidad (266), Alguna vialidad (19), Conjunto habitacional (13), Todas las vialidades (2) |
| TRANSCOL_D | object | 0.0 | 4 | Ninguna vialidad (193), Alguna vialidad (93), Conjunto habitacional (13), Todas las vialidades (1) |
| ACESOPER_D | object | 0.0 | 4 | Restricción en ninguna vialidad (273), Conjunto habitacional (13), Restricción en alguna vialidad (11), Restricción en todas las vialidade (3) |
| ACESOAUT_D | object | 0.0 | 4 | Restricción en ninguna vialidad (265), Restricción en alguna vialidad (19), Conjunto habitacional (13), Restricción en todas las vialidade (3) |
| PUESSEMI_D | object | 0.0 | 4 | Ninguna vialidad (271), Alguna vialidad (15), Conjunto habitacional (13), Todas las vialidades (1) |
| PUESAMBU_D | object | 0.0 | 3 | Ninguna vialidad (271), Alguna vialidad (16), Conjunto habitacional (13) |
| FECHA_POLI | object | 0.0 | 1 | ⚠ texto que parece número · 2020 (300) |
| FECHA_INF | object | 0.0 | 1 | ⚠ texto que parece número · 2020 (300) |
| FECHA_CEU | object | 0.0 | 1 | ⚠ texto que parece número · 2020 (300) |

## CALLES_AMM  (04_movilidad.gpkg)
- Excel: sí, categoría 04, linea
- Objetos: 170,838 (en distritotec + margen: 2821)
- CRS: EPSG:32614 · Geometrías: {'MultiLineString': 170838} · vacías 0 · inválidas 0
- bbox [-100.63874, 23.41553, -99.16937, 27.25854] · longitud total 15194.8 km · GeoJSON ≈ 68.28 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| LAYER | object | 0.0 | 1 | Unknown Line Type (170838) |
| GEOGRAFICO | object | 0.0 | 1 | VIALIDAD (170838) |
| DESTINO | object | 17.5 | 167 | más comunes: NO APLICA (130107), N/A (7879), SAN ROQUE (155), CIUDAD DE ALLENDE (135), MONTEMORELOS (117), MONTERREY (97), GARCIA (97), DULCES NOMBRES (67) |
| NOMVIAL | object | 0.0 | 19125 | más comunes: NINGUNO (12458), BENITO JUÁREZ (934), 5 DE MAYO (609), FRANCISCO I. MADERO (557), VICENTE GUERRERO (516), MIGUEL HIDALGO Y COSTILLA (484), HIDALGO (461), EMILIANO ZAPATA (447) |
| SENTIDO | object | 0.0 | 3 | DOS SENTIDOS (157788), UN SENTIDO (13047), NO APLICA (3) |
| TIPOVIAL | object | 0.0 | 18 | CALLE (141775), AVENIDA (14802), PRIVADA (8803), ANDADOR (2433), OTRO (629), BOULEVARD (557), PROLONGACIÓN (376), CIRCUITO (310), CERRADA (287), PEATONAL (278), CALZADA (246), CALLEJÓN (171), NO APLICA COMO VIALIDAD (145), PERIFÉRICO (13), RETORNO (8), AMPLIACIÓN (3), CORREDOR (1), PASAJE (1) |
| OID | int32 | 0.0 | 170838 | 1 … 85419.5 … 170838 |
| Distancia | float64 | 0.0 | 170560 | 0.159151 … 66.0495 … 4137.96 |

## ESTACIONAMIENTOS  (04_movilidad.gpkg)
- Excel: NO
- Objetos: 27 (en distritotec + margen: 27)
- CRS: EPSG:32614 · Geometrías: {'MultiPolygon': 27} · vacías 0 · inválidas 0
- bbox [-100.29744, 25.64299, -100.28429, 25.65812] · área mediana 1333.0 m² · GeoJSON ≈ 0.03 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| LAYER | object | 63.0 | 1 | Unknown Area Type (10) |
| AREA | float64 | 59.3 | 11 | 274.46724 (1), 318.98426 (1), 423.67537 (1), 461.73567 (1), 566.67508 (1), 726.48775 (1), 896.76865 (1), 2003.42833 (1), 2016.07642 (1), 10641.7367 (1), 12169.61376 (1) |
| PERIMETER | float64 | 59.3 | 11 | 70.93581 (1), 72.99507 (1), 84.08705 (1), 97.43493 (1), 105.73984 (1), 108.48009 (1), 126.56487 (1), 185.51964 (1), 219.08751 (1), 485.953 (1), 624.42497 (1) |
| COLONIA | object | 59.3 | 6 | Tecnologico (4), Roma (2), SIN NOMBRE COLONIA 34 (2), TECNOLÓGICO (1), México (1), Sin Nombre de Colonia 34 (1) |
| D_TENENCIA | object | 66.7 | 2 | Propiedad Privada (8), Gobierno Municipal (1) |
| CLAVE_LOTE | object | 63.0 | 10 | ⚠ texto que parece número · 7031390015 (1), 7031393016 (1), 7031012005 (1), 7031012012 (1), 7031012007 (1), 7031012002 (1), 7031197001 (1), 7015104001 (1), 7043077001 (1), 7031437018 (1) |
| USOS_ALUMT | object | 63.0 | 5 | Estacionamiento (5), Vacíos urbanos (2), Residencial unifamiliar (1), En construcción (1), Servicios (1) |
| CALLE | object | 63.0 | 8 | Físicos (2), Eugenio Garza Sada (2), 2 de Abril (1), Río Sena (1), Filósofos (1), Río Aguanaval (1), Alejandro Magno (1), Junco de la Vega (1) |
| USO_SUELO | object | 59.3 | 6 | Vacío urbano (5), Estacionamiento (2), Habitacional unifamiliar (1), Comercio y servicios (1), Educativo (1), Educación (1) |
| DESCR | object | 63.0 | 2 | N/A (9), Oficinas administrativas (1) |
| NOMBRE | object | 63.0 | 3 | N/A (7), Instituto Tecnológico y de Estudios Superiores de Monterrey (2), Plaza Belén (1) |
| NOM_LOCAL | object | 63.0 | 2 | N/A (9), CEDES (1) |
| NUM_EXT | float64 | 59.3 | 1 | 0.0 (11) |
| A_ESTUDIO | object | 63.0 | 1 | SI (10) |
| USO_GRAL | object | 59.3 | 3 | Baldío (6), Estacionamiento (4), Equipamiento (1) |
| area_2 | float64 | 0.0 | 27 | 167.668 … 1332.98 … 19404 |
| perimeter_ | float64 | 0.0 | 27 | 54.4532 … 176.813 … 855.273 |

## PA_TRANS_MAS  (04_movilidad.gpkg)
- Excel: sí, categoría 04, punto
- Objetos: 117 (en distritotec + margen: 4)
- CRS: EPSG:32614 · Geometrías: {'Point': 117} · vacías 0 · inválidas 0
- bbox [-100.40758, 25.58762, -100.15836, 25.77647] · GeoJSON ≈ 0.03 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| ID | float64 | 33.3 | 78 | 1 … 39.5 … 78 |
| NOMBRE_EST | object | 0.0 | 108 | más comunes: CUAUHTEMOC (3), FUNDADORES (2), ALFONSO REYES (2), AZTLAN (2), Y GRIEGA (2), SAN BERNABE (2), UNIDAD MODELO (2), PARQUE FUNDIDORA (2) |
| LINEA | object | 0.0 | 7 | ⚠ texto que parece número · 1 (34), 7 (30), 6 (17), 2 (13), 5 (12), 4 (10), 3 (1) |
| ESTACIONES | object | 54.7 | 13 | SAN BERNABE - EXPOSICION (20), ECOVIA (14), GRAL. ANAYA - ZARAGOZA (4), EXPOSICION-TERMINAL PABLO LIVAS (3), UNIVERSIDAD- ZARAGOZA (3), SAN BERNABE- EXPOSICION (2), EXPOSICI�N - TERMINAL PABLO LIVAS (1), EXPOSICION-PABLO LIVAS (1), EXPO - PABLO LIVAS (1), EXPOSICION - TERMINAL PABLO LIVAS (1), TAPIA-SENDERO (1), EXPOSISION- TERMINAL PALO LIVAS (1), ZARAGOZA-HOSPITAL METROPOLITANO (1) |
| CONTROL | float64 | 33.3 | 78 | 1 … 47.5 … 86 |
| Geometry1_ | object | 33.3 | 78 | más comunes: 1=X+H9UU8Emp (1), 1=X+h]*<i7if (1), 1=X+h])=86l- (1), 1=X+h\7_4ji> (1), 1=X+h,LRle8> (1), 1=X+h,MrrA]- (1), 1=X+h\.@o8*f (1), 1=X+h\.RUzyf (1) |
| GMRotation | float64 | 33.3 | 8 | -0.00016 (1), -1e-05 (21), 0.0 (46), 0.00864 (3), 0.01145 (1), 0.01234 (1), 0.01541 (4), 0.01604 (1) |

## PA_TRANS_PUB_DT  (04_movilidad.gpkg)
- Excel: sí, categoría 04, punto
- Objetos: 73 (en distritotec + margen: 72)
- CRS: EPSG:32614 · Geometrías: {'MultiPoint': 73} · vacías 0 · inválidas 0
- bbox [-100.29984, 25.64182, -100.2716, 25.66235] · GeoJSON ≈ 0.01 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| id | float64 | 0.0 | 73 | 6 … 1027 … 2203 |
| municipio | object | 0.0 | 1 | Monterrey (73) |
| simbologia | object | 0.0 | 3 | Parada Sin Señal (33), Parabus (28), Parada Con Señal (12) |

## PA_TRANS_PUB_MTY  (04_movilidad.gpkg)
- Excel: sí, categoría 04, punto
- Objetos: 2,230 (en distritotec + margen: 162)
- CRS: EPSG:32614 · Geometrías: {'Point': 2230} · vacías 0 · inválidas 0
- bbox [-100.42351, 25.57852, -100.23769, 25.79549] · GeoJSON ≈ 0.43 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| id | float64 | 0.0 | 2230 | 1 … 1115.5 … 2230 |
| municipio | object | 0.0 | 1 | Monterrey (2230) |
| simbologia | object | 0.0 | 3 | Parada Sin Señal (1108), Parabus (668), Parada Con Señal (454) |

## RUTAS_TRANS_PUB  (04_movilidad.gpkg)
- Excel: NO
- Objetos: 4,044 (en distritotec + margen: 110)
- CRS: EPSG:32614 · Geometrías: {'MultiLineString': 4044} · vacías 0 · inválidas 0
- bbox [-100.42221, 25.53503, -100.20634, 25.7961] · longitud total 1612.81 km · GeoJSON ≈ 3.47 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| id sistema | int64 | 0.0 | 121 | 0 … 178 … 241 |
| id ruta | int64 | 0.0 | 120 | 1 … 156 … 264 |
| nombre | object | 0.0 | 120 | más comunes: 25V (83), 70V (82), 69 (78), 17A (72), 6 (71), 46 (70), 17PX (67), 39N (65) |
| nombre com | object | 20.6 | 89 | más comunes: 25 Villa Mitras (83), 70 Vivienda Popular (82), 69 Centro (78), 17 Auditorio (72), 6 Larga (71), 46 Ladrillera (70), 17 Pio X (67), 27 Valle Verde (65) |
| grupo | object | 20.6 | 15 | Ctm Feat (703), Transregio (662), Martinez Garcia (434), Lazcano (382), Ctm Gpe (242), Ctm Snat (214), Martinez Garza (181), Croc (113), Ruta 201 (101), Urban (70), Ctm - Feat (47), Ctm Gpe. (30), Ctm - Snat (20), Tierra Y Libertada (10), Ctm- Feat (1) |
| modalidad | object | 22.1 | 8 | Radial (1652), Complementaria (768), Periferica (236), Microbus (213), Alimentadora (156), Metrobus (84), Midibus Panoramico (38), Intramunicipal (2) |
| subsistema | object | 31.8 | 7 | LRC (893), OTE (568), ZN (534), SUR (309), NO (241), PTE (116), NP (97) |
| tipo unida | object | 28.6 | 5 | Panoramica (2552), Midibus (149), Midibus Panoramico (113), Panoramico (73), Van Climatizada (2) |
| longitud | float64 | 0.0 | 81 | 0 … 25.32 … 74.53 |
| zona | object | 0.0 | 1 | Limite Municipal (4044) |

## RUTAS_TRANS_PUB_DT  (04_movilidad.gpkg)
- Excel: NO
- Objetos: 43 (en distritotec + margen: 43)
- CRS: EPSG:32614 · Geometrías: {'MultiLineString': 43} · vacías 0 · inválidas 0
- bbox [-100.3761, 25.60315, -100.26691, 25.77149] · longitud total 144.36 km · GeoJSON ≈ 0.21 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| id sistema | int64 | 0.0 | 14 | 66 (4), 151 (2), 152 (3), 153 (1), 176 (1), 189 (4), 191 (3), 192 (3), 193 (3), 205 (2), 217 (4), 220 (4), 229 (4), 234 (5) |
| id ruta | int64 | 0.0 | 14 | 24 (2), 25 (3), 26 (1), 41 (2), 91 (4), 117 (3), 118 (3), 155 (4), 158 (4), 160 (1), 171 (3), 196 (4), 200 (4), 232 (5) |
| nombre | object | 0.0 | 14 | 50 (5), 209B (4), 69 (4), 46 (4), 42 (4), 206 (4), 214S (3), 214 (3), 211SM (3), 25V (3), 25A (2), 18I (2), 301 (1), 27V (1) |
| nombre com | object | 0.0 | 14 | 50 Mas Palomas (5), 209 Sur (4), 69 Centro (4), 46 Ladrillera (4), 42 Realito (4), 206 San Bernabe - Punta De La Loma (4), 214 Guadalupe San Pedro - Sauces (3), 214 Guadalupe San Pedro (3), 211 San Miguel (3), 25 Villa Mitras (3), 25 Alvaro Obrego (2), 18 Independencia (2), 301 Revolucion (1), 27 Valle Verde (1) |
| grupo | object | 0.0 | 8 | Ctm Feat (12), Lazcano (8), Transregio (6), Ctm - Feat (4), Martinez Garcia (4), Croc (4), Urban (4), Ctm Gpe (1) |
| modalidad | object | 0.0 | 5 | Radial (19), Periferica (13), Complementaria (6), Alimentadora (4), Microbus (1) |
| subsistema | object | 18.6 | 6 | SUR (10), ZN (6), LRC (6), OTE (6), NP (4), NO (3) |
| tipo unida | object | 9.3 | 2 | Panoramica (38), Midibus (1) |
| longitud | float64 | 0.0 | 14 | 0.0 (4), 18.79 (5), 19.84 (4), 21.16 (1), 23.67 (2), 26.52 (4), 30.73 (4), 37.78 (3), 40.16 (2), 46.71 (1), 52.48 (3), 56.03 (4), 67.31 (3), 69.82 (3) |
| zona | object | 0.0 | 1 | Limite Municipal (43) |

## TRANS_MAS  (04_movilidad.gpkg)
- Excel: sí, categoría 04, linea
- Objetos: 21 (en distritotec + margen: 1)
- CRS: EPSG:32614 · Geometrías: {'MultiLineString': 21} · vacías 0 · inválidas 0
- bbox [-100.40758, 25.58734, -100.1579, 25.80044] · longitud total 211.39 km · GeoJSON ≈ 0.03 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| id | object | 100.0 |  |  |
| NOMBRE | object | 0.0 | 8 | Transmetro (14), ECOVIA (1), Linea 2 - Metro (1), Linea 1 - Metro (1), Linea 3 - Metro (1), Linea 4 - Propuesta (1), Linea 5 - Propuesta (1), Linea 6 - Propuesta (1) |

## VIA_ACTUALES_DT  (04_movilidad.gpkg)
- Excel: sí, categoría 04, linea
- Objetos: 20 (en distritotec + margen: 19)
- CRS: EPSG:32614 · Geometrías: {'MultiLineString': 20} · vacías 1 · inválidas 0
- bbox [-100.3, 25.6425, -100.27345, 25.66265] · longitud total 19.25 km · GeoJSON ≈ 0.01 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| NOMBRE | object | 40.0 | 12 | AV. REVOLUCION (1), AV. EUGENIO GARZA SADA (1), LUIS ELIZONDO (1), FERNANDO GARCÍA ROEL (1), JUNCO DE LA VEGA (1), PEDRO MARTÍNEZ (1), JOSÉ ALVARADO (1), PARICUTÍN (1), RÍO AGUANAVAL (1), RICARDO COVARRUBIAS (1), RÍO PÁNUCO (1), JESÚS CANTÚ LEAL (1) |
| TIPO | int64 | 0.0 | 4 | 0 (12), 1 (2), 2 (5), 3 (1) |
| MUNICIPIO | object | 85.0 | 1 | Monterrey (3) |
| LIM_DIS | object | 100.0 |  |  |

## VIA_AMM  (04_movilidad.gpkg)
- Excel: sí, categoría 04, linea
- Objetos: 157 (en distritotec + margen: 26)
- CRS: EPSG:32614 · Geometrías: {'MultiLineString': 157} · vacías 0 · inválidas 0
- bbox [-100.6682, 25.49966, -99.88666, 26.02921] · longitud total 982.42 km · GeoJSON ≈ 0.13 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| NOMBRE | object | 14.0 | 131 | más comunes: AV. CUAUHTEMOC (2), AV. VENUSTIANO CARRANZA (2), AV. ALFONSO REYES (2), CARR. A HUINALA (2), AV. MEXICO (1), AV. ELOY CAVAZOS (1), AV. PABLO LIVAS (1), AV. EUGENIO GARZA SADA (1) |
| TIPO | int64 | 0.0 | 4 | 0 (48), 1 (87), 2 (19), 3 (3) |
| MUNICIPIO | object | 56.7 | 7 | Monterrey (27), San Pedro (13), SAN NICOLAS DE LOS GZA (9), Guadalupe (6), Santa Catarina (5), APODACA (5), MONTERREY (3) |
| LIM_DIS | object | 100.0 |  |  |

## VIA_PRI_NOM_AMM  (04_movilidad.gpkg)
- Excel: NO
- Objetos: 152 (en distritotec + margen: 8)
- CRS: EPSG:32614 · Geometrías: {'MultiLineString': 152} · vacías 0 · inválidas 0
- bbox [-100.71669, 25.49966, -99.88666, 26.02921] · longitud total 1062.11 km · GeoJSON ≈ 0.13 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| NOMBRE | object | 10.5 | 132 | más comunes: CARR. A HUINALA (2), AV. CUAUHTEMOC (2), AV. VENUSTIANO CARRANZA (2), AV. ALFONSO REYES (2), AV. PRESIDENTE BENITO JUAREZ (1), AV. MEXICO (1), AV. PABLO LIVAS (1), AV. ELOY CAVAZOS (1) |
| TIPO | int64 | 0.0 | 4 | 0 (49), 1 (91), 2 (10), 3 (2) |
| MUNICIPIO | object | 50.0 | 8 | Monterrey (27), San Pedro (13), SAN NICOLAS DE LOS GZA (9), GARCIA (8), Guadalupe (6), Santa Catarina (5), APODACA (5), MONTERREY (3) |

## VIA_PRI_NOM_DT  (04_movilidad.gpkg)
- Excel: sí, categoría 04, linea
- Objetos: 21 (en distritotec + margen: 21)
- CRS: EPSG:32614 · Geometrías: {'MultiLineString': 21} · vacías 0 · inválidas 0
- bbox [-100.29915, 25.6425, -100.2697, 25.6626] · longitud total 21.73 km · GeoJSON ≈ 0.01 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| Id | int32 | 0.0 | 1 | 0 (21) |
| NOM_VIAL | object | 19.0 | 14 | JUNCO DE LA VEGA (3), AGUSTÍN LARA (2), RÍO PÁNUCO (1), RICARDO COVARRUBIAS (1), PALESTINA (1), PIRINEOS (1), AV. DEL ESTADO (1), 2 DE ABRIL (1), FERNANDO GARCÍA ROEL (1), JESÚS CANTÚ LEAL (1), LUIS ELIZONDO (1), REVOLUCIÓN (1), EUGENIO GARZA SADA (1), JOSÉ ALVARADO (1) |
| ESTRATEGIA | object | 0.0 | 3 | Calle completa (10), Calle de trafico calmado (9), Avenida principal (2) |

## DUCTOS  (05_Infraestructura.gpkg)
- Excel: sí, categoría 05, linea
- Objetos: 3 (en distritotec + margen: 3)
- CRS: EPSG:32614 · Geometrías: {'MultiLineString': 3} · vacías 0 · inválidas 0
- bbox [-100.36453, 25.60108, -100.26561, 25.752] · longitud total 34.22 km · GeoJSON ≈ 0.01 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| CONDICION | object | 100.0 |  |  |
| RELA_SUELO | object | 100.0 |  |  |
| E_LONG_MTS | float64 | 0.0 | 1 | 0.0 (3) |
| DESCRIPCIO | object | 0.0 | 1 | CONDUCTO GAS NATURAL (3) |
| LAYER | object | 0.0 | 1 | Ducto de gas natural (3) |
| DIMENSIÓN | object | 100.0 |  |  |

## EST_DE_BOMBEO  (05_Infraestructura.gpkg)
- Excel: sí, categoría 05, punto
- Objetos: 13 (en distritotec + margen: 10)
- CRS: EPSG:32614 · Geometrías: {'Point': 13} · vacías 0 · inválidas 0
- bbox [-100.30943, 25.64505, -100.30378, 25.64852] · GeoJSON ≈ 0.0 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| NOM_EB | object | 76.9 | 3 | E.B. A. REYES III (SECO) (1), E.B. ALFONSO REYES II (HUMEDO) (1), E.B. ALTAMIRA I (C. HUMEDO) (1) |

## FUENTE_DE_ABASTO  (05_Infraestructura.gpkg)
- Excel: sí, categoría 05, punto
- Objetos: 7 (en distritotec + margen: 7)
- CRS: EPSG:32614 · Geometrías: {'Point': 7} · vacías 0 · inválidas 0
- bbox [-100.29663, 25.64992, -100.27555, 25.66355] · GeoJSON ≈ 0.0 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| DESC_FA | object | 0.0 | 6 | LAMOSA (2), M-25 (1), LA PRIMAVERA (P- 31) (1), ROMA (1), FLORIDA I (N-2 ) (1), N-12 JARDIN ESPAÑOL (1) |

## RED_AGUA  (05_Infraestructura.gpkg)
- Excel: sí, categoría 05, linea
- Objetos: 449 (en distritotec + margen: 377)
- CRS: EPSG:32614 · Geometrías: {'MultiLineString': 449} · vacías 0 · inválidas 0
- bbox [-100.35292, 25.57995, -100.24259, 25.67269] · longitud total 79.04 km · GeoJSON ≈ 0.18 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| DIAM_RA | float64 | 0.0 | 13 | 10.0 (40), 12.0 (237), 14.0 (4), 18.0 (38), 20.0 (17), 24.0 (14), 30.0 (32), 36.0 (11), 48.0 (33), 54.0 (11), 60.0 (2), 72.0 (8), 84.0 (2) |
| SHAPE_LEN | float64 | 0.0 | 443 | 0.238568 … 17.1616 … 9305.04 |

## RED_DREN_PLU  (05_Infraestructura.gpkg)
- Excel: sí, categoría 05, linea
- Objetos: 30 (en distritotec + margen: 25)
- CRS: EPSG:32614 · Geometrías: {'MultiLineString': 30} · vacías 0 · inválidas 0
- bbox [-100.35274, 25.62748, -100.27178, 25.67577] · longitud total 27.2 km · GeoJSON ≈ 0.03 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| FID_RED_PL | int32 | 0.0 | 30 | 27 … 429.5 … 1259 |
| OBJECTID | int32 | 0.0 | 30 | 192 … 753 … 2879 |
| NOM_PLV | object | 56.7 | 4 | ESTADIO (8), 5.-  ARROYO SECO (3), SANTA CATARINA (1), Garza Sada (1) |
| TIP_RED | object | 0.0 | 2 | MUNIC (20), SADM (10) |
| EST_RP | object | 0.0 | 1 | ⚠ texto que parece número · 11 (30) |
| DIAM_RP | object | 43.3 | 6 | 48" (6), 36" (5), 60" (3), 78" (1), 100 " (1), 33 (1) |
| DIMENSION | object | 13.3 | 13 | 1.22 m (5), 0.92 m (5), 3.10 x 2.60 m (4), 1.52 m (3), 4 X 2.10 m (1), 2.00 m (1), 2.54 m (1), 4 X 2.50 m (1), 3.70 X 3.30 m (1), 2.13 m (1), 2.20 x 4.40 m (1), 48" (1), 21x15x3m (1) |
| SHAPE_Leng | float64 | 0.0 | 30 | 0.0615761 … 516.502 … 5393.13 |

## RED_DREN_SAN  (05_Infraestructura.gpkg)
- Excel: sí, categoría 05, linea
- Objetos: 553 (en distritotec + margen: 417)
- CRS: EPSG:32614 · Geometrías: {'MultiLineString': 553} · vacías 0 · inválidas 0
- bbox [-100.31139, 25.63861, -100.26856, 25.66436] · longitud total 37.7 km · GeoJSON ≈ 0.14 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| DIAMETRO_R | float64 | 0.0 | 11 | 10.0 (130), 12.0 (131), 15.0 (30), 18.0 (62), 21.0 (33), 24.0 (48), 30.0 (11), 36.0 (81), 42.0 (8), 48.0 (16), 60.0 (3) |
| SHAPE_LEN | float64 | 0.0 | 553 | 1.06653 … 63.7637 … 616.839 |

## RED_GEN_CFE  (05_Infraestructura.gpkg)
- Excel: sí, categoría 05, linea
- Objetos: 21 (en distritotec + margen: 13)
- CRS: EPSG:32614 · Geometrías: {'MultiLineString': 21} · vacías 0 · inválidas 0 · con Z
- bbox [-100.31621, 25.62501, -100.26856, 25.68222] · longitud total 35.41 km · GeoJSON ≈ 0.04 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| LAYER | object | 0.0 | 1 | LINEAS DE 115KV (21) |

## SUBESTACION  (05_Infraestructura.gpkg)
- Excel: sí, categoría 05, punto
- Objetos: 3 (en distritotec + margen: 2)
- CRS: EPSG:32614 · Geometrías: {'Point': 3} · vacías 0 · inválidas 0
- bbox [-100.3103, 25.64726, -100.28944, 25.65448] · GeoJSON ≈ 0.0 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| ENTIDAD | object | 0.0 | 1 | Subestación eléctrica (3) |
| CONDICION | object | 0.0 | 1 | En operación (3) |
| E_COORD_X | float64 | 0.0 | 3 | 368479.846621 (1), 369036.162021 (1), 370572.902321 (1) |
| E_COORD_Y | float64 | 0.0 | 3 | 2837266.6482 (1), 2837942.1647 (1), 2838071.6192 (1) |

## TANQ_ALM  (05_Infraestructura.gpkg)
- Excel: sí, categoría 05, punto
- Objetos: 5 (en distritotec + margen: 2)
- CRS: EPSG:32614 · Geometrías: {'Point': 5} · vacías 0 · inválidas 0
- bbox [-100.31023, 25.64491, -100.30358, 25.64738] · GeoJSON ≈ 0.0 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| NOM_TANQUE | object | 0.0 | 5 | MELENDEZ (1), ALFONSO REYES II (1), ALTAMIRA II (1), ALTAMIRA I (1), BOMBA I (1) |
| CAP_TQ | float64 | 0.0 | 5 | 0.0 (1), 5.0 (1), 15.0 (1), 55000.0 (1), 78000.0 (1) |

## ANP  (06_Entorno_Natural.gpkg)
- Excel: sí, categoría 06, poligono
- Objetos: 8 (en distritotec + margen: 0)
- CRS: EPSG:32614 · Geometrías: {'MultiPolygon': 8} · vacías 0 · inválidas 0
- bbox [-100.44196, 25.47968, -100.18324, 25.79364] · área mediana 5043267.8 m² · GeoJSON ≈ 0.07 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| nombre | object | 100.0 |  |  |
| area_km | float64 | 0.0 | 8 | 0.01 (1), 0.03 (1), 0.18 (1), 1.98 (1), 8.11 (1), 14.37 (1), 16.58 (1), 81.74 (1) |
| area_ha | float64 | 0.0 | 8 | 0.83 (1), 2.72 (1), 18.39 (1), 198.12 (1), 810.89 (1), 1437.28 (1), 1658.12 (1), 8173.59 (1) |
| fuente | object | 0.0 | 1 | Secretaría de Desarrollo Urbano y Ecología (8) |

## ARBOLES_DT_2013  (06_Entorno_Natural.gpkg)
- Excel: sí, categoría 06, punto
- Objetos: 7,885 (en distritotec + margen: 7885)
- CRS: EPSG:32614 · Geometrías: {'Point': 7885} · vacías 0 · inválidas 0
- bbox [-100.30036, 25.64029, -100.2774, 25.66263] · GeoJSON ≈ 2.34 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| OBJECTID | float64 | 0.0 | 7885 | 4476 … 8418 … 12360 |
| X | float64 | 0.0 | 1912 | 0 … 0 … 371136 |
| Y | float64 | 0.0 | 1895 | 0 … 0 … 2.83865e+06 |
| NOMCIENT | object | 75.0 | 65 | más comunes: Fraxinus americana L. (557), Quercus fusiformis Small (366), Quercus polymorpha Chamisso & (166), Fraxinus aff berlanderiana (164), Cupressus sempervirens L. (60), Sapium sebiferum (L.) Roxb. (54), Quercus shumardii Buckl. (50), Parkinsonia aculeata L. (49) |
| NOMCOMUN | object | 77.8 | 36 | más comunes: Fresno (723), Encino siempreverde (347), Encino roble (166), Encino rojo (50), Retama (49), Encino bravo (47), Huizache (46), Alamo (41) |
| Altura | float64 | 0.0 | 205 | 0 … 0 … 104 |
| DAP | float64 | 0.0 | 677 | 0 … 0 … 63 |
| Diam_Copa1 | float64 | 0.0 | 769 | 0 … 0 … 1055 |
| Diam_Cop2 | float64 | 0.0 | 92 | 0 … 0 … 220 |
| Altura_Bas | float64 | 0.0 | 1 | 0.0 (7885) |

## ARBOLES_DT_2019  (06_Entorno_Natural.gpkg)
- Excel: sí, categoría 06, punto
- Objetos: 3,120 (en distritotec + margen: 3119)
- CRS: EPSG:32614 · Geometrías: {'Point': 3120} · vacías 0 · inválidas 0
- bbox [-100.29788, 25.55727, -100.22578, 25.66205] · GeoJSON ≈ 3.68 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| Arbol_id | int64 | 0.0 | 3120 | 2876 … 144564 … 181586 |
| Folio | int64 | 0.0 | 1023 | 0 … 111 … 10161 |
| Usuario_no | object | 0.0 | 159 | más comunes: TECsemanai2016 (543), Registro Colectivo (293), Darkflower00 (219), sheilaferniza (168), yaressitg (67), MEMN90 (55), Maritevz (49), Patricio (46) |
| Fecha_plan | object | 0.0 | 17 | 0000-00-00 (3038), 42700 (31), 42980 (20), 43134 (7), 42633 (4), 2017-00-02 (4), 42636 (3), 41426 (2), 2000-01-00 (2), 42522 (2), 2016-00-23 (1), 2016-00-15 (1), 42618 (1), 39984 (1), 2000-04-00 (1), 42175 (1), 41810 (1) |
| Especie | object | 0.0 | 75 | más comunes: Fresno Americano (826), PidiÃ³ ayuda para identificar la especie (273), Encino Siempreverde (271), Trueno (148), CrespÃ³n (141), Otra (127), Ficus (102), Fresno Mexicano (75) |
| Nombre_Cie | object | 4.1 | 74 | más comunes: Fraxinus Uhdei (826), PidiÃ³ ayuda para identificar la especie (273), Quercus virginiana (271), Ligustrum Japonicum (148), Lagerstroemia Indica (141), Ficus Benjamina (102), Fraxinus velutina (75), Triadica Sebifera (71) |
| Registarnt | object | 0.0 | 1 | DistritoTec (3120) |
| Estado_sal | object | 0.0 | 10 | Regular (1033), Bueno (1007), Excelente (288), Con obstaculos para crecer (170), Poda excesiva o irregular (156), Poda por cables (133), Poda limitante (130), - (73), Mutilado con brotes nuevos (66), Deteriorado o en riesgo (64) |
| Altura | object | 0.0 | 7 | De 4 a 6 m (913), De 2 a 4 m (698), De 6 a 8 m (470), De 1 a 2 m (390), De 8 a 10 m (336), De 10 a 15 m (191), MÃ¡s de 15 m (122) |
| Tipo_Tronc | object | 0.0 | 4 | Unitronco (2010), Bifurcado o multitronco (914), Tronco inclinado (119), - (77) |
| Circunfere | object | 0.0 | 25 | De 80 a 100 cm. (340), De 30 a 40 cm. (272), De 100 a 120 cm. (266), De 40 a 50 cm. (260), De 20 a 30 cm. (256), De 60 a 70 cm. (240), De 50 a 60 cm. (239), De 70 a 80 cm. (218), De 10 a 15 cm. (184), De 15 a 20 cm. (177), De 120 a 140 cm. (166), De 5 a 10 cm. (105), De 140 a 160 cm. (90), 0 (77), De 200 a 220 cm. (73), De 160 a 180 cm. (56), De 180 a 200 cm. (39), De 2 a 5 cm. (22), De 220 a 240 cm. (13), De 260 a 280 cm. (10), De 280 a 300 cm. (6), De 240 a 260 cm. (4), 360 cm o mÃ¡s. (3), De 340 a 360 cm. (2), De 300 a 320 cm. (2) |
| Tipo_acces | object | 0.0 | 2 | Espacio Publico (3045), Espacio Privado (75) |
| Accesibili | object | 0.0 | 11 | Banqueta (1731), Parque (1147), - (77), Escuela (47), Plaza (32), JardÃ­n frente a calle (28), Macetero o Jardinera (26), Estacionamiento (19), CamellÃ³n (8), Azotea (3), Jardin o patio (2) |
| Condicione | object | 44.2 | 44 | más comunes: Regular (609), Excelente estado (304), Banqueta Quebrada (195), Banqueta Levantada (87), Arriate ahogando tronco (85), Arriate Informal (61), Arriate elevado (58), Banqueta Quebrada, Banqueta Levantada (42) |
| Medida_Arr | object | 43.9 | 172 | más comunes: 1 (141), 3 x 3 (95), 2 x 2 (81), 0 x 0 (67), 1 x 1 (63), 2 x 3 (42), 4 x 4 (41), 7 x 7 (36) |
| Fecha_regi | datetime64[ms] | 0.0 |  | 2013-11-09 00:00:00 … 2018-11-12 00:00:00 |
| Adoptante | object | 17.0 | 202 | más comunes: Gobierno Municipal Monterrey (470), vecino (373), Vecino (359), Vecinos (227), A.V.C.R (135), Particular (112), ITESM (109), particular (99) |
| CFE | object | 0.0 | 3 | No hay cables (2090), Si hay cables (953), - (77) |
| Municipio | object | 0.4 | 2 | Monterrey (3104), Guadalupe (3) |
| Archivo | object | 0.0 | 2848 | más comunes: or foreach() in <b>/nfs/c05/h04/mnt/160011/domains/bosqueurb… (117), or foreach() in <b>/nfs/c05/h01/mnt/160011/domains/bosqueurb… (111), <br /><b>Warning</b>:  S3::putObject(): [0] Missing input pa… (10), 976_01_20160611_1000_1465664326861-1984537944.jpg (3), 1026_01_20160928_1317_WIN_20160928_15_17_00_Pro.jpg (2), 1026_01_20160929_0843_Unknown-1.jpeg (2), 1026_01_20160928_1029_Unknown-1.jpeg (2) |
| Lat | float64 | 0.0 | 2706 | 25.5573 … 25.653 … 25.6621 |
| Lon | float64 | 0.0 | 2741 | -100.298 … -100.291 … -100.226 |
| Direccion | object | 0.0 | 1169 | más comunes: Habana, Alta Vista, 64840 Monterrey, N.L., MÃ©xico (40), RÃ­o Amazonas 143, Roma, 64700 Monterrey, N.L., Mexico (38), RÃ­o Balsas 150, Sin Nombre de Col 34, Roma, 64700 Monterrey… (34), RÃ­o Balsas 318, Roma, 64700 Monterrey, N.L., MÃ©xico (34), Av Fernando GarcÃ­a Roel, Sin Nombre de Col 34, TecnolÃ³gico… (33), RÃ­o Balsas 140, Roma, 64700 Monterrey, N.L., MÃ©xico (30), Vesubio 167-S CASETA SPE, Sin Nombre de Col 34, Roma, 64700 … (28), Palestina 200, Roma, 64700 Monterrey, N.L., Mexico (27) |
| OBJECTID | float64 | 56.0 | 1374 | 2 … 1497.5 … 3240 |
| field | object | 100.0 | 1 | Cerro de La Silla (1) |
| field_1 | object | 100.0 | 1 | 64810 Monterrey (1) |
| field_1_2 | object | 100.0 | 1 | N.L. (1) |
| field_1__3 | object | 100.0 | 1 | MÃ©xico" (1) |
| Tip_N_o_I | object | 100.0 |  |  |
| layer | object | 0.0 | 3 | Los_demas (1458), Mapeo_BUM_19_01_08 (1374), Estado_Excelente (288) |
| path | object | 0.0 | 3 | /vsizip//Users/paulinar/Desktop/SIG_VISORURBANO_DISTRITOTEC_… (288) |

## ARBOLES_TEC_2015  (06_Entorno_Natural.gpkg)
- Excel: sí, categoría 06, punto
- Objetos: 2,044 (en distritotec + margen: 2043)
- CRS: EPSG:32614 · Geometrías: {'Point': 2044} · vacías 1 · inválidas 0
- bbox [-100.29343, 25.64809, -100.28408, 25.65828] · GeoJSON ≈ 0.97 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| campus | object | 0.0 | 1 | Monterrey (2044) |
| numero | int64 | 0.0 | 120 | 1 … 27 … 120 |
| codigo_nue | object | 0.0 | 2044 | más comunes: NL-MYT-POLZO-41 (1), NL-MTY-CEDAR-1 (1), NL-MTY-CEDAR-2 (1), NL-MTY-CEDAR-3 (1), NL-MTY-CEDAR-4 (1), NL-MTY-CEDCC-1 (1), NL-MTY-CEDCC-10 (1), NL-MTY-CEDCC-100 (1) |
| x_utm | float64 | 0.0 | 1980 | 370172 … 370639 … 371111 |
| y_utm | float64 | 0.0 | 1947 | 2.83734e+06 … 2.83781e+06 … 2.83847e+06 |
| familia | object | 0.0 | 23 | Fagaceae (935), Oleaceae (621), Cupressaceae (131), Euphorbiaceae (61), Fabaceae (51), Arecaceae (42), Juglandaceae (33), Casuarinaceae (29), Myrtaceae (28), Platanaceae (19), Pinaceae (19), Sapindaceae (15), Moraceae (10), Meliaceae (9), Lythraceae (9), Rutaceae (9), Lauraceae (6), Cannabaceae (5), Boraginaceae (4), Salicaceae (3), Rosaceae (2), Ulmaceae (2), Malvaceae (1) |
| genero | object | 0.0 | 39 | más comunes: Quercus (935), Fraxinus (602), Cupressus (84), Triadica (61), Washingtonia (35), Juglans (33), Thuja (32), Casuarina (29) |
| nombre_cie | object | 0.0 | 50 | más comunes: Fraxinus americana (602), Quercus fusiformis (552), Quercus polymorpha (253), Cupressus sempervirens (79), Quercus shumardii (63), Quercus vaseyana (62), Triadica sebifera (61), Washingtonia robusta (35) |
| n_comun_es | object | 0.0 | 50 | más comunes: Fresno blanco americano (602), Encino siempreverde, encino molino (552), Encino roble, roble (253), Ciprés mediterráneo, ciprés italiano, ciprés pincel (79), Encino rojo (63), Encino bravo, encino de Vasey (62), Chinese, árbol del sebo (61), Palma Washington, palmera abanico, palma blanca (35) |
| n_comun_ca | object | 0.0 | 54 | más comunes: Fresno (602), Encino siempreverde (556), Roble, Encino roble (252), Cipres (69), Encino rojo (63), Chinese, Árbol de Sebo (61), Encino bravo (59), Palma Washingtonia (35) |
| Nativa_exo | object | 0.0 | 3 | Nativa (1544), Introducida (489), Podría ser nativa (11) |
| altura_m | float64 | 0.0 | 193 | 1.6 … 10 … 108 |
| dap_cm | float64 | 0.0 | 670 | 1.6 … 31.7 … 120 |
| CasoIncons | object | 0.0 | 4 | ⚠ texto que parece número · 5 (1969), 1 o 2 (47), 4.5 (26), 4 (2) |

## AV_AMM  (06_Entorno_Natural.gpkg)
- Excel: sí, categoría 06, poligono
- Objetos: 15,954 (en distritotec + margen: 205)
- CRS: EPSG:32614 · Geometrías: {'MultiPolygon': 15954} · vacías 1 · inválidas 0
- bbox [-100.63908, 25.33914, -99.94667, 26.11833] · área mediana 526.2 m² · GeoJSON ≈ 37.91 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| FID_Munici | float64 | 0.3 | 15 | 0.0 (529), 1.0 (1329), 2.0 (4309), 3.0 (1393), 4.0 (888), 5.0 (312), 6.0 (420), 7.0 (403), 8.0 (886), 9.0 (281), 11.0 (1349), 12.0 (204), 13.0 (2017), 14.0 (1314), 15.0 (272) |
| CVE_ENT | object | 0.3 | 1 | ⚠ texto que parece número · 19 (15904) |
| CVE_MUN | object | 0.3 | 15 | ⚠ texto que parece número · 039 (4309), 006 (2017), 018 (1393), 031 (1349), 021 (1327), 026 (1314), 048 (888), 046 (886), 019 (529), 041 (420), 009 (403), 025 (312), 010 (281), 045 (272), 049 (204) |
| NOM_MUN | object | 0.3 | 15 | Monterrey (4309), Apodaca (2017), García (1393), Juárez (1349), General Escobedo (1327), Guadalupe (1314), Santa Catarina (888), San Nicolás de los Garza (886), San Pedro Garza García (529), Pesquería (420), Cadereyta Jiménez (403), General Zuazua (312), El Carmen (281), Salinas Victoria (272), Santiago (204) |
| Area | float64 | 0.3 | 15722 | 0.00100167 … 523.539 … 2.40803e+06 |
| NOM_ABREV | object | 0.3 | 15 | Mty (4309), Apodaca (2017), García (1393), Juárez (1349), Escobedo (1327), Guadalupe (1314), Sta Catarina (888), SNG (886), SPGG (529), Pesquería (420), Cadereyta (403), Zuazua (312), Carmen (281), Sal.Victoria (272), Santiago (204) |
| FID_AreasV | float64 | 0.3 | 15508 | 1 … 7681.5 … 15522 |
| Uso2019 | object | 0.3 | 7 | Camellón (11165), Parque (3040), Área verde urbana y espacios públicos (971), Jardin (506), Glorieta (202), Plaza (12), Área Natural Protegida (8) |
| Nombre | object | 0.5 | 79 | más comunes: Nulo (14848), Parque Fundidora, Jardinera (160), Parque Fundidora, Parque (157), Parque Fundidora, Jardin (135), Macroplaza, Jardin (130), Parque Fundidora, Banqueta (92), Macroplaza, Banqueta (69), Parque Fundidora, Andador (58) |
| ParqueCat | float64 | 0.3 | 12 | 1.0 (96), 2.0 (2774), 3.0 (561), 4.0 (106), 5.0 (9), 6.0 (948), 7.0 (1), 8.0 (8), 9.0 (11165), 10.0 (202), 11.0 (12), 99.0 (22) |
| ParqueID | object | 0.3 | 15510 | más comunes: Ca-06102 (15), PVMe0492 (8), PV0063 (8), PVMe0499 (7), Ca-08493 (6), PVMe0484 (5), PV0069 (5), PVMi2007 (5) |
| Shape_Leng | float64 | 0.3 | 15720 | 0.251099 … 175.426 … 36927.6 |
| Shape_Area | float64 | 0.3 | 15722 | 0.00100167 … 523.539 … 2.40803e+06 |

## AV_DT  (06_Entorno_Natural.gpkg)
- Excel: sí, categoría 06, poligono
- Objetos: 94 (en distritotec + margen: 89)
- CRS: EPSG:32614 · Geometrías: {'MultiPolygon': 94} · vacías 0 · inválidas 0
- bbox [-100.29781, 25.64082, -100.26898, 25.66261] · área mediana 510.9 m² · GeoJSON ≈ 0.09 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| FID_Munici | float64 | 1.1 | 2 | 2.0 (91), 14.0 (2) |
| CVE_ENT | object | 1.1 | 1 | ⚠ texto que parece número · 19 (93) |
| CVE_MUN | object | 1.1 | 3 | ⚠ texto que parece número · 039 (83), 036 (8), 026 (2) |
| NOM_MUN | object | 1.1 | 2 | Monterrey (91), Guadalupe (2) |
| Area | float64 | 1.1 | 91 | 1.5956 … 680.141 … 1.43755e+06 |
| NOM_ABREV | object | 1.1 | 2 | Mty (91), Guadalupe (2) |
| FID_AreasV | float64 | 9.6 | 80 | 1871 … 9844 … 15519 |
| Uso2019 | object | 1.1 | 4 | Camellón (57), Parque (33), Área Natural Protegida (2), Jardin (1) |
| Nombre | object | 1.1 | 25 | Nulo (64), Parque Fraccionamiento Florida 1er Sector
 (3), Parque Altavista
 (2), Nuevo Parque Ecológico La Pastora (2), Parque Ancón del Huajuco
 (2), Parque Estadio 2do Sector
 (1), Parque Estadio 1er Sector
 (1), Parque Punta del Este
 (1), Parque LTH
 (1), Parque "Tecnológico" (1), Parque de Residencial Florida
 (1), Parque calle América del Sur
 (1), Parque Roma
 (1), Parque Roma (1), Parque la Primavera (1), Parque Valle Primavera
 (1), Rotonda de Altavista
 (1), Parque Central (1), Parque Residencial Florida
 (1), Parque México
 (1), Parque Narvarte (1), Parque de bolsillo Luis Elizondo
 (1), Parque Bolsillo CDT (1), Parque de bolsillo Junco de la Vega
 (1), Parque Villa Florida (1) |
| ParqueCat | float64 | 9.6 | 5 | 2.0 (15), 3.0 (10), 4.0 (1), 8.0 (2), 9.0 (57) |
| ParqueID | object | 9.6 | 80 | más comunes: PVMe0265 (2), ANP-0006 (2), PVMe0487 (2), PVMe0299 (2), Ca-10864 (2), PVMi1427 (1), PVMi1429 (1), PVMi1476 (1) |
| area_2 | float64 | 1.1 | 91 | 0.858765 … 508.079 … 32469.2 |
| perimeter | float64 | 1.1 | 91 | 5.80048 … 174.938 … 901.531 |
| área_m2 | float64 | 0.0 | 91 | 0.86 … 511.105 … 32481.8 |

## CUERPOS_AGUA  (06_Entorno_Natural.gpkg)
- Excel: sí, categoría 06, linea
- Objetos: 1,383 (en distritotec + margen: 2)
- CRS: EPSG:32614 · Geometrías: {'MultiLineString': 1383} · vacías 0 · inválidas 0
- bbox [-100.87722, 25.24012, -99.85818, 26.10377] · longitud total 1922.98 km · GeoJSON ≈ 1.99 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| osm_id | object | 0.1 | 1382 | ⚠ texto que parece número · más comunes: 1022040601 (1), 31007751 (1), 92158484 (1), 92158508 (1), 98234181 (1), 98234185 (1), 1010360576 (1), 994259472 (1) |
| code | float64 | 0.1 | 4 | 8101.0 (93), 8102.0 (832), 8103.0 (323), 8104.0 (134) |
| fclass | object | 0.1 | 4 | stream (832), canal (323), drain (134), river (93) |
| width | float64 | 0.1 | 15 | 0.0 (1289), 1.0 (16), 2.0 (16), 3.0 (6), 4.0 (10), 5.0 (9), 6.0 (6), 7.0 (2), 8.0 (2), 9.0 (3), 10.0 (14), 15.0 (2), 20.0 (5), 170.0 (1), 200.0 (1) |
| name | object | 78.3 | 108 | más comunes: Arroyo (21), Arroyo las Lajitas del Durazno (21), Arroyo San Miguel (18), Arroyo Lomas La Espía (16), Arroyo La Carbonera (11), Arroyo El Piojo (9), Arroyo Topo Chico (9), Arroyo Talaverna (8) |

## CURVAS_NIVEL  (06_Entorno_Natural.gpkg)
- Excel: sí, categoría 06, linea
- Objetos: 1,862 (en distritotec + margen: 28)
- CRS: EPSG:32614 · Geometrías: {'MultiLineString': 1862} · vacías 0 · inválidas 0
- bbox [-100.33333, 25.5, -100.0, 25.75] · longitud total 15307.39 km · GeoJSON ≈ 28.15 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| geografico | object | 0.0 | 1 | CURVA DE NIVEL (1862) |
| elevacion | int64 | 0.0 | 224 | 310 … 1100 … 2540 |
| tipo | object | 0.0 | 1 | OTRO (1862) |
| codigo | object | 0.0 | 1 | ⚠ texto que parece número · 3302 (1862) |
| cali_repr | object | 0.0 | 1 | DEFINIDA (1862) |
| carta | object | 0.0 | 1 | G14C26 (1862) |
| identifica | object | 0.0 | 1862 | ⚠ texto que parece número · más comunes: 418989541 (1), 418952321 (1), 418952341 (1), 418952361 (1), 418952381 (1), 418952401 (1), 418989221 (1), 418989201 (1) |
| objectid | int64 | 0.0 | 1862 | 1.9412e+06 … 1.94213e+06 … 1.94306e+06 |
| st_length_ | float64 | 0.0 | 1862 | 8.87115e-05 … 0.014911 … 1.08352 |

## INUNDACIONES  (07_ATLAS_RIESGO.gpkg)
- Excel: sí, categoría 07, poligono
- Objetos: 31 (en distritotec + margen: 9)
- CRS: EPSG:32614 · Geometrías: {'MultiPolygon': 31} · vacías 0 · inválidas 4
- bbox [-100.65825, 25.49007, -99.99598, 25.99446] · área mediana 50199.5 m² · GeoJSON ≈ 50.83 MB sin recortar

| Campo | Tipo | Nulos % | Distintos | Rango / valores |
|---|---|---|---|---|
| Per_Retorn | object | 83.9 | 5 | 10 años (1), 100 años (1), 1000 años (1), 25 años (1), 500 años (1) |

## Estilos de QGIS guardados en los GeoPackage

- 01_mapa_base.gpkg → AV_DT (estilo: None)
- 01_mapa_base.gpkg → COL_DT_2023 (estilo: None)
- 01_mapa_base.gpkg → eje_vial (estilo: None)
- 01_mapa_base.gpkg → manzanas_DT (estilo: None)
- 01_mapa_base.gpkg → MZA_AMM (estilo: None)
- 01_mapa_base.gpkg → parques de bolsillo_dt (estilo: None)
- 01_mapa_base.gpkg → poligono_dt (estilo: None)
- 01_mapa_base.gpkg → Ríos (estilo: None)
- 02_zonificacion.gpkg → ALT_MAX (estilo: None)
- 02_zonificacion.gpkg → DENS_CONS (estilo: None)
- 02_zonificacion.gpkg → VIA_ESTRATEGIA (estilo: None)
- 03_POB_VIV.gpkg → MZA_CENSO_2020_POB_VIV_POLIGONO_DT (estilo: None)
- 04_movilidad.gpkg → CALLES_AMM (estilo: None)
- 04_movilidad.gpkg → ESTACIONAMIENTOS (estilo: None)
- 04_movilidad.gpkg → PA_TRANS_MAS (estilo: None)
- 04_movilidad.gpkg → PA_TRANS_PUB_DT (estilo: None)
- 04_movilidad.gpkg → PA_TRANS_PUB_MTY (estilo: None)
- 04_movilidad.gpkg → RUTAS_TRANS_PUB (estilo: None)
- 04_movilidad.gpkg → RUTAS_TRANS_PUB_DT (estilo: None)
- 04_movilidad.gpkg → TRANS_MAS (estilo: None)
- 04_movilidad.gpkg → VIA_ACTUALES_DT (estilo: None)
- 04_movilidad.gpkg → VIA_AMM (estilo: None)
- 04_movilidad.gpkg → VIA_PRI_NOM_AMM (estilo: None)
- 04_movilidad.gpkg → VIA_PRI_NOM_DT (estilo: None)
- 05_Infraestructura.gpkg → DUCTOS (estilo: None)
- 05_Infraestructura.gpkg → EST_DE_BOMBEO (estilo: None)
- 05_Infraestructura.gpkg → FUENTE_DE_ABASTO (estilo: None)
- 05_Infraestructura.gpkg → RED_AGUA (estilo: None)
- 05_Infraestructura.gpkg → RED_DREN_PLU (estilo: None)
- 05_Infraestructura.gpkg → RED_DREN_SAN (estilo: None)
- 05_Infraestructura.gpkg → RED_GEN_CFE (estilo: None)
- 05_Infraestructura.gpkg → SUBESTACION (estilo: None)
- 05_Infraestructura.gpkg → TANQ_ALM (estilo: None)
- 06_Entorno_Natural.gpkg → ANP (estilo: None)
- 06_Entorno_Natural.gpkg → ARBOLES_DT_2013 (estilo: None)
- 06_Entorno_Natural.gpkg → ARBOLES_DT_2019 (estilo: None)
- 06_Entorno_Natural.gpkg → ARBOLES_TEC_2015 (estilo: None)
- 06_Entorno_Natural.gpkg → AV_AMM (estilo: None)
- 06_Entorno_Natural.gpkg → AV_DT (estilo: None)
- 06_Entorno_Natural.gpkg → CUERPOS_AGUA (estilo: None)
- 06_Entorno_Natural.gpkg → CURVAS_NIVEL (estilo: None)
- 07_ATLAS_RIESGO.gpkg → INUNDACIONES (estilo: None)
