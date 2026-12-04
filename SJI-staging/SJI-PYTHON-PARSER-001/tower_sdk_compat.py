"""Partial Python reader for The Tower Tool Export JSON; not the official SDK."""
from __future__ import annotations
import argparse, json, math, re, sys
from pathlib import Path
from typing import Any

SDK_REFERENCE_VERSION="0.14.1"
SDK_SOURCE_COMMIT="9a95672578fa064d71ddd54fad2ce5027a310b3a"
DEFAULT_MAX_BYTES=25*1024*1024
UNSAFE={"__proto__","prototype","constructor"}
SECTION_FIELDS={
"workshop":("upgradeWorkshopLevel","upgradeWorkshopDefenseLevel","upgradeWorkshopUtilityLevel","enhancementLevel","enhancementDefenseLevel","enhancementUtilityLevel","presetUpgradeWorkshopLevel","presetUpgradeWorkshopDefenseLevel","presetUpgradeWorkshopUtilityLevel","presetEnhancementLevel","presetEnhancementDefenseLevel","presetEnhancementUtilityLevel","workshopPresetName","currentWorkshopPreset","totalWorkshopUpgradesBought","totalCoinsSpentWorkshop"),
"modules":("moduleCannonShards","moduleArmorShards","moduleGeneratorShards","moduleCoreShards","moduleRerollCurrency","moduleTickets","moduleAutoShatter","moduleAutoShatterRare","moduleEquipped","assistModuleSlots","slotLevels","hasMigratedModuleLevelsToSlots","inventory"),
"cards":("cardLevel","cardCount","cardUnlocked","cardActive","cardMasteryUnlocked","slotsUnlocked","cardsBoughtTotal","currentPreset","presetName","slotPresetCardInt","slotPresetCardAssignedBool"),
"labs":("labsUnlocked","researchLevel","researchPercentComplete","labLevel","labResearchInt","labActiveBool","labSpeedUpSpeed","labSpeedUpRemainingSeconds","researchesComplete","totalCoinsSpentOnResearch","favoriteLabs"),
"perks":("bannedPerksIndex","firstPerkIndex","firstTradeOffPerkIndex","autoPickPerk","autoPickOrder"),
"relics":("profileRelics","relicsUnlocked"),"battleHistory":("battleHistory",)}
class SaveReadError(ValueError): pass

def _reject_constant(value): raise SaveReadError(f"Invalid JSON numeric constant: {value}")
def _normalize(value,depth=0):
    if depth>100: raise SaveReadError("JSON save nesting exceeds 100 levels")
    if isinstance(value,list): return [_normalize(v,depth+1) for v in value]
    if isinstance(value,dict):
        out={}
        for key,item in value.items():
            if key in UNSAFE: raise SaveReadError(f"Unsafe JSON save key: {key}")
            camel=key[:1].lower()+key[1:]
            canonical="inventory" if depth==0 and camel=="moduleInventory" else camel
            if canonical in UNSAFE: raise SaveReadError(f"Unsafe JSON save key: {canonical}")
            if canonical in out: raise SaveReadError(f"Conflicting JSON save fields: {canonical}")
            out[canonical]=_normalize(item,depth+1)
        return out
    return value
def _finite(v): return isinstance(v,(int,float)) and not isinstance(v,bool) and math.isfinite(v)
def parse_tool_export_json(source,max_bytes=DEFAULT_MAX_BYTES):
    if isinstance(source,str): text=source.lstrip("\\ufeff"); encoded=source.encode("utf-8-sig")
    else:
        encoded=bytes(source)
        try: text=encoded.decode("utf-8-sig","strict")
        except UnicodeDecodeError as e: raise SaveReadError("Input is not valid UTF-8") from e
    if not isinstance(max_bytes,int) or isinstance(max_bytes,bool) or max_bytes<1: raise ValueError("max_bytes must be positive")
    if len(encoded)>max_bytes: raise SaveReadError("Export file exceeds configured size limit")
    if not text.lstrip(" \t\r\n").startswith(("{","[")): raise SaveReadError("Input is not JSON Tool Export data")
    try: raw=json.loads(text,parse_constant=_reject_constant)
    except (json.JSONDecodeError,RecursionError) as e: raise SaveReadError("Malformed JSON") from e
    if not isinstance(raw,dict): raise SaveReadError("Tool Export root must be an object")
    root=_normalize(raw)
    if "versionNumber" in root and not _finite(root["versionNumber"]): raise SaveReadError("versionNumber must be finite")
    for key in ("researchLevel","upgradeWorkshopLevel"):
        if key in root and (not isinstance(root[key],list) or not all(_finite(v) for v in root[key])):
            raise SaveReadError(f"{key} must be an array of finite numbers")
    for key in ("battleHistory","inventory"):
        if key in root and not isinstance(root[key],(list,dict)): raise SaveReadError(f"{key} must be array or object")
    if not any(k in root for k in ("researchLevel","battleHistory","upgradeWorkshopLevel","inventory")):
        raise SaveReadError("JSON does not contain The Tower save data")
    return root

def coerce_save_number(value,_seen=None):
    if value is None: return None
    if isinstance(value,bool): return 1.0 if value else 0.0
    if isinstance(value,(int,float)):\n        try: number=float(value)\n        except OverflowError: return None\n        return number if math.isfinite(number) else None
    if isinstance(value,str):
        token=value.strip()
        if not token: return 0.0
        try:
            number=float(int(token,0)) if token.lower().startswith(("0x","0b","0o")) else float(token)
            return number if math.isfinite(number) else None
        except ValueError: return None
    if isinstance(value,dict):
        seen=_seen if _seen is not None else set(); ident=id(value)
        if ident in seen or len(seen)>=64: return None
        seen.add(ident)
        try:
            if "__value" in value: return coerce_save_number(value["__value"],seen)
            if "value__" in value: return coerce_save_number(value["value__"],seen)
            if "mantissa" in value and "exponent" in value:
                a=coerce_save_number(value["mantissa"],seen); b=coerce_save_number(value["exponent"],seen)
                if a is None or b is None: return None
                n=a*(10**b); return n if math.isfinite(n) else None
        except (OverflowError,ValueError): return None
        finally: seen.remove(ident)
    return None

def read_save_list_items(raw):
    if isinstance(raw,list): return raw
    if not isinstance(raw,dict): return []
    items=raw.get("_items")
    if not isinstance(items,list): items=raw.get("items")
    if not isinstance(items,list): return []
    size=coerce_save_number(raw.get("_size"))
    return items if size is None else items[:max(0,math.floor(size))]

def find_battle_history_items(root):
    if not isinstance(root,dict): return None
    for key,value in root.items():
        if not re.search("battlehistory",key,re.I): continue
        if isinstance(value,list): return value
        if isinstance(value,dict) and (isinstance(value.get("_items"),list) or isinstance(value.get("items"),list)):
            return read_save_list_items(value)
    return None

def read_section_observations(root):
    result={}
    for name,keys in SECTION_FIELDS.items():
        fields={k:root[k] for k in keys if k in root}
        result[name]={"present":bool(fields),"presentFields":fields,"fieldCount":len(fields),
                      "interpretation":"RAW_SOURCE_OBSERVATION_NOT_TYPED_SDK_EXTRACTION"}
    live=find_battle_history_items(root)
    result["battleHistory"]["liveItemCount"]=len(live) if live is not None else None
    return result

def build_report(root,byte_length):
    return {"parser":{"name":"sji-python-towersdk-compat-reader","implementationVersion":"0.1.0",
                      "referenceSdk":SDK_REFERENCE_VERSION,"referenceCommit":SDK_SOURCE_COMMIT},
            "source":{"format":"official-tool-export-json","byteLength":byte_length},
            "status":{"jsonReader":"PYTHON_COMPAT_READER_EXECUTED","typedExtractorParity":"NOT_IMPLEMENTED",
                      "gameVersionCompatibility":"UNVERIFIED","sourceAuthority":"SUPPORTING_ONLY",
                      "decisionAuthority":"PLAYER_DECLARATION"},
            "root":root,"sectionObservations":read_section_observations(root)}
def main():
    p=argparse.ArgumentParser(description=__doc__); p.add_argument("file",type=Path); p.add_argument("--max-bytes",type=int,default=DEFAULT_MAX_BYTES)
    a=p.parse_args()
    try:
        raw=a.file.read_bytes(); root=parse_tool_export_json(raw,a.max_bytes)
        json.dump(build_report(root,len(raw)),sys.stdout,ensure_ascii=False,indent=2); sys.stdout.write("\n"); return 0
    except (OSError,SaveReadError,ValueError) as e: print(f"READ_FAILED: {e}",file=sys.stderr); return 2
if __name__=="__main__": raise SystemExit(main())
