extends Node2D
## One mission: simulation (fixed 60 Hz ticks), rendering, camera, HUD and input.
signal finished(result: Dictionary)

const STEP := 1.0 / 60.0
const HUD_H := 112.0
const PROJ_SPEED := {"rock":560.0,"arrow":700.0,"bolt":800.0,"bullet":1500.0,"pellet":1200.0,"plasma":820.0,"zap":520.0,"shell":420.0,"money":470.0,"rocket":620.0}
const PROJ_ARC := {"rock":40.0,"arrow":26.0,"bolt":12.0,"shell":90.0,"money":55.0,"rocket":20.0}

var headless = false
var m = 1
var M: Dictionary
var O: Dictionary
var Gs: Dictionary
var units: Array = []
var robots: Array = []
var projs: Array = []
var fx: Array = []
var texts: Array = []
var money = 0.0
var time = 0.0
var speed = 1.0
var paused = false
var base_hp = 1.0
var base_max = 1.0
var base_flash = 0.0
var fac_hp = 1.0
var fac_max = 1.0
var fac_flash = 0.0
var cool = {}
var gun_cd = 0.0
var gun_ang = -0.15
var gun_recoil = 0.0
var firing = false
var aim = {"x": 650.0, "y": 426.0, "manual": false}
var cam_x = 0.0
var cam_z = 0.8
var spawn_t = 2.5
var boss_spawned = false
var boss: Ent = null
var overdrive = false
var over = false
var shake = 0.0
var door = 0.0
var xp = {}
var lvl_ups: Array = []
var kills = 0
var banner_txt = ["", ""]
var banner_life = 0.0
var stats = {}
var gun_k = 1.0
var auto_aim = null
var result: Dictionary = {}
var rt = 0.0
var keys = {}
var drag = null
var last_speed = 1.0

# nodes
var cam: Camera2D
var sky_rect: TextureRect
var far_sp: Sprite2D
var mid_sp: Sprite2D
var near_sp: Sprite2D
var clouds: Array = []
var out_sp: Sprite2D
var out_live: Sprite2D
var out_glow: Sprite2D
var fac_sp: Sprite2D
var gear_sp: Sprite2D
var shutter_sp: Sprite2D
var dollar_sp: Sprite2D
var gun_sp: Sprite2D
var ped_sp: Sprite2D
var p_back: Painter
var p_corpse: Painter
var p_fx: Painter
var p_glow: Painter
var p_top: Painter
var hud: CanvasLayer
var hud_paint: PainterCtl
var hud_money: Label
var hud_money_sub: Label
var deploy_btns = {}
var gun_btn: Button
var gun_cd_bar: ColorRect
var banner_a: Label
var banner_b: Label
var pause_lbl: Label
var speed_btns = []
var units_root: Node2D

# ======================================================================
func setup(mission: int, is_headless := false) -> void:
	headless = is_headless; m = mission
	M = Data.build_mission(m); O = Save.out_stats(); Gs = Save.gun_stats()
	money = O["start"]; base_hp = O["hp"]; base_max = O["hp"]; fac_hp = M["factory_hp"]; fac_max = M["factory_hp"]
	for cid in Data.CHAR_ORDER:
		cool[cid] = 0.0; xp[cid] = 0; stats[cid] = Save.char_stats(cid)
	units_root = Node2D.new(); add_child(units_root)
	if not headless: _build_visuals()
	calibrate_gun()
	banner("MISSION %d: %s" % [m, M["name"]], ("New robot: " + ", ".join(M["new_types"].map(func(t): return Data.ROBOTS[t]["n"]))) if M["new_types"].size() > 0 and m > 1 else "Destroy the robot factory!")
	if not headless:
		Sound.world = self
		Sound.battle_music(Save.S["out"]["tier"]); Sound.sfx("start")

func banner(a: String, b: String) -> void:
	banner_txt = [a, b]; banner_life = 3.2

# ---------------------------------------------------------------- visuals
func _build_visuals() -> void:
	var bg: int = M["bg"]
	var sky = CanvasLayer.new(); sky.layer = -100; add_child(sky)
	sky_rect = TextureRect.new(); sky_rect.texture = Art.tex("bg/bg%d_sky.webp" % bg); sky_rect.set_anchors_preset(Control.PRESET_FULL_RECT)
	sky_rect.expand_mode = TextureRect.EXPAND_IGNORE_SIZE; sky_rect.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED; sky.add_child(sky_rect)
	far_sp = _layer("bg/bg%d_far.webp" % bg, -60); mid_sp = _layer("bg/bg%d_mid.webp" % bg, -40); near_sp = _layer("bg/bg%d_near.webp" % bg, -30)
	var night: bool = bg >= 4
	for i in 12:
		var c = Sprite2D.new(); c.texture = Art.tex("fx/cloud%d.webp" % (i % 3)); c.z_index = -50
		c.modulate = Color(0.3, 0.34, 0.45, 0.5) if night else Color(1, 1, 1, 0.8)
		var s = randf_range(0.35, 0.8); c.scale = Vector2(s, s); c.position = Vector2(randf_range(0, Data.WORLD_W), randf_range(-260, 230))
		c.set_meta("v", randf_range(6, 16)); add_child(c); clouds.append(c)
	var ot: int = Save.S["out"]["tier"]
	out_sp = Sprite2D.new(); Art.setup_sprite(out_sp, "bases", "outpost_%d" % ot, Data.BASE_SC); out_sp.position = Vector2(0, Data.GROUND); out_sp.z_index = -10; add_child(out_sp)
	out_live = Sprite2D.new(); var lk = "outpost_%d_live" % ot
	out_live.texture = Art.tex("bases/%s.webp" % lk); out_live.centered = false; out_live.hframes = int(Art.meta["bases"][lk]["frames"])
	out_live.offset = -Art.origin("bases", lk); var ls = Data.BASE_SC / Art.scale_of("bases", lk); out_live.scale = Vector2(ls, ls)
	out_live.position = Vector2(0, Data.GROUND); out_live.z_index = -9; add_child(out_live)
	if ot >= 6:
		out_glow = Sprite2D.new(); Art.setup_sprite(out_glow, "bases", "outpost_%d_glow" % ot, Data.BASE_SC); out_glow.position = Vector2(0, Data.GROUND); out_glow.z_index = -8
		var mat = CanvasItemMaterial.new(); mat.blend_mode = CanvasItemMaterial.BLEND_MODE_ADD; out_glow.material = mat; add_child(out_glow)
	var fx0 = Data.EBASE_X - 8 * Data.BASE_SC
	fac_sp = Sprite2D.new(); Art.setup_sprite(fac_sp, "bases", "goldtower" if M["boss"] else "factory", Data.BASE_SC); fac_sp.position = Vector2(fx0, Data.GROUND); fac_sp.z_index = -10; add_child(fac_sp)
	p_back = _painter(-9, _draw_back)
	if not M["boss"]:
		shutter_sp = Sprite2D.new(); Art.setup_sprite(shutter_sp, "bases", "shutter", Data.BASE_SC); shutter_sp.position = Vector2(fx0 + 8 * Data.BASE_SC, Data.GROUND - 84 * Data.BASE_SC); shutter_sp.z_index = -8; add_child(shutter_sp)
		gear_sp = Sprite2D.new(); Art.setup_sprite(gear_sp, "bases", "gear", Data.BASE_SC); gear_sp.position = Vector2(fx0 + 126 * Data.BASE_SC, Data.GROUND - 60 * Data.BASE_SC); gear_sp.z_index = -7; add_child(gear_sp)
	else:
		dollar_sp = Sprite2D.new(); Art.setup_sprite(dollar_sp, "bases", "dollar", Data.BASE_SC); dollar_sp.position = Vector2(fx0 + 96 * Data.BASE_SC, Data.GROUND - 200 * Data.BASE_SC); dollar_sp.z_index = -7; add_child(dollar_sp)
	p_corpse = _painter(50, _draw_corpses)
	units_root.z_index = 0
	var gt: int = Save.S["gun"]["tier"]
	ped_sp = Sprite2D.new(); Art.setup_sprite(ped_sp, "guns", "pedestal_%d" % gt, Data.GUN_SC); ped_sp.z_index = 150; add_child(ped_sp)
	gun_sp = Sprite2D.new(); Art.setup_sprite(gun_sp, "guns", "gun_%d_1" % gt, Data.GUN_SC); gun_sp.z_index = 151; add_child(gun_sp)
	p_fx = _painter(200, _draw_fx)
	p_glow = _painter(210, _draw_glow); var gm = CanvasItemMaterial.new(); gm.blend_mode = CanvasItemMaterial.BLEND_MODE_ADD; p_glow.material = gm
	p_top = _painter(220, _draw_top)
	cam = Camera2D.new(); add_child(cam); cam.make_current()
	_build_hud()
	_update_camera()

func _layer(path: String, z: int) -> Sprite2D:
	var s = Sprite2D.new(); s.texture = Art.tex(path); s.centered = false; s.scale = Vector2(0.8, 0.8); s.z_index = z; add_child(s); return s
func _painter(z: int, f: Callable) -> Painter:
	var p = Painter.new(); p.fn = f; p.z_index = z; add_child(p); return p

# ======================================================================
# simulation
func base_y(e: Ent) -> float:
	return Data.GROUND - e.lane * 0.6
func ey(e: Ent) -> float:
	if e.kind == "char": return base_y(e) - 34.0 * Data.US
	var b: Array = Data.RBOX[e.type]; var s: float = e.R["s"] * Data.US
	return base_y(e) - ((40.0 if e.R.get("fly", false) else 0.0) + b[0]) * s
func hitbox(e: Ent) -> Rect2:
	if e.kind == "char": return Rect2(e.position.x - 11 * Data.US, base_y(e) - 70 * Data.US, 22 * Data.US, 70 * Data.US)
	var b: Array = Data.RBOX[e.type]; var s: float = e.R["s"] * Data.US; var cy = ey(e)
	return Rect2(e.position.x - b[1] * s, cy - b[2] * s, 2 * b[1] * s, 2 * b[2] * s)

func spawn_char(cid: String) -> bool:
	if over: return false
	var st: Dictionary = stats[cid]
	if cool[cid] > 0 or money < st["cost"]: return false
	money -= st["cost"]; cool[cid] = st["cool"]
	if not headless: Sound.sfx("deploy", Vector2(Data.PBASE_X, Data.GROUND))
	var e = Ent.new(); e.team = 0; e.kind = "char"; e.type = cid; e.tier = Save.S["chars"][cid]["tier"]
	e.w = st["w"]; e.cat = "thrust" if e.w["k"] in Data.MELEE_THRUST else ("melee" if e.w["kind"] == "melee" else "ranged")
	e.position.x = Data.PBASE_X - 40; e.lane = randf_range(0, 16); e.hp = st["hp"]; e.maxhp = st["hp"]; e.dmg = st["dmg"]; e.cd = st["cd"]; e.cdT = 0.3
	e.rng = st["range"]; e.speed = st["speed"] * Data.MARCH; e.dodge = st["dodge"]; e.armor = st["armor"]; e.crit = st["crit"]
	e.t = randf_range(0, 5); e.atkDur = clamp(st["cd"] * 0.85, 0.28, 0.62)
	if not headless: e.setup_visual()
	units_root.add_child(e); units.append(e); return true

func spawn_robot(type: String, x := -1.0) -> Ent:
	var R: Dictionary = Data.ROBOTS[type]; var sc: float = M["scale"]
	if R.has("swarm") and x < 0:
		var last: Ent = null
		for i in int(R["swarm"]): last = spawn_robot(type, Data.EBASE_X + 50 + i * 14)
		return last
	var e = Ent.new(); e.team = 1; e.kind = "robot"; e.type = type; e.R = R
	e.position.x = x if x >= 0 else Data.EBASE_X + 50; e.lane = randf_range(0, 16)
	e.hp = R["hp"] * sc; e.maxhp = e.hp; e.dmg = R["dmg"] * sc; e.cd = R["cd"]; e.cdT = 0.6; e.rng = R["r"]; e.speed = R["sp"] * Data.MARCH
	e.armor = R.get("def", 0.0); e.t = randf_range(0, 5); e.atkDur = clamp(R["cd"] * 0.7, 0.3, 0.7); e.summonT = 10.0 if R.get("boss", false) else 6.0
	e.spawn = 1.0 if x >= 0 else 0.0
	if R.get("boss", false):
		e.hp = R["hp"] * sc * [0.6, 1.15, 1.5, 1.85][M["boss_level"] - 1]; e.maxhp = e.hp; boss = e
	if x < 0: door = 1.0
	if not headless: e.setup_visual()
	units_root.add_child(e); robots.append(e); return e

func pick_robot() -> String:
	var pool: Dictionary = M["pool"]; var tot = 0.0
	for k in pool: tot += pool[k]
	var r = randf() * tot
	for k in pool:
		r -= pool[k]
		if r <= 0: return k
	return "tincan"

func foes_of(e: Ent) -> Array:
	return robots if e.team == 0 else units

func find_target(e: Ent) -> Array:
	var dir = 1.0 if e.team == 0 else -1.0
	var best = null; var bd = 1e9
	for f in foes_of(e):
		if f.dead: continue
		var dx: float = (f.position.x - e.position.x) * dir
		if dx > -12 and dx < bd: bd = dx; best = f
	var base_d: float = (Data.EBASE_X - e.position.x) if e.team == 0 else (e.position.x - Data.PBASE_X)
	if best == null or base_d < bd: return ["base", base_d]
	return [best, bd]

func update_entity(e: Ent, dt: float) -> void:
	e.t += dt; e.flash = max(0, e.flash - dt * 5); e.hit = max(0, e.hit - dt * 5); e.cdT -= dt; e.spawn = min(1, e.spawn + dt * 3); e.open = max(0, e.open - dt * 1.5)
	if e.atk > 0:
		e.atk += dt / e.atkDur
		if e.atk >= 1: e.atk = 0
	if e.pend != null:
		e.pend["t"] -= dt
		if e.pend["t"] <= 0:
			var p = e.pend; e.pend = null; melee_hit(e, p["tgt"])
	var dir = 1.0 if e.team == 0 else -1.0
	if e.kbv > 0:
		e.position.x -= dir * e.kbv * dt; e.kbv = max(0, e.kbv - dt * 500); e.walking = false; return
	if e.kind == "robot":
		if e.R.has("heal"):
			e.special -= dt
			if e.special <= 0:
				e.special = 1
				for o in robots:
					if not o.dead and o != e and absf(o.position.x - e.position.x) < 140 and o.hp < o.maxhp:
						o.hp = min(o.maxhp, o.hp + o.maxhp * e.R["heal"]); _sfx("heal", o.position)
						fx.append({"k":"heal","x1":e.position.x,"y1":ey(e) - 10,"x2":o.position.x,"y2":ey(o),"life":0.35}); fx.append({"k":"plus","x":o.position.x,"y":ey(o) - 14,"life":0.8})
		if e.R.has("spawns"):
			e.summonT -= dt
			if e.summonT <= 0:
				e.summonT = 6; e.open = 1; var d = spawn_robot(e.R["spawns"], e.position.x); d.lane = e.lane; d.spawn = 0.3
		if e.R.get("boss", false):
			e.summonT -= dt
			if e.summonT <= 0:
				e.summonT = 16; spawn_robot("goldguard", e.position.x + 30)
				if M["boss_level"] >= 3: spawn_robot("goldguard", e.position.x + 60)
				txt(e.position.x, ey(e) - 90, "\"Security!\"", Color("#ffd35a"), 16)
	if e.burst > 0:
		e.burstT -= dt
		if e.burstT <= 0:
			var tg = find_target(e)
			if tg[1] - 14 <= e.rng: fire_shot(e, tg[0]); e.atk = 0.001
			e.burst -= 1; e.burstT = 0.09
	var tg = find_target(e)
	if e.kind == "robot" and e.R.get("blink", false):
		e.blinkT -= dt
		if e.blinkT <= 0 and tg[1] > 60 and tg[1] < 320:
			e.blinkT = 4.5; _sfx("blink", e.position, -2)
			fx.append({"k":"ring","x":e.position.x,"y":ey(e),"r":4.0,"R":28.0,"life":0.3,"col":Color("#c86bff")}); spark(e.position.x, ey(e), Color("#e05cff"), 8, 120)
			e.position.x += dir * min(120.0, tg[1] - 30)
			fx.append({"k":"ring","x":e.position.x,"y":ey(e),"r":4.0,"R":28.0,"life":0.3,"col":Color("#c86bff")})
	if tg[1] - 14 <= e.rng:
		e.walking = false
		if e.cdT <= 0 and e.pend == null:
			e.cdT = e.cd * randf_range(0.92, 1.08); e.atk = 0.001; do_attack(e, tg[0])
	elif e.pend == null:
		e.walking = true; var sp = e.speed * dt * (0.6 if e.spawn < 1 else 1.0); e.position.x += dir * sp
		e.step += sp
		var stride = 1e9 if (e.kind == "robot" and e.R.get("fly", false)) else (22.0 * e.R["s"] if e.kind == "robot" else 24.0)
		if e.step > stride:
			e.step = 0
			dust(e.position.x - dir * 4, base_y(e), 3 if (e.kind == "robot" and e.R["s"] > 1.4) else 1, min(2.2, e.R["s"]) if e.kind == "robot" else 1.0)
			if e.kind == "robot" and (e.R.get("boss", false) or e.type in ["titan","jugg"]): shake = min(6, shake + 1.4)
	if e.team == 0: e.position.x = clamp(e.position.x, Data.PBASE_X - 50, Data.EBASE_X - 6)
	else: e.position.x = max(e.position.x, Data.PBASE_X + 6)

func do_attack(e: Ent, t) -> void:
	if e.kind == "robot" and e.R.has("bomb"):
		var x = e.position.x - 28; boom(x, Data.GROUND - 20, e.R["bomb"], Color("#ff6a2a"))
		for f in units:
			if not f.dead and absf(f.position.x - x) < e.R["bomb"]: deal_dmg(e, f, e.dmg)
		if absf(Data.PBASE_X - x) < e.R["bomb"]: deal_dmg(e, "base", e.dmg)
		debris(e.position.x, ey(e), Color("#2a2a30"), 8, 1.0); e.dead = true; e.no_bounty = true; return
	var ranged: bool = e.R.has("proj") if e.kind == "robot" else (e.w["kind"] == "ranged")
	if not ranged:
		if e.kind == "char": _sfx("swing", e.position, -1)
		e.pend = {"t": e.atkDur * (0.44 if e.cat == "thrust" else 0.42), "tgt": t}; return
	fire_shot(e, t)
	if e.kind == "char" and e.w.has("burst"): e.burst = e.w["burst"] - 1; e.burstT = 0.09

func melee_hit(e: Ent, t) -> void:
	if e.dead: return
	if typeof(t) != TYPE_STRING and (not is_instance_valid(t) or t.dead or absf(t.position.x - e.position.x) > e.rng + 40): return
	var aoe: float = e.R.get("aoe", 0.0) if e.kind == "robot" else float(e.w.get("aoe", 0.0))
	if aoe > 0 and typeof(t) != TYPE_STRING:
		for f in foes_of(e).duplicate():
			if not f.dead and absf(f.position.x - t.position.x) < aoe: deal_dmg(e, f, e.dmg)
	else: deal_dmg(e, t, e.dmg)
	var dir = 1.0 if e.team == 0 else -1.0
	var hx: float = (Data.EBASE_X + 4 if e.team == 0 else Data.PBASE_X - 4) if typeof(t) == TYPE_STRING else t.position.x - dir * 8
	var hy: float = Data.GROUND - 50 - randf() * 80 if typeof(t) == TYPE_STRING else ey(t)
	_sfx(("clank" if e.team == 0 else "basehit") if typeof(t) == TYPE_STRING else ("clank" if t.kind == "robot" else "thud"), Vector2(hx, hy), -1)
	spark(hx, hy, Color("#fff2b0") if e.team == 0 else Color("#9ad8ff"), 6, 140)
	fx.append({"k":"slash","x":hx,"y":hy,"dir":dir,"life":0.18,"col":Color.WHITE if e.team == 0 else Color("#9ad8ff"),"big":1.4 if aoe > 0 else 1.0})
	if e.kind == "robot" and e.R["s"] >= 1.2: shake = min(8, shake + e.R["s"] * 1.4)

func shooter_pos(e: Ent) -> Vector2:
	var dir = 1.0 if e.team == 0 else -1.0
	if e.kind == "robot": return Vector2(e.position.x + dir * 20 * e.R["s"] * Data.US, ey(e) - 6 * e.R["s"])
	var k: String = e.w["k"]; var l: float = Data.WLEN.get(k, 24) * Data.US
	var h = 30.0 if k in ["lmg","minigun","plasmacannon"] else (40.0 if k in ["bow","sling"] else 36.0)
	return Vector2(e.position.x + dir * (8 * Data.US + l * 0.9), base_y(e) - h * Data.US)
func target_pos(t, team: int) -> Vector2:
	if typeof(t) == TYPE_STRING: return Vector2(Data.EBASE_X + 50, Data.GROUND - 130) if team == 0 else Vector2(Data.PBASE_X - 40, Data.GROUND - 130)
	return Vector2(t.position.x, ey(t))

func fire_shot(e: Ent, t) -> void:
	var p: String = e.R["proj"] if e.kind == "robot" else e.w["proj"]
	var s = shooter_pos(e); var d = target_pos(t, e.team)
	var pierce = (99 if e.R.get("pierce", false) else 0) if e.kind == "robot" else int(e.w.get("pierce", 0))
	var aoe: float = e.R.get("aoe", 0.0) if e.kind == "robot" else float(e.w.get("aoe", 0.0))
	var sname: String
	if e.kind == "robot": sname = "rlaser" if p in ["laser","beam"] else Sound.SHOT_SFX.get(p, "zap")
	else: sname = Sound.bullet_sfx(e.w["k"]) if p == "bullet" else ("rail" if p == "rail" else ("laser" if p == "laser" else Sound.SHOT_SFX.get(p, "shotM")))
	_sfx(sname, e.position, -5.0 if e.kind == "robot" else (-6.0 if p == "rail" else -3.0))
	if e.kind == "char" and p in ["bullet","pellet"]:
		fx.append({"k":"case","x":e.position.x + 6,"y":s.y + 4,"vx":randf_range(-90,-40),"vy":randf_range(-160,-90),"rot":0.0,"vr":randf_range(10,20),"life":0.9,"gy":base_y(e) - 2})
	if p in ["rail","laser","beam"]: beam_attack(e, s, max(1, pierce), p); return
	projs.append({"x":s.x,"y":s.y,"sx":s.x,"sy":s.y,"t":t,"team":e.team,"src":_att(e),"dmg":e.dmg,"type":p,"aoe":aoe,"pierce":pierce,"last":d,
		"dist":max(1.0, s.distance_to(d)),"trav":0.0,"acc":Data.CHARS[e.type]["color"] if e.kind == "char" else Color("#ff3b30"),"trail":[]})

func beam_attack(e: Ent, s: Vector2, pierce: int, p: String) -> void:
	var dir = 1.0 if e.team == 0 else -1.0
	var foes = foes_of(e).filter(func(f): return not f.dead and (f.position.x - e.position.x) * dir > -12 and (f.position.x - e.position.x) * dir <= e.rng + 14)
	foes.sort_custom(func(a, b): return (a.position.x - b.position.x) * dir < 0)
	var n = 0; var end_x = e.position.x + dir * (e.rng + 10)
	for f in foes:
		if n >= pierce: break
		deal_dmg(e, f, e.dmg); n += 1
		if pierce <= 1: end_x = f.position.x
		spark(f.position.x, ey(f), Color("#bbffff"), 4, 90)
	var base_d: float = (Data.EBASE_X - e.position.x) if e.team == 0 else (e.position.x - Data.PBASE_X)
	if n < pierce and base_d <= e.rng + 14: deal_dmg(e, "base", e.dmg)
	var col = (Color("#ff3355") if e.team == 0 else Color("#ff2a4a")) if p == "laser" else (Color("#4cc9ff") if p == "rail" else Color("#7ff6ff"))
	fx.append({"k":"beam","x1":s.x,"y1":s.y,"x2":end_x,"y2":s.y + (6.0 if e.team == 1 else 0.0),"col":col,"life":0.25,"max":0.25,"w":4.0 if p == "rail" else 5.0})

func _att(src) -> Dictionary:
	if typeof(src) == TYPE_DICTIONARY: return src
	return {"team": src.team, "crit": src.crit, "kind": src.kind, "R": src.R, "type": src.type}

func deal_dmg(src0, t, d: float) -> void:
	var src = _att(src0)
	if typeof(t) == TYPE_STRING:
		if src["team"] == 0:
			var mm = d
			if boss != null and not boss.dead: mm *= 0.4
			fac_hp -= mm; fac_flash = 1
		else:
			base_hp -= d; base_flash = 1; _sfx("basehit", Vector2(Data.PBASE_X, Data.GROUND - 100), -3)
			if d > base_max * 0.03: shake = min(8, shake + 2)
		return
	if t.dead: return
	if t.dodge > 0 and randf() < t.dodge:
		txt(t.position.x, ey(t) - 30, "MISS", Color("#9ad8ff"), 12); return
	var crit = false
	if src["crit"] > 0 and randf() < src["crit"]: d *= 2; crit = true
	d *= 1 - Data.def_red(t.armor); t.hp -= d; t.flash = 1; t.hit = 1
	if crit: txt(t.position.x, ey(t) - 34, "CRIT!", Color("#ffd35a"), 14)
	if src["kind"] == "robot" and src["R"].has("kb") and not (t.kind == "robot" and t.R.get("boss", false)): t.kbv = src["R"]["kb"] * 4
	if t.hp <= 0: t.dead = true; on_kill(t, src)

func gun_dmg(t: Ent, d: float) -> void:
	if t.dead: return
	var dd = d * (1 - Data.def_red(t.armor)); t.hp -= dd; t.flash = 1; t.hit = 1
	txt(t.position.x + randf_range(-6, 6), ey(t) - 40, UI.fmt(dd), Color("#ffe07a"), 13)
	if t.hp <= 0: t.dead = true; on_kill(t, "gun")

func on_kill(t: Ent, src) -> void:
	if t.team == 1:
		_sfx("bossDie" if t.R.get("boss", false) else "rdie", t.position)
		if not t.no_bounty:
			_sfx("coin", t.position, -2)
			var b = int(round(t.R["b"] * (1 + 0.11 * (m - 1)))); money = min(O["cap"], money + b); txt(t.position.x, ey(t) - 24, "+$%d" % b, Color("#7dff8a"), 14)
		kills += 1; Save.S["kills"] += 1
		var x = int(round(t.R["xp"] * (1 + 0.2 * (m - 1))))
		if typeof(src) == TYPE_DICTIONARY and src["kind"] == "char": grant_xp(src["type"], x)
		elif typeof(src) == TYPE_STRING and src == "gun":
			var alive = {}
			for u in units:
				if not u.dead: alive[u.type] = true
			for c in alive: grant_xp(c, int(ceil(x / 2.0 / alive.size())))
		var s: float = t.R["s"]
		fx.append({"k":"wreck","type":t.type,"x":t.position.x,"y":base_y(t),"frame":(t.sprite.frame if t.sprite else 6),"life":0.6,"max":0.6,"fly":t.R.get("fly", false)})
		debris(t.position.x, ey(t), Color(Data.ROBO_COL[t.type]), int(round(5 + s * 5)), min(2.0, s)); spark(t.position.x, ey(t), Color("#ffb02e"), 10, 180)
		if s >= 1.2 or t.R.get("fly", false): boom(t.position.x, ey(t), 30 + s * 22, Color("#ffb02e"))
		else: fx.append({"k":"smoke","x":t.position.x,"y":ey(t),"r":12.0,"life":0.8,"vy":-25.0})
		if t.R.get("boss", false):
			boom(t.position.x, ey(t), 140, Color("#ffd35a")); shake = 12; banner("THE RICHEST MAN RETREATS!", "His tower shield is down. Finish it!")
			for i in 26: fx.append({"k":"coin","x":t.position.x,"y":ey(t),"vx":randf_range(-220,220),"vy":randf_range(-420,-140),"life":1.8,"gy":Data.GROUND - randf() * 10,"rot":0.0,"vr":8.0})
	else:
		_sfx("cdie", t.position)
		fx.append({"k":"corpse","cid":t.type,"tier":t.tier,"x":t.position.x,"y":base_y(t),"life":1.5,"max":1.5}); spark(t.position.x, ey(t), Color("#ff8a8a"), 6, 120); dust(t.position.x - 10, base_y(t), 3, 1.4)

func grant_xp(cid: String, x: int) -> void:
	var d: Dictionary = Save.S["chars"][cid]
	if d["lvl"] >= Data.MAX_LVL: return
	xp[cid] += x; d["xp"] += x
	while d["lvl"] < Data.MAX_LVL and d["xp"] >= Data.xp_need(d["lvl"]):
		d["xp"] -= Data.xp_need(d["lvl"]); d["lvl"] += 1; lvl_ups.append("%s Lv %d" % [Data.CHARS[cid]["name"], d["lvl"]]); _sfx("lvl")
		var u = null
		for uu in units:
			if not uu.dead and uu.type == cid: u = uu; break
		txt(u.position.x if u else Data.PBASE_X + 40, Data.GROUND - 120 if u else Data.GROUND - 220, "%s LEVEL %d!" % [Data.CHARS[cid]["name"].to_upper(), d["lvl"]], Color("#ffe14a"), 17)
		if u: fx.append({"k":"ring","x":u.position.x,"y":ey(u),"r":6.0,"R":40.0,"life":0.5,"col":Color("#ffe14a")})
		stats[cid] = Save.char_stats(cid)
	if d["lvl"] >= Data.MAX_LVL: d["xp"] = 0

# ---------------------------------------------------------------- mounted gun (ballistic)
func mount_pt(t: int) -> Vector2:
	var mp: Array = Data.MOUNT[t]; return Vector2(mp[0] * Data.BASE_SC, Data.GROUND + mp[1] * Data.BASE_SC - 6)
func gun_pivot() -> Vector2:
	return mount_pt(Save.S["out"]["tier"])
func ballistics(ang: float) -> Dictionary:
	var pv = gun_pivot(); var muz: float = Data.GUN_MUZ[Save.S["gun"]["tier"]] * Data.GUN_SC
	var mpos = pv + Vector2(cos(ang), sin(ang)) * muz; var v: float = Gs["G"]["spd"] if Gs["G"]["spd"] > 0 else 900.0
	return {"m": mpos, "v": v, "vel": Vector2(cos(ang), sin(ang)) * v, "g": v * v / (gun_k * Gs["range"])}
func trajectory(ang: float, max_t := 8.0) -> Dictionary:
	var b = ballistics(ang); var p: Vector2 = b["m"]; var vel: Vector2 = b["vel"]; var pts = PackedVector2Array([p]); var dt = 1.0 / 60.0; var tt = 0.0
	while tt < max_t:
		vel.y += b["g"] * dt; var np = p + vel * dt
		if np.y >= Data.GROUND - 1:
			var f = (Data.GROUND - 1 - p.y) / max(0.001, np.y - p.y); np = p.lerp(np, f); pts.append(np); return {"pts": pts, "land": np}
		p = np; pts.append(p); tt += dt
		if p.x > Data.WORLD_W + 200: break
	return {"pts": pts, "land": null}
func max_lob() -> float:
	var px = gun_pivot().x; var best = 0.0; var a = -1.45
	while a <= 0.35:
		var tr = trajectory(a)
		if tr["land"] != null: best = max(best, tr["land"].x - px)
		a += 0.025
	return best
func calibrate_gun() -> void:
	var target: float = Data.LOB_MAX * Gs["range"]; var lo = 0.05; var hi = 4.0
	for i in 16:
		gun_k = (lo + hi) / 2
		if max_lob() > target: hi = gun_k
		else: lo = gun_k
	gun_k = (lo + hi) / 2
func auto_target() -> Ent:
	var best: Ent = null; var bd = 1e9; var reach: float = Gs["range"] * Data.LOB_MAX; var px = gun_pivot().x
	for r in robots:
		if r.dead: continue
		var d: float = r.position.x - px
		if d <= reach and d < bd: bd = d; best = r
	return best
func y_at_x(ang: float, tx: float) -> float:
	var b = ballistics(ang); var vel: Vector2 = b["vel"]
	if vel.x <= 1: return INF
	var p: Vector2 = b["m"]
	if p.x >= tx: return p.y
	var dt = 1.0 / 120.0; var tt = 0.0
	while tt < 8:
		vel.y += b["g"] * dt; var np = p + vel * dt
		if np.x >= tx: return p.y + (np.y - p.y) * (tx - p.x) / (np.x - p.x)
		p = np; tt += dt
		if p.y >= Data.GROUND: return INF
	return INF
func solve_angle(tx: float, ty: float) -> float:
	var prev = 1.45; var a = 1.45
	while a >= -1.45:
		if y_at_x(a, tx) <= ty:
			var lo = a; var hi = prev
			for k in 12:
				var mid = (lo + hi) / 2
				if y_at_x(mid, tx) <= ty: lo = mid
				else: hi = mid
			return (lo + hi) / 2
		prev = a; a -= 0.05
	return -0.45
func aim_angle() -> float:
	var pv = gun_pivot()
	if aim["manual"]: return clamp(atan2(aim["y"] - pv.y, aim["x"] - pv.x), -1.45, 1.45)
	var r = auto_target()
	if r == null: return 0.12
	var ty = ey(r)
	if Gs["G"]["proj"] == "rail": return clamp(atan2(ty - pv.y, r.position.x - pv.x), -1.45, 1.45)
	if auto_aim != null and auto_aim["r"] == r and time - auto_aim["t"] < 0.12: return auto_aim["ang"]
	var tx = r.position.x; var ang = 0.0
	for i in 2:
		ang = solve_angle(tx, ty); var b = ballistics(ang)
		var tt: float = max(0.02, (tx - b["m"].x) / max(1.0, b["vel"].x))
		tx = r.position.x - (r.speed * tt if r.walking and r.pend == null else 0.0)
	auto_aim = {"r": r, "t": time, "ang": ang}; return ang

func fire_gun() -> void:
	if over or gun_cd > 0: return
	var ang = aim_angle(); gun_ang = ang; gun_cd = Gs["cd"]; gun_recoil = 1.0
	_sfx(Sound.GUN_SFX[Save.S["gun"]["tier"]], gun_pivot(), 1)
	var G: Dictionary = Gs["G"]; var b = ballistics(ang); var mp: Vector2 = b["m"]; var dv = Vector2(cos(ang), sin(ang))
	if G["proj"] == "rail":
		var ln: float = Gs["range"]
		if dv.y > 0: ln = min(ln, (Data.GROUND - 2 - mp.y) / dv.y)
		for r in robots.duplicate():
			if not r.dead and _seg_hits(mp, dv, ln, hitbox(r)): gun_dmg(r, Gs["dmg"]); spark(r.position.x, ey(r), Color("#bbffff"), 6, 140)
		fx.append({"k":"beam","x1":mp.x,"y1":mp.y,"x2":mp.x + dv.x * ln,"y2":mp.y + dv.y * ln,"col":Color("#4cc9ff"),"life":0.3,"max":0.3,"w":7.0})
		if dv.y > 0 and ln < Gs["range"]: boom(mp.x + dv.x * ln, Data.GROUND - 4, 30, Color("#4cc9ff"))
		shake = min(8, shake + 3); return
	projs.append({"free":true,"x":mp.x,"y":mp.y,"vx":b["vel"].x,"vy":b["vel"].y,"g":b["g"],"dmg":Gs["dmg"],"type":G["proj"],"aoe":G.get("aoe", 0.0),"pierce":int(G.get("pierce", 1)),"hit":[],"gun":true,"team":0,"trail":[]})
	fx.append({"k":"flash","x":mp.x,"y":mp.y,"r":30.0 if Save.S["gun"]["tier"] >= 4 else 16.0,"life":0.08})
	if Save.S["gun"]["tier"] >= 4: shake = min(5, shake + (0.6 if Save.S["gun"]["tier"] == 4 else 2.0))
	if G["proj"] == "bullet": fx.append({"k":"case","x":gun_pivot().x,"y":gun_pivot().y,"vx":randf_range(-120,-60),"vy":randf_range(-200,-120),"rot":0.0,"vr":randf_range(10,20),"life":1.0,"gy":Data.GROUND - 2})
func _seg_hits(p: Vector2, d: Vector2, ln: float, r: Rect2) -> bool:
	var s = 0.0
	while s <= ln:
		if r.has_point(p + d * s): return true
		s += 6
	return false

func update_free_proj(p: Dictionary, dt: float) -> void:
	var sp = Vector2(p["vx"], p["vy"]).length(); var steps = maxi(1, int(ceil(sp * dt / 8))); var sdt = dt / steps
	for i in steps:
		p["vy"] += p["g"] * sdt; p["x"] += p["vx"] * sdt; p["y"] += p["vy"] * sdt
		var pt = Vector2(p["x"], p["y"])
		for r in robots:
			if r.dead or p["hit"].has(r): continue
			if hitbox(r).has_point(pt):
				p["hit"].append(r)
				if p["aoe"] > 0: explode_gun(p); return
				gun_dmg(r, p["dmg"]); spark(p["x"], p["y"], Color("#fff2b0"), 5, 120)
				if p["hit"].size() >= p["pierce"]: p["dead"] = true; return
		if p["y"] >= Data.GROUND - 1:
			p["y"] = Data.GROUND - 1
			if p["aoe"] > 0: explode_gun(p)
			else:
				for r in robots.duplicate():
					if r.dead or p["hit"].has(r) or p["hit"].size() >= p["pierce"]: continue
					if absf(r.position.x - p["x"]) < 22 and not r.R.get("fly", false): p["hit"].append(r); gun_dmg(r, p["dmg"])
				_sfx("ground", pt); dust(p["x"], Data.GROUND, 5, 1.5); spark(p["x"], Data.GROUND - 2, Color("#c9b48a"), 5, 90)
				fx.append({"k":"stuck","type":p["type"],"x":p["x"],"y":Data.GROUND - 1,"ang":atan2(p["vy"], p["vx"]),"life":1.4})
			p["dead"] = true; return
		if p["x"] > Data.WORLD_W + 200 or p["x"] < -200 or p["y"] < -3000: p["dead"] = true; return
func explode_gun(p: Dictionary) -> void:
	p["dead"] = true; boom(p["x"], min(p["y"], Data.GROUND - 4), p["aoe"], Color("#c58bff") if p["type"] == "plasma" else Color("#ffb02e"))
	for r in robots.duplicate():
		if not r.dead and absf(r.position.x - p["x"]) < p["aoe"] and absf(ey(r) - p["y"]) < p["aoe"] * 1.4: gun_dmg(r, p["dmg"])

func update_proj(p: Dictionary, dt: float) -> void:
	if p.get("free", false): update_free_proj(p, dt); return
	if not (typeof(p["t"]) == TYPE_STRING) and is_instance_valid(p["t"]) and not p["t"].dead: p["last"] = target_pos(p["t"], p["team"])
	var sp: float = PROJ_SPEED.get(p["type"], 600.0); var last: Vector2 = p["last"]; var dd = last - Vector2(p["x"], p["y"]); var d = dd.length()
	if p["type"] == "rocket" and randf() < 0.7: fx.append({"k":"smoke","x":p["x"],"y":p["y"],"r":4.0,"life":0.45,"vy":-10.0})
	if d <= sp * dt + 2:
		p["dead"] = true; var foes: Array = robots if p["team"] == 0 else units
		if p["aoe"] > 0:
			boom(last.x, last.y, p["aoe"], p["acc"] if p["type"] == "plasma" else (Color("#7dff8a") if p["type"] == "money" else Color("#ffb02e")))
			for f in foes.duplicate():
				if not f.dead and absf(f.position.x - last.x) < p["aoe"]: deal_dmg(p["src"], f, p["dmg"])
			if typeof(p["t"]) == TYPE_STRING: deal_dmg(p["src"], "base", p["dmg"])
		elif typeof(p["t"]) == TYPE_STRING: deal_dmg(p["src"], "base", p["dmg"]); spark(last.x, last.y, Color("#ffd35a"), 5, 100)
		elif is_instance_valid(p["t"]) and not p["t"].dead:
			deal_dmg(p["src"], p["t"], p["dmg"]); spark(last.x, last.y, Color("#fff2b0") if p["team"] == 0 else Color("#9ad8ff"), 5, 110)
			if p["pierce"] > 1:
				var dir = 1.0 if p["team"] == 0 else -1.0
				var extra = foes.filter(func(f): return not f.dead and f != p["t"] and (f.position.x - last.x) * dir >= 0 and (f.position.x - last.x) * dir < 90)
				extra.sort_custom(func(a, b): return (a.position.x - b.position.x) * dir < 0)
				for f in extra.slice(0, p["pierce"] - 1): deal_dmg(p["src"], f, p["dmg"])
		return
	p["x"] += dd.x / d * sp * dt; p["y"] += dd.y / d * sp * dt; p["trav"] += sp * dt

# ---------------------------------------------------------------- effects helpers
func txt(x: float, y: float, s: String, col: Color, size := 14) -> void:
	if headless: return
	if texts.size() > 70: texts.pop_front()
	texts.append({"x":x,"y":y,"s":s,"col":col,"life":1.0,"size":size,"age":0.0})
func spark(x: float, y: float, col: Color, n := 6, spd := 120.0) -> void:
	if headless: return
	for i in n:
		if fx.size() > 420: break
		fx.append({"k":"p","x":x,"y":y,"vx":randf_range(-1,1) * spd,"vy":randf_range(-1.4,0.2) * spd,"life":randf_range(0.3,0.7),"col":col,"r":randf_range(1.5,3.5)})
func dust(x: float, y: float, n := 2, big := 1.0) -> void:
	if headless: return
	for i in n:
		if fx.size() > 420: break
		fx.append({"k":"dust","x":x + randf_range(-4,4),"y":y - randf_range(0,3),"vx":randf_range(-20,20),"vy":randf_range(-18,-4),"r":randf_range(2,4) * big,"life":randf_range(0.4,0.7),"max":0.7})
func boom(x: float, y: float, r: float, col: Color) -> void:
	_sfx("explodeBig" if r >= 120 else "explode", Vector2(x, y))
	if r >= 55: shake = min(10, shake + r / 16)
	if headless: return
	fx.append({"k":"flash","x":x,"y":y,"r":r * 1.1,"life":0.12}); fx.append({"k":"ring","x":x,"y":y,"r":4.0,"R":r,"life":0.4,"col":col}); spark(x, y, col, 14, 240)
	for i in 6: fx.append({"k":"smoke","x":x + randf_range(-r/3, r/3),"y":y + randf_range(-10,10),"r":randf_range(8,16) * min(1.6, r / 50),"life":randf_range(0.6,1.1),"vy":-30.0})
func debris(x: float, y: float, col: Color, n: int, s: float) -> void:
	if headless: return
	for i in n:
		if fx.size() > 420: break
		fx.append({"k":"deb","x":x + randf_range(-8,8) * s,"y":y + randf_range(-10,5) * s,"vx":randf_range(-160,160),"vy":randf_range(-320,-120),"rot":randf_range(0,6),"vr":randf_range(-14,14),
			"w":randf_range(3,7) * s,"h":randf_range(2,5) * s,"col":Color("#2a2a2e") if randf() < 0.3 else col,"life":randf_range(1.1,1.8),"gy":Data.GROUND + randf_range(-4,8)})
func _sfx(name: String, pos = null, vol := 0.0) -> void:
	if not headless: Sound.sfx(name, pos, vol)

# ---------------------------------------------------------------- main loop
func tick(dt: float) -> void:
	time += dt
	money = min(O["cap"], money + O["inc"] * dt)
	for c in cool: cool[c] = max(0.0, cool[c] - dt)
	gun_cd = max(0.0, gun_cd - dt); gun_recoil = max(0.0, gun_recoil - dt * 5); shake = max(0.0, shake - dt * 24); door = max(0.0, door - dt * 1.6)
	base_flash = max(0.0, base_flash - dt * 5); fac_flash = max(0.0, fac_flash - dt * 5)
	if firing: fire_gun()
	spawn_t -= dt
	if spawn_t <= 0:
		if robots.size() < 60: spawn_robot(pick_robot())
		var base = 3.2 - min(1.7, (m - 1) * 0.075)
		spawn_t = base * 0.96 * (1 - min(0.4, time / 320.0)) * (0.72 if overdrive else 1.0) * (1.3 if M["boss"] else 1.0) * randf_range(0.8, 1.2)
	if not overdrive and fac_hp < fac_max * 0.5:
		overdrive = true; _sfx("overdrive"); banner("FACTORY OVERDRIVE!", "Robot production speeding up")
	if M["boss"] and not boss_spawned and (time > 50 or fac_hp < fac_max * 0.7):
		boss_spawned = true; spawn_robot("boss")
		if not headless: Sound.music("music_boss"); Sound.sfx("bossIn")
		banner("THE RICHEST MAN HAS ARRIVED", "\"Everything has a price. Especially you.\" His tower is shielded while he lives.")
	for u in units.duplicate():
		if not u.dead: update_entity(u, dt)
	for r in robots.duplicate():
		if not r.dead: update_entity(r, dt)
	for p in projs.duplicate():
		if not p.get("dead", false):
			if not headless:
				p["trail"].append(Vector2(p["x"], p["y"]))
				if p["trail"].size() > 7: p["trail"].pop_front()
			update_proj(p, dt)
	_cull()
	if not headless: _tick_fx(dt)
	if fac_hp <= 0:
		fac_hp = 0; boom(Data.EBASE_X + 170, Data.GROUND - 200, 220, Color("#ffb02e")); end_battle(true)
	elif base_hp <= 0:
		base_hp = 0; boom(170, Data.GROUND - 160, 200, Color("#ff6a2a")); end_battle(false)

func _cull() -> void:
	for arr in [units, robots]:
		for e in arr.duplicate():
			if e.dead:
				arr.erase(e); e.queue_free()
	projs = projs.filter(func(p): return not p.get("dead", false))

func _tick_fx(dt: float) -> void:
	for f in fx:
		f["life"] -= dt
		match f["k"]:
			"p": f["x"] += f["vx"] * dt; f["y"] += f["vy"] * dt; f["vy"] += 420 * dt
			"coin", "deb", "case":
				f["x"] += f["vx"] * dt; f["y"] += f["vy"] * dt; f["vy"] += (650.0 if f["k"] == "coin" else 900.0) * dt; f["rot"] = f.get("rot", 0.0) + f.get("vr", 8.0) * dt
				if f["y"] > f["gy"]: f["y"] = f["gy"]; f["vy"] *= -0.35; f["vx"] *= 0.6; f["vr"] = f.get("vr", 8.0) * 0.5
			"smoke": f["y"] += f["vy"] * dt; f["r"] += dt * 14
			"dust": f["x"] += f["vx"] * dt; f["y"] += f["vy"] * dt; f["r"] += dt * 6
			"ring": f["r"] += (f["R"] - f["r"]) * dt * 12
			"plus": f["y"] -= 20 * dt
	fx = fx.filter(func(f): return f["life"] > 0)
	for t in texts: t["life"] -= dt * 0.9; t["age"] += dt; t["y"] -= 28 * dt
	texts = texts.filter(func(t): return t["life"] > 0)

func end_battle(win: bool) -> void:
	if over: return
	over = true; firing = false
	var coins = 0; var first = false
	if win:
		first = m > Save.S["cleared"]; coins = M["reward"] if first else int(round(M["reward"] * 0.5))
		Save.S["cleared"] = max(Save.S["cleared"], m); Save.S["clears"][str(m)] = int(Save.S["clears"].get(str(m), 0)) + 1
		if first and m < Data.NUM_MISSIONS: Save.S["sel"] = m + 1
	else:
		coins = int(round(M["reward"] * 0.2 * (1 - fac_hp / fac_max)))
	Save.S["coins"] += coins; Save.save()
	result = {"win": win, "coins": coins, "first": first, "prog": 1 - fac_hp / fac_max, "kills": kills, "time": time, "xp": xp.duplicate(), "lvl_ups": lvl_ups.duplicate(), "m": m}
	if headless: return
	Sound.jingle("win" if win else "lose")
	get_tree().create_timer(1.1 if win else 0.9).timeout.connect(func(): finished.emit(result))

# ======================================================================
# frame update (rendering)
func _process(delta: float) -> void:
	if headless: return
	rt += delta
	_handle_keys(delta)
	if not over and not paused and speed > 0:
		var acc: float = min(0.1, delta) * speed
		while acc > 1e-6:
			var dt: float = min(STEP, acc); acc -= dt; tick(dt)
			if over: break
	elif over: _tick_fx(delta)
	banner_life = max(0.0, banner_life - delta)
	for c in clouds:
		c.position.x += c.get_meta("v") * delta * (0.0 if paused else 1.0)
		if c.position.x > Data.WORLD_W + 200: c.position.x = -200
	_update_camera()
	for u in units: u.update_visual()
	for r in robots: r.update_visual()
	_update_world_sprites()
	for p in [p_back, p_corpse, p_fx, p_glow, p_top]: p.queue_redraw()
	_update_hud()

func _update_world_sprites() -> void:
	var fps: float = Art.meta["bases"]["outpost_%d_live" % Save.S["out"]["tier"]]["fps"]
	out_live.frame = int(rt * fps) % out_live.hframes
	if out_glow: out_glow.modulate.a = 0.6 + sin(rt * 3) * 0.35
	if gear_sp: gear_sp.rotation = rt * 0.6
	if shutter_sp: shutter_sp.scale.y = Data.BASE_SC / Art.scale_of("bases", "shutter") * (1.0 - min(1.0, door * 1.6) * 0.9)
	if dollar_sp: dollar_sp.modulate.a = 1.0 if sin(rt * 23) > -0.9 else 0.35
	var pv = gun_pivot()
	if not over: gun_ang = lerp_angle(gun_ang, aim_angle(), 0.25)
	ped_sp.position = pv; gun_sp.position = pv - Vector2(cos(gun_ang), sin(gun_ang)) * gun_recoil * 7 * Data.GUN_SC / 1.6; gun_sp.rotation = gun_ang
	var ready = gun_cd <= 0; var gt: int = Save.S["gun"]["tier"]
	var want = "guns/gun_%d_%d.webp" % [gt, 1 if ready else 0]
	if gun_sp.get_meta("tex", "") != want: gun_sp.texture = Art.tex(want); gun_sp.set_meta("tex", want)

# ---------------------------------------------------------------- camera & input
func view_size() -> Vector2:
	return get_viewport().get_visible_rect().size
func min_zoom() -> float:
	return max(Data.CAM_MIN_Z, view_size().x / Data.WORLD_W)
func cam_clamp() -> void:
	cam_z = clamp(cam_z, min_zoom(), Data.CAM_MAX_Z)
	cam_x = clamp(cam_x, 0.0, max(0.0, Data.WORLD_W - view_size().x / cam_z))
func zoom_at(sx: float, f: float) -> void:
	var wx = cam_x + sx / cam_z; cam_z = clamp(cam_z * f, min_zoom(), Data.CAM_MAX_Z); cam_x = wx - sx / cam_z; cam_clamp()
func _update_camera() -> void:
	cam_clamp(); var vs = view_size()
	var vw = vs.x / cam_z; var bottom = Data.H + HUD_H / cam_z
	var center = Vector2(cam_x + vw / 2, bottom - vs.y / (2 * cam_z))
	if shake > 0.1: center += Vector2(randf_range(-1, 1), randf_range(-1, 1)) * shake / cam_z
	cam.position = center; cam.zoom = Vector2(cam_z, cam_z)
	far_sp.position.x = cam_x * 0.65; mid_sp.position.x = cam_x * 0.35
func screen_to_world(sp: Vector2) -> Vector2:
	return get_canvas_transform().affine_inverse() * sp

func _handle_keys(delta: float) -> void:
	var sp = 900.0 * delta / cam_z
	if keys.get(KEY_LEFT, false) or keys.get(KEY_A, false): cam_x -= sp
	if keys.get(KEY_RIGHT, false) or keys.get(KEY_D, false): cam_x += sp
	if keys.get(KEY_EQUAL, false) or keys.get(KEY_KP_ADD, false): zoom_at(view_size().x / 2, 1 + delta * 1.6)
	if keys.get(KEY_MINUS, false) or keys.get(KEY_KP_SUBTRACT, false): zoom_at(view_size().x / 2, 1 - delta * 1.6)

func in_minimap(p: Vector2) -> bool:
	var r = minimap_rect(); return r.grow(4).has_point(p)
func minimap_rect() -> Rect2:
	var vs = view_size(); return Rect2(vs.x / 2 - 300, vs.y - HUD_H - 30, 600, 20)
func minimap_pan(p: Vector2) -> void:
	var r = minimap_rect(); var wx = (p.x - r.position.x) / r.size.x * Data.WORLD_W; cam_x = wx - view_size().x / cam_z / 2; cam_clamp()

func _unhandled_input(ev: InputEvent) -> void:
	if headless or get_tree().paused: return
	if ev is InputEventKey:
		var k: int = ev.keycode
		if k in [KEY_LEFT, KEY_RIGHT, KEY_A, KEY_D, KEY_EQUAL, KEY_MINUS, KEY_KP_ADD, KEY_KP_SUBTRACT]: keys[k] = ev.pressed; get_viewport().set_input_as_handled(); return
		if k == KEY_SPACE:
			firing = ev.pressed and not over
			if ev.pressed and not ev.echo: fire_gun()
			get_viewport().set_input_as_handled(); return
		if ev.pressed and not ev.echo:
			if k >= KEY_1 and k <= KEY_4: spawn_char(Data.CHAR_ORDER[k - KEY_1])
			elif k == KEY_P or k == KEY_ESCAPE: toggle_pause()
	elif ev is InputEventMouseButton:
		var sp: Vector2 = ev.position
		if ev.button_index == MOUSE_BUTTON_WHEEL_UP and ev.pressed: zoom_at(sp.x, 1.12); return
		if ev.button_index == MOUSE_BUTTON_WHEEL_DOWN and ev.pressed: zoom_at(sp.x, 1 / 1.12); return
		if ev.button_index == MOUSE_BUTTON_WHEEL_LEFT and ev.pressed: cam_x -= 60 / cam_z; return
		if ev.button_index == MOUSE_BUTTON_WHEEL_RIGHT and ev.pressed: cam_x += 60 / cam_z; return
		if ev.pressed:
			if ev.button_index in [MOUSE_BUTTON_RIGHT, MOUSE_BUTTON_MIDDLE]: drag = {"mode":"pan","sx":sp.x,"cx":cam_x}; return
			if ev.button_index == MOUSE_BUTTON_LEFT:
				if in_minimap(sp): drag = {"mode":"mm"}; minimap_pan(sp); return
				if over: return
				var w = screen_to_world(sp); aim["x"] = w.x; aim["y"] = w.y; aim["manual"] = true; firing = true; fire_gun()
		else:
			drag = null; firing = false
	elif ev is InputEventMouseMotion:
		var sp: Vector2 = ev.position
		if drag != null and drag["mode"] == "pan": cam_x = drag["cx"] - (sp.x - drag["sx"]) / cam_z; cam_clamp(); return
		if drag != null and drag["mode"] == "mm": minimap_pan(sp); return
		var w = screen_to_world(sp)
		if sp.y < view_size().y - HUD_H: aim["x"] = w.x; aim["y"] = w.y; aim["manual"] = true
		else: aim["manual"] = false
	elif ev is InputEventScreenTouch and ev.pressed:
		var w = screen_to_world(ev.position); aim["x"] = w.x; aim["y"] = w.y; aim["manual"] = true; fire_gun()

func toggle_pause() -> void:
	if speed == 0: set_speed(last_speed if last_speed > 0 else 1.0)
	else: last_speed = speed; set_speed(0)
func set_speed(s: float) -> void:
	speed = s; paused = s == 0; Sound.duck(0.35 if paused else 1.0)
	for b in speed_btns: b.button_pressed = is_equal_approx(b.get_meta("s"), s)

# ======================================================================
# drawing
func _draw_back(c: CanvasItem) -> void:
	if M["boss"]:
		var bl = sin(rt * 3) > 0; var ax = Data.EBASE_X - 16 + 96 * Data.BASE_SC; var ay = Data.GROUND - 338 * Data.BASE_SC
		c.draw_circle(Vector2(ax, ay), 6, Color("#ff3b30") if bl else Color("#5a1010")); return
	var x0 = Data.EBASE_X - 16; var dr = Rect2(x0 + 8 * Data.BASE_SC, Data.GROUND - 84 * Data.BASE_SC, 56 * Data.BASE_SC, 84 * Data.BASE_SC)
	var op: float = min(1.0, door * 1.6)
	c.draw_rect(dr, Color("#141518"))
	c.draw_rect(dr, Color(1, 0.47, 0.16, 0.12 + op * 0.4))
	var off = fmod(rt * 40, 20)
	var xx = dr.position.x - 20 + off
	while xx < dr.end.x:
		c.draw_rect(Rect2(max(dr.position.x, xx), dr.end.y - 12, 12, 12), Color("#2a2c30")); xx += 20
	for i in 3:
		var ph = fmod(rt * 0.35 + i / 3.0, 1.0)
		for sx in [47, 117]:
			var hgt: float = 262 if sx == 47 else 236
			var p = Vector2(x0 + (sx + ph * 30) * Data.BASE_SC, Data.GROUND - (hgt + 6 + ph * 110) * Data.BASE_SC)
			c.draw_texture_rect(Art.tex("fx/soft.png"), Rect2(p - Vector2.ONE * (9 + ph * 22) * Data.BASE_SC, Vector2.ONE * (18 + ph * 44) * Data.BASE_SC), false, Color(0.48, 0.48, 0.5, 0.55 * (1 - ph)))

func _draw_corpses(c: CanvasItem) -> void:
	var cell = Art.char_cell(); var anc = Art.char_anchor(); var s = Data.US / 2.6
	for f in fx:
		if f["k"] == "corpse":
			var d: float = 1.0 - f["life"] / f["max"]; var da: Array = Art.char_anim("death")
			var fr: int = int(da[0]) + mini(int(da[1]) - 1, int(min(1.0, d * 2.2) * da[1]))
			var tex = Art.char_sheet(f["cid"], f["tier"])
			var src = Rect2(Vector2(fr % 8, fr / 8) * cell, cell)
			var a: float = f["life"] / 0.6 if f["life"] < 0.6 else 1.0
			c.draw_set_transform(Vector2(f["x"], f["y"]), 0, Vector2(s, s))
			c.draw_texture_rect_region(tex, Rect2(-anc, cell), src, Color(1, 1, 1, a))
		elif f["k"] == "wreck":
			var d: float = 1.0 - f["life"] / f["max"]; var cellr = Art.robot_cell(f["type"]); var ar = Art.robot_anchor(f["type"])
			var fr: int = f["frame"]; var src = Rect2(Vector2(fr % 8, fr / 8) * cellr, cellr)
			c.draw_set_transform(Vector2(f["x"], f["y"] + (d * 40 if f["fly"] else d * 6)), d * 0.5, Vector2(s, s))
			var fl = 1.0 + max(0.0, 1 - d * 2) * 1.2
			c.draw_texture_rect_region(Art.robot_sheet(f["type"]), Rect2(-ar, cellr), src, Color(fl, fl, fl, 1 - d))
		elif f["k"] == "stuck":
			c.draw_set_transform(Vector2(f["x"], f["y"]), f["ang"], Vector2(1.5 / 6.0, 1.5 / 6.0))
			var key: String = "rock" if f["type"] == "rock" else "arrow_gun"
			if f["type"] in ["arrow","bolt"] or f["type"] == "rock":
				var tx = Art.tex("fx/%s.webp" % key); c.draw_texture(tx, -Art.origin("fx", key) - Vector2(30, 0), Color(1, 1, 1, min(1.0, f["life"])))
	c.draw_set_transform(Vector2.ZERO, 0, Vector2.ONE)

func _draw_proj(c: CanvasItem, p: Dictionary) -> void:
	var pos = Vector2(p["x"], p["y"]); var ang: float
	if p.get("free", false): ang = atan2(p["vy"], p["vx"])
	else:
		ang = (p["last"] - Vector2(p["sx"], p["sy"])).angle()
		var prog: float = min(1.0, p["trav"] / p["dist"]); pos.y -= PROJ_ARC.get(p["type"], 0.0) * min(1.6, p["dist"] / 300.0) * sin(prog * PI)
	var big = 1.5 if p.get("gun", false) else 1.15
	var tr: Array = p["trail"]
	var tcol = {"rock":Color(0.8,0.8,0.8),"arrow":Color.WHITE,"bolt":Color.WHITE,"bullet":Color(1,0.86,0.5),"pellet":Color(1,0.86,0.5),"zap":Color(0.55,0.94,1),"shell":Color(0.5,0.5,0.5),"money":Color(0.5,1,0.55),"rocket":Color(1,0.67,0.25)}.get(p["type"], (Color("#c58bff") if p.get("gun", false) else p.get("acc", Color.WHITE)))
	for i in range(1, tr.size()):
		var a = float(i) / tr.size(); c.draw_line(tr[i - 1], tr[i] if i < tr.size() - 1 else pos, Color(tcol, a * 0.55), (6.0 if p["type"] == "plasma" else (2.2 if p["type"] == "bullet" else 3.0)) * a * big)
	var key = ""
	match p["type"]:
		"rock": key = "rock"
		"arrow": key = "arrow_gun" if p.get("gun", false) else "arrow"
		"bolt": key = "bolt"
		"rocket": key = "rocket"
		"shell": key = "shell"
		"money": key = "money"
	if key != "":
		var rot = ang
		if key == "rock" or key == "shell": rot = p.get("trav", 0.0) * 0.05
		if key == "money": rot = p["trav"] * 0.04
		c.draw_set_transform(pos, rot, Vector2(big / 6.0, big / 6.0)); c.draw_texture(Art.tex("fx/%s.webp" % key), -Art.origin("fx", key)); c.draw_set_transform(Vector2.ZERO, 0, Vector2.ONE)
	elif p["type"] == "bullet":
		c.draw_line(pos - Vector2(cos(ang), sin(ang)) * 12 * big, pos + Vector2(cos(ang), sin(ang)) * 4 * big, Color("#fff2b0"), 2.4 * big)
	elif p["type"] == "pellet":
		for i in 5: c.draw_circle(pos + Vector2((i % 2) * 4, (i - 2) * 3) * big, 1.8 * big, Color("#fff2b0"))
	elif p["type"] == "plasma":
		c.draw_circle(pos, 6 * big, Color("#c58bff") if p.get("gun", false) else p["acc"]); c.draw_circle(pos, 3 * big, Color.WHITE)
	elif p["type"] == "zap":
		c.draw_circle(pos, 3.6 * big, Color("#ddffff"))

func _draw_fx(c: CanvasItem) -> void:
	var ot: int = Save.S["out"]["tier"]
	# outpost damage
	var hpf = base_hp / base_max
	if hpf < 0.65:
		var rs = RandomNumberGenerator.new(); rs.seed = ot + 3
		for i in (7 if hpf < 0.35 else 4):
			var x = (20 + rs.randf() * 130) * Data.BASE_SC; var y = Data.GROUND - (20 + rs.randf() * 90) * Data.BASE_SC; var pts = PackedVector2Array([Vector2(x, y)])
			for j in 4: x += (rs.randf() - 0.5) * 16 * Data.BASE_SC; y += rs.randf() * 12 * Data.BASE_SC; pts.append(Vector2(x, y))
			c.draw_polyline(pts, Color(0.08, 0.04, 0.04, 0.75), 3.0)
		for i in 2:
			var ph = fmod(rt * 0.5 + i / 2.0, 1.0); var p = Vector2((60 + i * 50) * Data.BASE_SC, Data.GROUND - (80 + ph * 90) * Data.BASE_SC)
			c.draw_texture_rect(Art.tex("fx/soft.png"), Rect2(p - Vector2.ONE * (16 + ph * 30), Vector2.ONE * (32 + ph * 60)), false, Color(0.22, 0.22, 0.22, 0.5 * (1 - ph)))
	var fhp = fac_hp / fac_max
	if fhp < 0.6:
		for i in 3:
			var ph = fmod(rt * 0.7 + i / 3.0, 1.0); var p = Vector2(Data.EBASE_X + (50 + i * 40) * Data.BASE_SC, Data.GROUND - (120 + ph * 80) * Data.BASE_SC)
			c.draw_texture_rect(Art.tex("fx/soft.png"), Rect2(p - Vector2.ONE * (20 + ph * 36), Vector2.ONE * (40 + ph * 72)), false, Color(0.16, 0.16, 0.16, 0.55 * (1 - ph)))
	# boss shield
	if boss != null and not boss.dead:
		var ctr = Vector2(Data.EBASE_X + 180, Data.GROUND - 300); var pts = PackedVector2Array()
		for i in 65: var a = TAU * i / 64.0; pts.append(ctr + Vector2(cos(a) * 220, sin(a) * 380))
		c.draw_polyline(pts, Color(1, 0.83, 0.35, 0.22 + sin(rt * 4) * 0.08), 5.0)
	# heal beams, projectiles
	for f in fx:
		if f["k"] == "heal": var a: float = f["life"] / 0.35; c.draw_line(Vector2(f["x1"], f["y1"]), Vector2(f["x2"], f["y2"]), Color(0.22, 0.85, 0.54, a), 3.0)
	for p in projs: _draw_proj(c, p)
	# particles
	var soft = Art.tex("fx/soft.png")
	for f in fx:
		match f["k"]:
			"p": c.draw_circle(Vector2(f["x"], f["y"]), f["r"], Color(f["col"], min(1.0, f["life"] * 2)))
			"smoke": var r: float = f["r"]; c.draw_texture_rect(soft, Rect2(Vector2(f["x"], f["y"]) - Vector2.ONE * r * 1.3, Vector2.ONE * r * 2.6), false, Color(0.4, 0.4, 0.4, min(0.55, f["life"] * 0.6)))
			"dust": var r: float = f["r"]; c.draw_texture_rect(soft, Rect2(Vector2(f["x"], f["y"]) - Vector2.ONE * r * 1.4, Vector2.ONE * r * 2.8), false, Color(0.79, 0.7, 0.54, max(0.0, f["life"] / f["max"]) * 0.55))
			"ring": c.draw_arc(Vector2(f["x"], f["y"]), f["r"], 0, TAU, 32, Color(f["col"], min(1.0, f["life"] * 3)), 3.0)
			"plus": var a: float = min(1.0, f["life"] * 2); c.draw_rect(Rect2(f["x"] - 1.5, f["y"] - 5, 3, 10), Color(0.22, 0.85, 0.54, a)); c.draw_rect(Rect2(f["x"] - 5, f["y"] - 1.5, 10, 3), Color(0.22, 0.85, 0.54, a))
			"coin": c.draw_set_transform(Vector2(f["x"], f["y"]), f["rot"] * 0.3, Vector2(0.11, 0.11)); c.draw_texture(Art.tex("fx/coin.webp"), -Art.origin("fx", "coin"), Color(1, 1, 1, min(1.0, f["life"]))); c.draw_set_transform(Vector2.ZERO, 0, Vector2.ONE)
			"deb":
				c.draw_set_transform(Vector2(f["x"], f["y"]), f["rot"], Vector2.ONE); var a: float = min(1.0, f["life"] * 1.5)
				c.draw_rect(Rect2(-f["w"] / 2, -f["h"] / 2, f["w"], f["h"]), Color(f["col"], a)); c.draw_rect(Rect2(-f["w"] / 2, -f["h"] / 2, f["w"], f["h"] * 0.35), Color(1, 1, 1, 0.25 * a))
				c.draw_rect(Rect2(-f["w"] / 2, -f["h"] / 2, f["w"], f["h"]), Color(0.1, 0.07, 0.12, a), false, 1.0); c.draw_set_transform(Vector2.ZERO, 0, Vector2.ONE)
			"case": c.draw_set_transform(Vector2(f["x"], f["y"]), f["rot"], Vector2.ONE); c.draw_rect(Rect2(-2.4, -1, 4.8, 2), Color(0.88, 0.69, 0.25, min(1.0, f["life"] * 2))); c.draw_set_transform(Vector2.ZERO, 0, Vector2.ONE)
			"slash":
				var a: float = f["life"] / 0.18; c.draw_set_transform(Vector2(f["x"], f["y"]), 0, Vector2(f["dir"] * f["big"], f["big"]))
				c.draw_arc(Vector2(-6, 0), 18, -1.1, 1.1, 16, Color(f["col"], a), 3.5 * a); c.draw_arc(Vector2(-6, 0), 13, -0.9, 0.9, 12, Color(f["col"], a), 1.5 * a); c.draw_set_transform(Vector2.ZERO, 0, Vector2.ONE)
			"puff": c.draw_circle(Vector2(f["x"], f["y"]), 6 + (0.3 - f["life"]) * 20, Color(0.87, 0.87, 0.87, f["life"] / 0.3 * 0.6))
	# beams (core)
	for f in fx:
		if f["k"] == "beam":
			var a: float = f["life"] / f["max"]; c.draw_line(Vector2(f["x1"], f["y1"]), Vector2(f["x2"], f["y2"]), Color(f["col"], a), f["w"] * a + 1); c.draw_line(Vector2(f["x1"], f["y1"]), Vector2(f["x2"], f["y2"]), Color(1, 1, 1, a), 1.6 * a + 0.4)
	# trajectory preview + landing reticle
	if not over:
		var ready = gun_cd <= 0; var col = Color("#ffe07a") if ready else Color(1, 0.88, 0.48, 0.45); var land = null
		var zf: float = 1.0 / max(0.6, cam_z)
		if Gs["G"]["proj"] == "rail":
			var b = ballistics(gun_ang); var ln: float = Gs["range"]; var dv = Vector2(cos(gun_ang), sin(gun_ang))
			if dv.y > 0: ln = min(ln, (Data.GROUND - 2 - b["m"].y) / dv.y)
			c.draw_dashed_line(b["m"], b["m"] + dv * ln, Color(0, 0, 0, 0.45), 4.5 * zf, 10 * zf); c.draw_dashed_line(b["m"], b["m"] + dv * ln, col, 2.6 * zf, 10 * zf); land = b["m"] + dv * ln
		else:
			var tr = trajectory(gun_ang); land = tr["land"]; var P: PackedVector2Array = tr["pts"]; var off = int(fmod(rt * 3, 1.0) * 6)
			for i in P.size():
				if (i + off) % 6 != 0: continue
				var fade: float = max(0.25, 1.0 - float(i) / P.size() * 0.6)
				c.draw_circle(P[i], 3.6 * zf, Color(0, 0, 0, 0.45 * fade)); c.draw_circle(P[i], 2.2 * zf, Color(col, col.a * fade))
		if land != null:
			c.draw_set_transform(land, 0, Vector2(zf, zf * 0.35))
			c.draw_arc(Vector2.ZERO, 20, 0, TAU, 40, Color(0, 0, 0, 0.5), 5.0); c.draw_arc(Vector2.ZERO, 20, 0, TAU, 40, col, 2.6)
			if not ready: c.draw_arc(Vector2.ZERO, 20, -PI / 2, -PI / 2 + TAU * (1 - gun_cd / Gs["cd"]), 40, Color("#ffe07a"), 3.4)
			c.draw_set_transform(Vector2.ZERO, 0, Vector2.ONE)
			if Gs["G"].get("aoe", 0.0) > 0:
				c.draw_set_transform(land, 0, Vector2(1, 0.35)); c.draw_circle(Vector2.ZERO, Gs["G"]["aoe"], Color(1, 0.69, 0.18, 0.16)); c.draw_set_transform(Vector2.ZERO, 0, Vector2.ONE)
			var bob = sin(rt * 6) * 3
			c.draw_set_transform(land, 0, Vector2(zf, zf))
			c.draw_line(Vector2(0, -2), Vector2(0, -26 - bob), Color(0, 0, 0, 0.5), 4); c.draw_line(Vector2(0, -2), Vector2(0, -26 - bob), col, 2)
			c.draw_colored_polygon(PackedVector2Array([Vector2(-6, -20 - bob), Vector2(6, -20 - bob), Vector2(0, -10 - bob)]), col)
			c.draw_set_transform(Vector2.ZERO, 0, Vector2.ONE)
		if aim["manual"]:
			c.draw_set_transform(Vector2(aim["x"], aim["y"]), rt * 0.8, Vector2(zf, zf))
			for i in 4:
				var d = Vector2.UP.rotated(i * PI / 2); c.draw_line(d * 6, d * 13, Color(0, 0, 0, 0.55), 4); c.draw_line(d * 6, d * 13, Color.WHITE, 2)
			c.draw_set_transform(Vector2.ZERO, 0, Vector2.ONE)

func _draw_glow(c: CanvasItem) -> void:
	var g = Art.tex("fx/glow.png")
	var put = func(p: Vector2, r: float, col: Color, a: float):
		c.draw_texture_rect(g, Rect2(p - Vector2.ONE * r, Vector2.ONE * r * 2), false, Color(col, a))
	var ot: int = Save.S["out"]["tier"]
	if ot == 7:
		var al = 0.16 + sin(rt * 2) * 0.05; var ctr = Vector2(84 * Data.BASE_SC, Data.GROUND)
		for i in 3: c.draw_arc(ctr, (248 - i * 6) * Data.BASE_SC, PI, TAU, 64, Color(0.77, 0.55, 1.0, al * (1.0 - i * 0.3)), 6.0 - i * 2)
	if base_flash > 0: put.call(Vector2(180, Data.GROUND - 180), 260, Color("#ff5a3a"), base_flash * 0.35)
	if fac_flash > 0: put.call(Vector2(Data.EBASE_X + 150, Data.GROUND - 200), 260, Color("#fff2b0"), fac_flash * 0.3)
	if not M["boss"]:
		var ex = Data.EBASE_X - 16 + 126 * Data.BASE_SC; var eyy = Data.GROUND - 60 * Data.BASE_SC
		put.call(Vector2(ex, eyy), 36 + sin(rt * 3) * 4, Color("#ff3b30"), 0.85); c.draw_circle(Vector2(ex, eyy), 9, Color("#ff7060"))
		var bl = sin(rt * 5) > 0
		if bl:
			for lx in [60, 160]: put.call(Vector2(Data.EBASE_X - 16 + lx * Data.BASE_SC, Data.GROUND - 176 * Data.BASE_SC), 22, Color("#ffb02e"), 0.9)
		if fac_hp / fac_max < 0.6 and randf() < 0.15: put.call(Vector2(Data.EBASE_X + randf() * 240, Data.GROUND - 60 - randf() * 240), 16, Color("#ffb02e"), 0.9)
	for e in units + robots:
		if e.flash > 0.05:
			var hb = hitbox(e); put.call(hb.get_center(), max(22.0, hb.size.y * 0.5), Color.WHITE, e.flash * 0.28)
	for p in projs:
		var pos = Vector2(p["x"], p["y"]); var big = 1.5 if p.get("gun", false) else 1.15
		match p["type"]:
			"bullet": put.call(pos, 9 * big, Color("#ffb02e"), 0.8)
			"pellet": put.call(pos, 10 * big, Color("#ffb02e"), 0.6)
			"plasma": put.call(pos, 22 * big, Color("#c58bff") if p.get("gun", false) else p["acc"], 1.0)
			"zap": put.call(pos, 14 * big, Color("#5ef0ff"), 1.0)
			"rocket": put.call(pos - Vector2(p["vx"], p["vy"]).normalized() * 14 if p.get("free", false) else pos, 16, Color("#ffb02e"), 0.9)
			"shell": put.call(pos, 8, Color("#ffb02e"), 0.5)
	for f in fx:
		match f["k"]:
			"flash": put.call(Vector2(f["x"], f["y"]), f["r"], Color("#fff2b0"), min(1.0, f["life"] * 10))
			"beam":
				var a: float = f["life"] / f["max"]; c.draw_line(Vector2(f["x1"], f["y1"]), Vector2(f["x2"], f["y2"]), Color(f["col"], a * 0.5), f["w"] * 3.5 * a)
				put.call(Vector2(f["x1"], f["y1"]), 18, f["col"], a)
			"ring": put.call(Vector2(f["x"], f["y"]), f["r"] * 0.9, f["col"], min(1.0, f["life"] * 3) * 0.35)
	if gun_recoil > 0.6:
		var gt: int = Save.S["gun"]["tier"]
		if gt >= 4:
			var b = ballistics(gun_ang); put.call(b["m"], 36 if gt >= 6 else 26, (Color("#4cc9ff") if gt == 6 else (Color("#c58bff") if gt == 7 else Color("#ffb02e"))), gun_recoil)
	if gun_cd <= 0 and Save.S["gun"]["tier"] >= 6: put.call(gun_pivot(), 22, Color("#4cc9ff") if Save.S["gun"]["tier"] == 6 else Color("#c58bff"), 0.6 + sin(rt * 6) * 0.3)

func _draw_top(c: CanvasItem) -> void:
	for e in units + robots:
		if e.hp < e.maxhp:
			var hb = hitbox(e); var w: float = max(34.0, hb.size.x * 0.9) if e.kind == "robot" else 36.0
			var yy: float = hb.position.y - 12 if e.kind == "robot" else base_y(e) - 76 * Data.US
			var x0: float = e.position.x - w / 2
			c.draw_rect(Rect2(x0 - 1, yy - 1, w + 2, 7), Color(0, 0, 0, 0.6))
			c.draw_rect(Rect2(x0, yy, w * max(0.0, e.hp / e.maxhp), 5), Color("#5dff7a") if e.team == 0 else Color("#ff5a5a"))
			c.draw_rect(Rect2(x0, yy, w * max(0.0, e.hp / e.maxhp), 2), Color(1, 1, 1, 0.35))
	var zf: float = sqrt(1.0 / min(1.0, cam_z))
	for t in texts:
		var pop: float = (1.0 + (0.12 - t["age"]) * 4 if t["age"] < 0.12 else 1.0) * zf
		var size = int(t["size"] * pop); var a: float = clamp(t["life"] * 2, 0.0, 1.0)
		var fnt: Font = Art.font_bold; var tw = fnt.get_string_size(t["s"], HORIZONTAL_ALIGNMENT_LEFT, -1, size).x
		var pos = Vector2(t["x"] - tw / 2, t["y"])
		c.draw_string_outline(fnt, pos, t["s"], HORIZONTAL_ALIGNMENT_LEFT, -1, size, 4, Color(0, 0, 0, 0.75 * a))
		c.draw_string(fnt, pos, t["s"], HORIZONTAL_ALIGNMENT_LEFT, -1, size, Color(t["col"], a))

# ======================================================================
# HUD
func _build_hud() -> void:
	hud = CanvasLayer.new(); hud.layer = 10; add_child(hud)
	hud_paint = PainterCtl.new(); hud_paint.set_anchors_preset(Control.PRESET_FULL_RECT); hud_paint.mouse_filter = Control.MOUSE_FILTER_IGNORE; hud_paint.fn = _draw_hud; hud.add_child(hud_paint)
	# bottom bar
	var bar = PanelContainer.new(); bar.set_anchors_preset(Control.PRESET_BOTTOM_WIDE); bar.offset_top = -HUD_H; bar.offset_bottom = 0
	var sb = UI.sbox(Color("#1a1420"), 0, 0); sb.border_width_top = 3; sb.border_color = Color.BLACK; sb.content_margin_left = 14; sb.content_margin_right = 14
	bar.add_theme_stylebox_override("panel", sb); hud.add_child(bar)
	var row = UI.hbox(10); row.alignment = BoxContainer.ALIGNMENT_CENTER; bar.add_child(row)
	var mbox = UI.panel(Color("#0d0a12"), 12); mbox.custom_minimum_size = Vector2(170, 0); row.add_child(mbox)
	var mv = UI.vbox(0); mbox.add_child(mv)
	hud_money = UI.label("$0", 30, Color("#7dff8a"), Art.font_title); mv.add_child(hud_money)
	hud_money_sub = UI.label("", 13, UI.MUTE); mv.add_child(hud_money_sub)
	for i in 4:
		var cid: String = Data.CHAR_ORDER[i]; var C: Dictionary = Data.CHARS[cid]
		var b = UI.button("", UI.PANEL2, UI.INK, 15); b.custom_minimum_size = Vector2(158, 84); b.focus_mode = Control.FOCUS_NONE
		var sbn = UI.sbox(UI.PANEL2, 12, 2, Color.BLACK, 4); sbn.border_width_bottom = 6; sbn.border_color = C["color"]
		b.add_theme_stylebox_override("normal", sbn); var sbh = sbn.duplicate(); sbh.bg_color = UI.PANEL2.lightened(0.1); b.add_theme_stylebox_override("hover", sbh); b.add_theme_stylebox_override("pressed", sbn)
		var hb = UI.hbox(6); hb.set_anchors_preset(Control.PRESET_FULL_RECT); hb.offset_left = 6; hb.offset_right = -6; hb.mouse_filter = Control.MOUSE_FILTER_IGNORE; b.add_child(hb)
		var por = TextureRect.new(); por.texture = Art.char_frame_tex(cid, Save.S["chars"][cid]["tier"], 0, Rect2(160, 40, 140, 140)); por.custom_minimum_size = Vector2(64, 64)
		por.expand_mode = TextureRect.EXPAND_IGNORE_SIZE; por.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED; por.mouse_filter = Control.MOUSE_FILTER_IGNORE; hb.add_child(por)
		var vb = UI.vbox(0); vb.alignment = BoxContainer.ALIGNMENT_CENTER; vb.mouse_filter = Control.MOUSE_FILTER_IGNORE; hb.add_child(vb)
		var nl = UI.label(C["name"], 17, UI.INK, Art.font_bold); nl.mouse_filter = Control.MOUSE_FILTER_IGNORE; vb.add_child(nl)
		var cl = UI.label("$%d" % stats[cid]["cost"], 15, Color("#7dff8a"), Art.font_bold); cl.mouse_filter = Control.MOUSE_FILTER_IGNORE; vb.add_child(cl)
		var kl = UI.label("key %d" % (i + 1), 11, UI.MUTE); kl.mouse_filter = Control.MOUSE_FILTER_IGNORE; vb.add_child(kl)
		var cdr = ColorRect.new(); cdr.color = Color(0, 0, 0, 0.6); cdr.mouse_filter = Control.MOUSE_FILTER_IGNORE; cdr.set_anchors_preset(Control.PRESET_FULL_RECT); b.add_child(cdr)
		b.pressed.connect(func(): spawn_char(cid))
		row.add_child(b); deploy_btns[cid] = {"b": b, "cd": cdr, "cost": cl}
	gun_btn = UI.button("", Color("#3a2412"), UI.INK, 14); gun_btn.custom_minimum_size = Vector2(150, 84); gun_btn.focus_mode = Control.FOCUS_NONE
	var gv = UI.vbox(0); gv.set_anchors_preset(Control.PRESET_FULL_RECT); gv.alignment = BoxContainer.ALIGNMENT_CENTER; gv.mouse_filter = Control.MOUSE_FILTER_IGNORE; gun_btn.add_child(gv)
	for l in [UI.label("SPACE", 18, UI.GOLD, Art.font_title), UI.label(Data.GUNS[Save.S["gun"]["tier"]]["n"], 13, UI.INK, Art.font_bold), UI.label("mouse aim · click fire", 11, UI.MUTE)]:
		l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER; l.mouse_filter = Control.MOUSE_FILTER_IGNORE; gv.add_child(l)
	gun_cd_bar = ColorRect.new(); gun_cd_bar.color = UI.GOLD; gun_cd_bar.mouse_filter = Control.MOUSE_FILTER_IGNORE; gun_cd_bar.set_anchors_preset(Control.PRESET_BOTTOM_WIDE); gun_cd_bar.offset_top = -5; gun_btn.add_child(gun_cd_bar)
	gun_btn.button_down.connect(func(): firing = true; fire_gun()); gun_btn.button_up.connect(func(): firing = false)
	row.add_child(gun_btn)
	var quit = UI.button("Retreat", UI.PANEL2, UI.MUTE, 15); quit.custom_minimum_size = Vector2(96, 60); quit.pressed.connect(_on_retreat); row.add_child(quit)
	# top controls: camera + speed
	var top = UI.hbox(4); top.set_anchors_preset(Control.PRESET_CENTER_TOP); top.offset_top = 52; top.offset_left = -270; top.offset_right = 270; top.alignment = BoxContainer.ALIGNMENT_CENTER; hud.add_child(top)
	for spec in [["◀","l"],["−","out"],["Fit","fit"],["+","in"],["▶","r"]]:
		var b = UI.button(spec[0], Color("#0d0a12"), UI.INK, 16, null, 10); b.custom_minimum_size = Vector2(46, 38); b.focus_mode = Control.FOCUS_NONE
		var k: String = spec[1]; b.pressed.connect(func(): _cam_btn(k)); top.add_child(b)
	var spacer = Control.new(); spacer.custom_minimum_size = Vector2(16, 0); top.add_child(spacer)
	for s in [0.0, 1.0, 1.5, 2.0]:
		var b = UI.button("❚❚" if s == 0 else ("%sx" % str(s).trim_suffix(".0")), Color("#0d0a12"), UI.INK, 15, null, 10); b.toggle_mode = true; b.custom_minimum_size = Vector2(52, 38); b.focus_mode = Control.FOCUS_NONE
		var on = UI.sbox(UI.GOLD, 10, 2, Color.BLACK, 2); b.add_theme_stylebox_override("pressed", on); b.add_theme_color_override("font_pressed_color", Color.BLACK)
		b.set_meta("s", s); b.pressed.connect(func(): set_speed(s)); top.add_child(b); speed_btns.append(b)
	set_speed(1.0)
	banner_a = UI.title("", 32, UI.GOLD); banner_a.set_anchors_preset(Control.PRESET_CENTER); banner_a.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER; banner_a.offset_left = -600; banner_a.offset_right = 600; banner_a.offset_top = -170; hud.add_child(banner_a)
	banner_a.add_theme_constant_override("outline_size", 8); banner_a.add_theme_color_override("font_outline_color", Color.BLACK)
	banner_b = UI.label("", 17, UI.INK, Art.font_bold); banner_b.set_anchors_preset(Control.PRESET_CENTER); banner_b.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER; banner_b.offset_left = -600; banner_b.offset_right = 600; banner_b.offset_top = -124; hud.add_child(banner_b)
	banner_b.add_theme_constant_override("outline_size", 6); banner_b.add_theme_color_override("font_outline_color", Color.BLACK)
	pause_lbl = UI.title("PAUSED", 56, UI.INK); pause_lbl.set_anchors_preset(Control.PRESET_CENTER); pause_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER; pause_lbl.offset_left = -300; pause_lbl.offset_right = 300; pause_lbl.offset_top = -80; pause_lbl.visible = false; hud.add_child(pause_lbl)

func _cam_btn(k: String) -> void:
	match k:
		"in": zoom_at(view_size().x / 2, 1.25)
		"out": zoom_at(view_size().x / 2, 0.8)
		"fit": cam_z = min_zoom(); cam_x = 0; cam_clamp()
		"l": cam_x -= view_size().x * 0.4 / cam_z; cam_clamp()
		"r": cam_x += view_size().x * 0.4 / cam_z; cam_clamp()

func _on_retreat() -> void:
	if over: return
	get_parent().confirm_retreat(self)

func _update_hud() -> void:
	hud_money.text = "$%d" % int(money)
	hud_money_sub.text = "+$%.1f/s · cap $%s" % [O["inc"], UI.fmt(O["cap"])]
	for cid in deploy_btns:
		var d: Dictionary = deploy_btns[cid]; var st: Dictionary = stats[cid]
		d["cd"].anchor_right = cool[cid] / st["cool"]; d["cost"].text = "$%d" % st["cost"]
		d["b"].modulate = Color(1, 1, 1) if money >= st["cost"] else Color(0.55, 0.55, 0.6)
	gun_cd_bar.anchor_right = 1.0 - gun_cd / Gs["cd"]
	var a: float = clamp(min(banner_life * 2, (3.2 - banner_life) * 4), 0.0, 1.0)
	banner_a.text = banner_txt[0]; banner_b.text = banner_txt[1]; banner_a.modulate.a = a; banner_b.modulate.a = a
	pause_lbl.visible = paused and not over
	hud_paint.queue_redraw()

func _draw_hud(c: Control) -> void:
	var vs = view_size()
	var bar = func(x: float, y: float, w: float, f: float, col: Color, l: String, v: String):
		c.draw_style_box(UI.sbox(Color(0.04, 0.03, 0.06, 0.78), 8, 2, Color.BLACK), Rect2(x, y, w, 26))
		c.draw_rect(Rect2(x + 4, y + 4, (w - 8) * clamp(f, 0.0, 1.0), 18), col); c.draw_rect(Rect2(x + 4, y + 4, (w - 8) * clamp(f, 0.0, 1.0), 6), Color(1, 1, 1, 0.22))
		c.draw_string_outline(Art.font_bold, Vector2(x + 10, y + 18), l, HORIZONTAL_ALIGNMENT_LEFT, -1, 13, 3, Color.BLACK); c.draw_string(Art.font_bold, Vector2(x + 10, y + 18), l, HORIZONTAL_ALIGNMENT_LEFT, -1, 13, Color.WHITE)
		c.draw_string_outline(Art.font_bold, Vector2(x, y + 18), v, HORIZONTAL_ALIGNMENT_RIGHT, w - 10, 13, 3, Color.BLACK); c.draw_string(Art.font_bold, Vector2(x, y + 18), v, HORIZONTAL_ALIGNMENT_RIGHT, w - 10, 13, Color.WHITE)
	bar.call(14, 14, 320, base_hp / base_max, Color("#3cc96a"), Data.OUTPOST_NAMES[Save.S["out"]["tier"]], UI.fmt(ceil(base_hp)))
	bar.call(vs.x - 334, 14, 320, fac_hp / fac_max, Color("#ffd35a") if (boss != null and not boss.dead) else Color("#e04040"), "Gold Tower" if M["boss"] else "Robot Factory", UI.fmt(ceil(fac_hp)))
	if boss != null and not boss.dead: bar.call(vs.x / 2 - 190, 96, 380, boss.hp / boss.maxhp, Color("#ffd35a"), "The Richest Man", UI.fmt(ceil(boss.hp)))
	var title = "M%d · %s" % [m, M["name"]]; var tw = Art.font_title.get_string_size(title, HORIZONTAL_ALIGNMENT_LEFT, -1, 20).x
	c.draw_string_outline(Art.font_title, Vector2(vs.x / 2 - tw / 2, 36), title, HORIZONTAL_ALIGNMENT_LEFT, -1, 20, 6, Color(0, 0, 0, 0.7)); c.draw_string(Art.font_title, Vector2(vs.x / 2 - tw / 2, 36), title, HORIZONTAL_ALIGNMENT_LEFT, -1, 20, Color.WHITE)
	# minimap
	var r = minimap_rect(); var sx = func(x: float) -> float: return r.position.x + x / Data.WORLD_W * r.size.x
	c.draw_style_box(UI.sbox(Color(0.04, 0.03, 0.06, 0.78), 6, 2, Color.BLACK), r.grow(3))
	c.draw_rect(Rect2(sx.call(0), r.position.y + 3, sx.call(Data.PBASE_X) - sx.call(0), r.size.y - 6), Color("#3cc96a"))
	c.draw_rect(Rect2(sx.call(Data.EBASE_X), r.position.y + 3, sx.call(Data.WORLD_W) - sx.call(Data.EBASE_X), r.size.y - 6), Color("#ffd35a") if M["boss"] else Color("#e04040"))
	for e in robots: c.draw_rect(Rect2(sx.call(e.position.x) - 1.5, r.position.y + (4 if e.R.get("fly", false) else 9), 5 if e.R.get("boss", false) else 3, 8 if e.R.get("boss", false) else 5), Color("#ffd35a") if e.R.get("boss", false) else Color("#ff5a5a"))
	for e in units: c.draw_rect(Rect2(sx.call(e.position.x) - 1.5, r.position.y + 9, 3, 5), Data.CHARS[e.type]["color"])
	var vx: float = sx.call(cam_x); var vw = vs.x / cam_z / Data.WORLD_W * r.size.x
	c.draw_rect(Rect2(vx, r.position.y - 1, vw, r.size.y + 2), Color.WHITE, false, 1.6)
	if banner_life > 0:
		var a: float = clamp(min(banner_life * 2, (3.2 - banner_life) * 4), 0.0, 1.0)
		c.draw_rect(Rect2(0, vs.y / 2 - 200, vs.x, 92), Color(0.04, 0.03, 0.06, 0.7 * a))
	if paused and not over: c.draw_rect(Rect2(Vector2.ZERO, vs), Color(0, 0, 0, 0.45))

func cleanup() -> void:
	Sound.clear_world()
