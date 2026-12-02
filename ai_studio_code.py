# game_modes/reloj/persistencia.py
"""Guardado, carga y respaldo de la partida (save_reloj.json)."""
from __future__ import annotations
from typing import TYPE_CHECKING

import json
import os
import shutil
import sqlite3
from datetime import datetime
from pathlib import Path
from typing import Any, Optional, Union
from utils.colours import AMARILLO, CIAN, RESET, ROJO, VERDE

from game_modes.reloj.comun import JsonDict, RUTA_SAVE_RELOJ, VERSION_SAVE, _a_int, _json_default

if TYPE_CHECKING:  # evita el import circular: sólo para anotaciones
    from game_modes.master_clock import GranRelojMaestro


def _escribir_save(ruta: Union[str, Path], datos: JsonDict) -> bool:
    """Escritura atómica del save (tmp + fsync + .bak de la versión anterior)."""
    ruta = Path(ruta)
    try:
        ruta.parent.mkdir(parents=True, exist_ok=True)
        tmp = ruta.with_name(ruta.name + ".tmp")

        # 1. Escribir el nuevo archivo temporal
        with tmp.open("w", encoding="utf-8") as f:
            json.dump(datos, f, ensure_ascii=False, indent=2, default=_json_default)
            f.flush()
            os.fsync(f.fileno())

        # 2. Respaldar la versión anterior en .bak (tolerante a bloqueos en Windows)
        if ruta.exists():
            bak = ruta.with_name(ruta.name + ".bak")
            try:
                if bak.exists():
                    try:
                        bak.unlink(missing_ok=True)
                    except OSError:
                        pass
                shutil.copy2(ruta, bak)
            except Exception:
                pass

        # 3. Reemplazar atómicamente el archivo temporal por la partida principal
        os.replace(tmp, ruta)
        return True
    except Exception as exc:
        print(f"{ROJO}⚠️ No se pudo guardar el progreso del reloj: {exc}{RESET}")
        return False


def guardar_progreso_reloj(reloj: GranRelojMaestro, ruta: Union[str, Path] = RUTA_SAVE_RELOJ) -> bool:
    try:
        datos = reloj.exportar_estado()
    except Exception as exc:
        print(f"{ROJO}⚠️ No se pudo guardar el progreso del reloj: {exc}{RESET}")
        return False
    return _escribir_save(ruta, datos)


def _guardado_valido(datos: Any) -> bool:
    if not isinstance(datos, dict):
        return False
    dias = _a_int(datos.get("dias_completados"))
    return (isinstance(datos.get("version"), int) and datos["version"] <= VERSION_SAVE
            and _a_int(datos.get("id_usuario")) is not None and dias is not None and dias >= 0)


def cargar_progreso_reloj(ruta: Union[str, Path] = RUTA_SAVE_RELOJ) -> Optional[JsonDict]:
    ruta = Path(ruta)
    for candidato in (ruta, ruta.with_name(ruta.name + ".bak")):
        if not candidato.exists():
            continue
        try:
            with candidato.open("r", encoding="utf-8") as f:
                datos = json.load(f)
        except (OSError, ValueError) as exc:
            print(f"{ROJO}⚠️ No se pudo leer {candidato}: {exc}{RESET}")
            continue
        if _guardado_valido(datos):
            if candidato != ruta:
                print(f"{AMARILLO}♻️ Se recuperó la partida desde la copia de seguridad.{RESET}")
            return datos
    return None


def resumen_partida_guardada(ruta: Union[str, Path] = RUTA_SAVE_RELOJ) -> Optional[JsonDict]:
    datos = cargar_progreso_reloj(ruta)
    if datos is None:
        return None
    dia = datos.get("dia_actual") or {}
    return {
        "club": datos.get("club", f"Equipo #{datos['id_usuario']}"), "id_usuario": int(datos["id_usuario"]),
        "temporada": int(datos.get("temp_actual", 1)), "fecha": dia.get("date", "Inicio de temporada"),
        "dias_completados": int(datos["dias_completados"]), "total_dias": int(datos.get("total_dias", 0)),
        "guardado_en": datos.get("guardado_en", ""), "completada": bool(datos.get("completada", False)),
    }


def existe_partida_guardada(ruta: Union[str, Path] = RUTA_SAVE_RELOJ) -> bool:
    return resumen_partida_guardada(ruta) is not None


def borrar_partida_guardada(ruta: Union[str, Path] = RUTA_SAVE_RELOJ) -> None:
    ruta = Path(ruta)
    for sufijo in ("", ".bak", ".tmp"):
        try:
            ruta.with_name(ruta.name + sufijo).unlink(missing_ok=True)
        except OSError:
            pass


def cambiar_club_guardado(conn: sqlite3.Connection, id_club_nuevo: int,
                          ruta_save: Union[str, Path] = RUTA_SAVE_RELOJ) -> bool:
    """Cambia el club que dirige el usuario SIN tocar el mundo: partidos, promedios, campeones, divisiones y cupos siguen
    igual; sólo cambian el club y su memoria de alineación. Sólo al comenzar una temporada (día 0): cambiar a mitad de
    año permitiría escapar de una mala campaña."""
    ruta_save = Path(ruta_save)
    datos = cargar_progreso_reloj(ruta_save)
    if datos is None:
        print(f"{ROJO}❌ No hay una partida guardada válida.{RESET}")
        return False
    if int(datos.get("dias_completados", 0)) != 0:
        print(f"{AMARILLO}⚠️ Sólo se puede cambiar de club al comenzar una temporada (día 0). "
              f"Terminá la temporada actual y confirmá el avance de año.{RESET}")
        return False
    fila = conn.execute("SELECT nombre FROM equipos WHERE id = ?", (int(id_club_nuevo),)).fetchone()
    if fila is None:
        print(f"{ROJO}❌ No existe el equipo #{id_club_nuevo}.{RESET}")
        return False
    anterior = datos.get("club", f"Equipo #{datos['id_usuario']}")
    try:
        carpeta_bk = ruta_save.parent / "backups"
        carpeta_bk.mkdir(parents=True, exist_ok=True)
        shutil.copy2(ruta_save, carpeta_bk / f"{ruta_save.name}.cambio_club.{datetime.now():%Y%m%d_%H%M%S}")
    except OSError:
        pass
    datos["id_usuario"], datos["club"] = int(id_club_nuevo), fila[0]
    datos["memoria_usuario"] = None
    datos.pop("memoria_usu", None)
    if not _escribir_save(ruta_save, datos):
        return False
    print(f"{VERDE}🔁 Ahora dirigís a {fila[0]} (antes: {anterior}). El mundo queda intacto: temporada "
          f"{datos.get('temp_actual')}, partidos, promedios, campeones y divisiones.{RESET}")
    return True


def limpiar_plantillas_nueva_carrera(conn: sqlite3.Connection) -> None:
    print(f"\n{CIAN}🧹 Limpiando expedientes disciplinarios y físicos de todas las competencias...{RESET}")
    existentes = {r[1] for r in conn.execute("PRAGMA table_info(jugadores)")}
    ceros = (
        "amarillas_acumuladas", "amarillas_liga", "amarillas_copa", "amarillas_internacional",
        "rojas_totales", "rojas_liga", "rojas_copa", "rojas_internacional",
        "suspension_liga", "suspension_copa", "suspension_internacional", "suspension_postpuesta",
        "suspension_fifa", "suspension_capitania",
        "incidencia", "duracion_baja_total", "falta_ritmo", "minutos_ritmo",
        "convocado", "minutos_jugados",
    )
    sets = [f"{col} = 0" for col in ceros if col in existentes]
    if "motivo_ausencia" in existentes:
        sets.append("motivo_ausencia = ''")
    if sets:
        with conn:
            conn.execute(f"UPDATE jugadores SET {', '.join(sets)}")
    print(f"{VERDE}✅ Plantillas con energía al 100% y expedientes limpios para la nueva temporada.{RESET}\n")