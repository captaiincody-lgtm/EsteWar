extends Node
## Player progress, persistence (user://save.json) and derived stats.

const PATH := "user://estewar_save.json"
const SETTINGS_PATH := "user://estewar_settings.json"
var S: Dictionary = {}
var settings = {"music":0.6,"sfx":0.8,"on":true}

func _ready() -> void:
	S = load_save()
	var f = FileAccess.open(SETTINGS_PATH, FileAccess.READ)
	if f:
		var d = JSON.parse_string(f.get_as_text())
		if d is Dictionary: settings.merge(d, true)

func new_save() -> Dictionary:
	var chars = {}
	for cid in Data.CHAR_ORDER:
		chars[cid] = {"lvl":1,"xp":0,"tier":0,"up":{"hp":0,"dmg":0,"wpn":0,"spd":0,"dodge":0,"def":0}}
	return {"coins":0,"cleared":0,"clears":{},"chars":chars,"out":{"tier":0,"hp":0,"inc":0,"start":0},"gun":{"tier":0,"dmg":0,"rate":0,"range":0},"kills":0,"sel":1}

func load_save() -> Dictionary:
	var n = new_save()
	var f = FileAccess.open(PATH, FileAccess.READ)
	if f == null: return n
	var d = JSON.parse_string(f.get_as_text())
	if not (d is Dictionary): return n
	return merge_save(n, d)

func merge_save(n: Dictionary, d: Dictionary) -> Dictionary:
	for k in ["coins","cleared","kills","sel"]:
		if d.has(k): n[k] = int(d[k])
	if d.has("clears") and d["clears"] is Dictionary: n["clears"] = d["clears"]
	for k in ["out","gun"]:
		if d.has(k) and d[k] is Dictionary:
			for kk in n[k].keys():
				if d[k].has(kk): n[k][kk] = int(d[k][kk])
	if d.has("chars") and d["chars"] is Dictionary:
		for cid in Data.CHAR_ORDER:
			if d["chars"].has(cid):
				var c: Dictionary = d["chars"][cid]
				for kk in ["lvl","xp","tier"]:
					if c.has(kk): n["chars"][cid][kk] = int(c[kk])
				if c.has("up") and c["up"] is Dictionary:
					for kk in n["chars"][cid]["up"].keys():
						if c["up"].has(kk): n["chars"][cid]["up"][kk] = int(c["up"][kk])
	return n

func save() -> void:
	var f = FileAccess.open(PATH, FileAccess.WRITE)
	if f: f.store_string(JSON.stringify(S))

func save_settings() -> void:
	var f = FileAccess.open(SETTINGS_PATH, FileAccess.WRITE)
	if f: f.store_string(JSON.stringify(settings))

func export_code() -> String:
	return Marshalls.utf8_to_base64(JSON.stringify(S))
func import_code(code: String) -> bool:
	var txt = Marshalls.base64_to_utf8(code.strip_edges())
	var d = JSON.parse_string(txt)
	if not (d is Dictionary): return false
	S = merge_save(new_save(), d); save(); return true
func reset() -> void:
	S = new_save(); save()

# ---------------- derived stats ----------------
func char_stats(cid: String, d = null) -> Dictionary:
	var C: Dictionary = Data.CHARS[cid]
	if d == null: d = S["chars"][cid]
	var t: int = d["tier"]
	var w: Dictionary = C["weapons"][t]
	var u: Dictionary = d["up"]
	var lv = 1.0 + (d["lvl"] - 1) * Data.LVL_BONUS
	var st = {
		"hp": C["base"]["hp"] * pow(Data.T_HP, t) * (1.0 + 0.08 * u["hp"]) * lv,
		"dmg": C["base"]["dmg"] * pow(Data.T_DMG, t) * w.get("dm", 1.0) * (1.0 + 0.08 * u["dmg"]) * lv,
		"cd": C["base"]["cd"] * w.get("cdm", 1.0) / (1.0 + 0.04 * u["wpn"]),
		"crit": 0.01 * u["wpn"], "range": float(w["r"]), "speed": C["base"]["speed"] * (1.0 + 0.05 * u["spd"]),
		"dodge": 0.02 * u["dodge"], "armor": u["def"] * 6.0,
		"cost": round(C["base"]["cost"] * (1.0 + Data.T_COST * t) / 5.0) * 5.0, "cool": C["base"]["cool"], "w": w}
	st["dps"] = st["dmg"] * w.get("burst", 1) / st["cd"] * (1.0 + st["crit"])
	return st

func out_stats(o = null) -> Dictionary:
	if o == null: o = S["out"]
	var tm = 1.0 + 0.4 * o["tier"]
	var em = 1.0 + 0.35 * o["tier"]
	return {"hp": round(1000.0 * (1.0 + 0.12 * o["hp"]) * tm), "inc": (8.0 + 1.25 * o["inc"]) * em,
		"start": 120.0 + 40.0 * o["start"], "cap": round((500.0 + 100.0 * o["inc"]) * em)}

func gun_stats(g = null) -> Dictionary:
	if g == null: g = S["gun"]
	var G: Dictionary = Data.GUNS[g["tier"]]
	var dmg: float = Data.GUN_BASE_DMG * pow(Data.GUN_T_DMG, g["tier"]) * G["dm"] * (1.0 + 0.12 * g["dmg"])
	var cd: float = G["cd"] * pow(0.955, g["rate"])
	return {"dmg": dmg, "cd": cd, "dps": dmg / cd, "range": round(G["range"] * 0.5 * (1.0 + 0.08 * g.get("range", 0))), "G": G}
