#!/usr/bin/env python3
"""Migración ORG-01 reproducible/idempotente usando inventario y SHA-256.
Solo copia documentos clasificados; nunca abre contenido privado ni borra originales.
"""
from __future__ import annotations
import argparse, csv, hashlib, os, re, shutil, ntpath
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
SOURCE=ROOT/"Actualizacion_2026-10-24_Codex"
ARCHIVE=ROOT/"07_ARCHIVO_HISTORICO/NQP26-ORG-01_RESPALDO_TEMPORAL/Actualizacion_2026-10-24_Codex"
INVENTORY=ROOT/"app/docs/actualizacion-seguridad/NQP26-ORG-01_MATRIZ_MIGRACION_DOCUMENTAL.csv"
EQUIVALENCES=ROOT/"app/docs/actualizacion-seguridad/NQP26-ORG-01_EQUIVALENCIAS_RUTAS.csv"
MANIFEST=ROOT/"03_REPORTES/NQP26-ORG-01_MANIFIESTO_MIGRACION.csv"
PRIVATE_EXT={".sqlite",".sqlite3",".db",".db-wal",".db-shm",".sqlite-wal",".sqlite-shm",".key",".pem",".p12",".pfx"}
GENERATED={".git","node_modules","dist","dist-node","dist-client",".next",".vite","cache","coverage","playwright-report","test-results","standalone","distribution"}
TEXT={".md",".csv",".txt",".ps1"}
def sha(p:Path)->str:
 h=hashlib.sha256()
 with p.open("rb") as f:
  for b in iter(lambda:f.read(1024*1024),b""): h.update(b)
 return h.hexdigest().upper()
def rel_source(raw:str)->Path:
 marker="Actualizacion_2026-10-24_Codex"; s=raw.replace("/","\\"); i=s.lower().find((marker+"\\").lower())
 return Path(*s[i+len(marker)+1:].split("\\")) if i>=0 else Path()
def classify(rel:Path)->tuple[str,str]:
 parts=[x.lower() for x in rel.parts]; name=parts[-1] if parts else ""; ext=Path(name).suffix.lower()
 if name in {".env",".env.local",".env.production","credentials.json","secrets.json"} or ext in PRIVATE_EXT:
  return "PRIVADO_PRESERVADO","Excluido por metadata de nombre/extensión; contenido no leído"
 if any(x in GENERATED or x.startswith("node_modules") for x in parts):
  return "REGENERABLE_PRESERVADO","Caché/build/dependencia excluida del árbol documental"
 if len(parts)>1 and parts[0]=="04_evidencias" and re.match(r"^(nutrequine-|nqp\d+-test-)",parts[1]):
  return "E2E_TEMPORAL_PRESERVADO","Fixture temporal conservado solo en respaldo histórico"
 top=parts[0] if parts else ""
 base={"00_direccion":"07_ARCHIVO_HISTORICO/NQP26/CONTROL_KIT_ORIGEN/DIRECCION","02_tareas":"01_ESPECIFICACIONES/NQP26/TAREAS","01_fuentes":"01_ESPECIFICACIONES/NQP26/FUENTES","03_reportes":"03_REPORTES/NQP26","05_bitacora":"05_BITACORA/NQP26","06_github":"07_ARCHIVO_HISTORICO/NQP26/GITHUB","07_scripts":"02_DESARROLLO/NQP26/SCRIPTS","08_plantillas":"02_DESARROLLO/NQP26/PLANTILLAS"}
 if rel.as_posix().lower()=="leeme_primero.md": return "MIGRAR","07_ARCHIVO_HISTORICO/NQP26/CONTROL_KIT_ORIGEN/LEEME_PRIMERO.md"
 if rel.as_posix().lower()=="plan codex 41 tareas.zip": return "MIGRAR","01_ESPECIFICACIONES/NQP26/PAQUETES/PLAN CODEX 41 TAREAS.zip"
 if top=="04_evidencias":
  if ext not in {".md",".csv",".txt"}: return "EVIDENCIA_NO_DOCUMENTAL_PRESERVADA","Formato/log/captura excluido de migración"
  if "frontend-08" in parts or any(re.match(r"\d{4}-\d\d-\d\d",x) for x in parts): return "EVIDENCIA_GENERADA_PRESERVADA","Salida sintética conservada en respaldo histórico"
  return "MIGRAR","04_EVIDENCIAS/NQP26/"+rel.relative_to("04_EVIDENCIAS").as_posix()
 if top in base and Path(rel.name).suffix.lower() in {".md",".csv",".txt",".ps1",".zip"}:
  return "MIGRAR",base[top]+"/"+rel.name
 return "HISTORICO_PRESERVADO","Tipo/ruta ambigua; conservado en el respaldo histórico"
def canonical_matches(dest:Path,expected:str,rel:Path,mapped:dict,src:Path)->bool:
 if not dest.is_file(): return False
 if sha(dest)==expected:return True
 if dest.suffix.lower() not in TEXT:return False
 try:
  if dest.read_text(encoding="utf-8")==src.read_text(encoding="utf-8"):return True
  with dest.open("r",encoding="utf-8",newline="") as f:text=f.read()
  for e in mapped.get(str(rel).lower(),[]):
   old=e.get("Referencia",""); new=e.get("ReferenciaTrasMigracion","")
   if old and new:
    rewritten=os.path.relpath(ROOT/Path(e.get("_actual_dest",new)),dest.parent).replace(os.sep,"/")
    text=text.replace(rewritten,old)
  return hashlib.sha256(text.encode("utf-8")).hexdigest().upper()==expected
 except (UnicodeDecodeError,OSError): return False
def main():
 ap=argparse.ArgumentParser();ap.add_argument("--apply",action="store_true");ap.add_argument("--limit",type=int,default=0);ap.add_argument("--retire-source",action="store_true");a=ap.parse_args()
 source=SOURCE if SOURCE.is_dir() else ARCHIVE
 if not source.is_dir():raise SystemExit("No se encuentra el origen ni el respaldo histórico")
 with INVENTORY.open(encoding="utf-8-sig",newline="") as f: rows=list(csv.DictReader(f))
 with EQUIVALENCES.open(encoding="utf-8-sig",newline="") as f:eq=list(csv.DictReader(f))
 prior={}
 if MANIFEST.exists():
  with MANIFEST.open(encoding="utf-8-sig",newline="") as f:
   for x in csv.DictReader(f):prior[rel_source(x.get("RutaOriginal","")).as_posix().lower()]=x
 mapped={}
 for e in eq:
  r=rel_source(e.get("Fuente",""))
  if r:
   e=dict(e); ref=e.get("Referencia","").split("#",1)[0].split("?",1)[0]
   target=Path(*ntpath.normpath(ntpath.join(str(r.parent),ref)).replace(chr(92),"/").split("/"))
   targetrow=prior.get(target.as_posix().lower(),{})
   if targetrow.get("Estado","").startswith(("MIGRADO","YA_MIGRADO")) and targetrow.get("Destino"):e["_actual_dest"]=targetrow["Destino"]
   mapped.setdefault(str(r).lower(),[]).append(e)
 app_docs={}
 for path in (ROOT/"app/docs").rglob("*"):
  if path.is_file(): app_docs.setdefault(sha(path),str(path.relative_to(ROOT)).replace(os.sep,"/"))
 result=[]; copied=0
 for row in rows:
  rel=rel_source(row["RutaOriginal"])
  if not rel.parts:
   result.append([row["RutaOriginal"],"","","","","FUERA_ORIGEN","Ruta no está bajo el origen esperado"]);continue
  status,info=classify(rel); dest_rel=info if status=="MIGRAR" else ""; note=info if status!="MIGRAR" else ""
  src=source/rel
  if status=="MIGRAR":
   expected=row.get("SHA256","").upper()
   if not src.is_file():status="ORIGEN_AUSENTE";note="No se encontró el archivo fuente";dest_rel=""
   elif expected and sha(src)!=expected:status="HASH_ORIGEN_DIVERGENTE";note="El origen no coincide con su huella inventariada";dest_rel=""
   else:
    previous=prior.get(rel.as_posix().lower(),{})
    previous_dest=previous.get("Destino","")
    previous_path=ROOT/Path(previous_dest) if previous_dest else None
    trusted_previous=(previous.get("SHA256Origen","").upper()==expected and previous.get("Estado","").startswith(("MIGRADO","YA_MIGRADO","DUPLICADO_EXACTO")) and previous.get("SHA256Destino") and previous_path and previous_path.is_file() and sha(previous_path)==previous.get("SHA256Destino"))
   if status=="MIGRAR" and trusted_previous:
    status=previous["Estado"];dest_rel=previous_dest;note=previous.get("Nota","Migración anterior verificada; hash destino coincide")
   elif status=="MIGRAR" and expected in app_docs:
    status="DUPLICADO_EXACTO_EN_APP_DOCS";dest_rel=app_docs[expected];note="Contenido exacto ya existe en la documentación técnica versionable"
    previous=prior.get(rel.as_posix().lower(),{});old_dest=previous.get("Destino","")
    if old_dest and not old_dest.replace(chr(92),"/").startswith("app/docs/"):
     old_path=ROOT/Path(old_dest)
     if old_path.is_file() and sha(old_path)==expected:old_path.unlink()
   elif status=="MIGRAR" and a.limit and copied>=a.limit and not a.apply:status="PENDIENTE_LOTE"
   elif status=="MIGRAR" and not a.apply:status="ELEGIBLE"
   elif status=="MIGRAR":
    dest=ROOT/Path(dest_rel); dest.parent.mkdir(parents=True,exist_ok=True)
    if dest.exists() and not canonical_matches(dest,expected,rel,mapped,src):
     candidate=dest.with_name(dest.stem+"__VARIANTE_"+expected[:8]+dest.suffix)
     if candidate.exists() and not canonical_matches(candidate,expected,rel,mapped,src):
      previous=prior.get(rel.as_posix().lower(),{})
      same_recorded=previous.get("Destino","").replace(chr(92),"/").lower()==str(candidate.relative_to(ROOT)).replace(chr(92),"/").lower()
      if same_recorded and previous.get("Estado")=="CONFLICTO_DESTINO":
       preserved=candidate.with_name(candidate.stem+"__MIGRACION_PREVIA_"+sha(candidate)[:8]+candidate.suffix)
       if preserved.exists():
        status="CONFLICTO_DESTINO";note="La variante previa ya fue preservada; no se sobrescribió";dest_rel=str(candidate.relative_to(ROOT));dest=None
       else:
        shutil.move(str(candidate),str(preserved));dest=candidate;dest_rel=str(candidate.relative_to(ROOT))
      else:
       status="CONFLICTO_DESTINO";note="La variante con sufijo SHA ya existe y no coincide; preservada sin sobrescribir";dest_rel=str(candidate.relative_to(ROOT)); dest=None
     else:dest=candidate;dest_rel=str(candidate.relative_to(ROOT))
    if status!="CONFLICTO_DESTINO":
     equivalent=canonical_matches(dest,expected,rel,mapped,src)
     if equivalent:
      previous=prior.get(rel.as_posix().lower(),{})
      previous_digest=previous.get("SHA256Destino","")
      if sha(dest)!=expected and not (previous_digest and previous_digest==sha(dest) and previous.get("Estado","").startswith(("MIGRADO","YA_MIGRADO"))):
       shutil.copy2(src,dest);copied+=1
      status="YA_MIGRADO_HASH_VERIFICADO"
     else:
      shutil.copy2(src,dest)
      if sha(dest)!=expected:dest.unlink(missing_ok=True);status="HASH_COPIA_DIVERGENTE";note="La copia no coincide con SHA-256 de origen"
      else:status="MIGRADO_HASH_VERIFICADO";copied+=1
     # Only operational control/spec/script copies get reference rewrites; frozen reports/evidence remain byte-exact.
     if status in {"MIGRADO_HASH_VERIFICADO","YA_MIGRADO_HASH_VERIFICADO"} and rel.parts[0].lower() in {"00_direccion","01_fuentes","02_tareas","07_scripts","08_plantillas"} and dest.suffix.lower() in TEXT:
      try:
       with dest.open("r",encoding="utf-8",newline="") as f:text=f.read()
       updated=text
       for e in mapped.get(str(rel).lower(),[]):
        old=e.get("Referencia","");new=e.get("ReferenciaTrasMigracion","")
        if old and new and old in updated:updated=updated.replace(old,os.path.relpath(ROOT/Path(e.get("_actual_dest",new)),dest.parent).replace(os.sep,"/"))
       if updated!=text:
        with dest.open("w",encoding="utf-8",newline="") as f:f.write(updated)
      except (UnicodeDecodeError,OSError):pass
  row["RutaPropuesta"]=dest_rel or row.get("RutaPropuesta","")
  row["AccionPropuesta"]="Duplicado exacto: se conserva en app/docs y el original en el archivo" if status=="DUPLICADO_EXACTO_EN_APP_DOCS" else ("Migración documental verificada" if status.startswith(("MIGRADO","YA_MIGRADO")) else ("Preservar fuera del árbol documental" if "PRESERVADO" in status else row.get("AccionPropuesta","")))
  row["EstadoVerificacion"]=status
  target=ROOT/Path(dest_rel) if dest_rel and (status.startswith(("MIGRADO","YA_MIGRADO")) or status=="DUPLICADO_EXACTO_EN_APP_DOCS") else None
  desthash=sha(target) if target and target.is_file() and status!="PRIVADO_PRESERVADO" else ""
  result.append([row["RutaOriginal"],dest_rel if (status.startswith(("MIGRADO","YA_MIGRADO")) or status=="DUPLICADO_EXACTO_EN_APP_DOCS") else "",row.get("SHA256","") if status!="PRIVADO_PRESERVADO" else "",desthash,"",status,note or row.get("Justificacion","")])
 if a.apply:
  with INVENTORY.open("w",encoding="utf-8-sig",newline="") as f:w=csv.DictWriter(f,fieldnames=rows[0].keys());w.writeheader();w.writerows(rows)
 MANIFEST.parent.mkdir(parents=True,exist_ok=True)
 migrated=[x for x in result if x[5] in {"MIGRADO_HASH_VERIFICADO","YA_MIGRADO_HASH_VERIFICADO","DUPLICADO_EXACTO_EN_APP_DOCS"}]
 with MANIFEST.open("w",encoding="utf-8-sig",newline="") as f:w=csv.writer(f);w.writerow(["RutaOriginal","Destino","SHA256Origen","SHA256Destino","Referencia","Estado","Nota"]);w.writerows(migrated)
 counts={}
 for x in result:counts[x[5]]=counts.get(x[5],0)+1
 print(f"filas={len(rows)} copias_nuevas={copied} equivalencias={len(eq)} estados={counts}")
 if a.retire_source:
  if not a.apply:raise SystemExit("--retire-source requiere --apply")
  blocked=[x for x in result if x[5] in {"ELEGIBLE","PENDIENTE_LOTE","ORIGEN_AUSENTE","HASH_ORIGEN_DIVERGENTE","HASH_COPIA_DIVERGENTE","CONFLICTO_DESTINO"}]
  if blocked:raise SystemExit(f"Retirada cancelada: {len(blocked)} filas no resueltas")
  if source==ARCHIVE:print("Origen ya retirado; no se movió de nuevo.");return
  if ARCHIVE.exists():raise SystemExit(f"Destino histórico ya existe; no sobrescribir: {ARCHIVE}")
  private=[rel_source(x["RutaOriginal"]) for x in rows if x.get("EstadoVerificacion")=="PRIVADO_PRESERVADO"]
  unsafe=[str(x) for x in private if len(x.parts)<2 or x.parts[0].lower()!="04_evidencias" or not re.match(r"^(nutrequine-|nqp\d+-test-)",x.parts[1].lower())]
  if unsafe:raise SystemExit(f"Retirada cancelada: {len(unsafe)} privados no confinados a fixtures E2E; no se movieron")
  ARCHIVE.parent.mkdir(parents=True,exist_ok=True);shutil.move(str(source),str(ARCHIVE));print(f"Respaldo histórico: {ARCHIVE.relative_to(ROOT)}")
if __name__=="__main__":main()


