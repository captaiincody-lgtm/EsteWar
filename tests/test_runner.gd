extends Node
## Headless checks. Run:
##   godot --headless --path . res://tests/test_runner.tscn             (smoke + ballistics)
##   godot --headless --path . res://tests/test_runner.tscn -- campaign (auto-play balance sim)
const BattleScript := preload("res://scripts/battle.gd")
func _ready() -> void:
	var args := OS.get_cmdline_user_args()
	if "campaign" in args: campaign()
	else: smoke()
	get_tree().quit()

func new_battle(m: int):
	var b = BattleScript.new(); add_child(b); b.setup(m, true); return b

func run(b, max_t := 900.0, ai := true) -> void:
	var steps := 0
	while not b.over and b.time < max_t:
		if ai:
			for cid in Data.CHAR_ORDER: b.spawn_char(cid)
			b.firing = true
		b.tick(1.0 / 60.0); steps += 1

func smoke() -> void:
	Save.reset()
	var b = new_battle(1)
	print("M1 factory hp=", b.fac_max, " pool=", b.M["pool"].keys())
	var lob: float = b.max_lob() / b.Gs["range"]
	print("lob ratio=%.3f (target 1.2)" % lob)
	# auto-aim accuracy: put a robot at various distances and check landing
	var hits := 0
	for d in [0.4, 0.7, 0.95, 1.1]:
		var r = b.spawn_robot("tincan", b.gun_pivot().x + d * b.Gs["range"]); r.walking = false
		var ang: float = b.aim_angle(); var tr: Dictionary = b.trajectory(ang)
		var ok := false
		for p in tr["pts"]:
			if b.hitbox(r).has_point(p): ok = true; break
		hits += int(ok); r.dead = true; b._cull(); b.auto_aim = null
	print("auto-aim hits %d/4" % hits)
	run(b)
	print("M1 result win=", b.result.get("win"), " t=%.0f kills=%d coins=%d" % [b.time, b.kills, b.result.get("coins", 0)])
	b.free()
	for m in [6, 12, 24]:
		var bb = new_battle(m); run(bb, 30.0); print("M%d 30s ok robots=%d units=%d" % [m, bb.robots.size(), bb.units.size()]); bb.free()
	print("SMOKE DONE")

# Same strategy as the web build's balance sim: buy techs first, keep a reserve
# for the next tech, spend the rest on the cheapest stat upgrades; farm the
# previous mission after a loss.
func shop() -> void:
	var S: Dictionary = Save.S
	var bought := true
	while bought:
		bought = false
		var min_c := 99
		for cid in Data.CHAR_ORDER: min_c = mini(min_c, S["chars"][cid]["tier"])
		for cid in Data.CHAR_ORDER:
			var d: Dictionary = S["chars"][cid]
			if d["tier"] < S["out"]["tier"] and S["coins"] >= Data.tech_cost("char", d["tier"]):
				S["coins"] -= Data.tech_cost("char", d["tier"]); d["tier"] += 1; bought = true
		if S["gun"]["tier"] < S["out"]["tier"] and S["coins"] >= Data.tech_cost("gun", S["gun"]["tier"]):
			S["coins"] -= Data.tech_cost("gun", S["gun"]["tier"]); S["gun"]["tier"] += 1; bought = true
		if min_c >= S["out"]["tier"] and S["gun"]["tier"] >= S["out"]["tier"] and S["out"]["tier"] < Data.MAX_TIER and S["coins"] >= Data.tech_cost("outpost", S["out"]["tier"]):
			S["coins"] -= Data.tech_cost("outpost", S["out"]["tier"]); S["out"]["tier"] += 1; bought = true
	var min_c := 99
	for cid in Data.CHAR_ORDER: min_c = mini(min_c, S["chars"][cid]["tier"])
	var reserve := 0
	if min_c < S["out"]["tier"]: reserve = Data.tech_cost("char", min_c)
	elif S["gun"]["tier"] < S["out"]["tier"]: reserve = Data.tech_cost("gun", S["gun"]["tier"])
	elif S["out"]["tier"] < Data.MAX_TIER: reserve = Data.tech_cost("outpost", S["out"]["tier"])
	var budget: float = max(0, S["coins"] - reserve) + 0.15 * min(S["coins"], reserve)
	for it in 500:
		var best = null; var bc := 1 << 40
		for cid in Data.CHAR_ORDER:
			var d: Dictionary = S["chars"][cid]
			for u in Data.CHAR_UPS:
				if u["k"] != "spd" and d["up"][u["k"]] < u["max"]:
					var c: int = Data.up_cost(u, d["up"][u["k"]])
					if c < bc: bc = c; best = [d["up"], u["k"]]
		for u in Data.OUT_UPS:
			if S["out"][u["k"]] < u["max"] and Data.up_cost(u, S["out"][u["k"]]) < bc: bc = Data.up_cost(u, S["out"][u["k"]]); best = [S["out"], u["k"]]
		for u in Data.GUN_UPS:
			if S["gun"][u["k"]] < u["max"] and Data.up_cost(u, S["gun"][u["k"]]) < bc: bc = Data.up_cost(u, S["gun"][u["k"]]); best = [S["gun"], u["k"]]
		if best == null or bc > budget: break
		budget -= bc; S["coins"] -= bc; best[0][best[1]] += 1

func play(m: int) -> Dictionary:
	var b = new_battle(m); b.firing = true
	var order := ["wes","esteban","cody","zach","esteban","wes","zach"]; var qi := 0; var i := 0
	while i < 60 * 900 and not b.over:
		if i % 6 == 0 and b.spawn_char(order[qi % order.size()]): qi += 1
		b.tick(1.0 / 60.0); i += 1
	var r := {"win": b.result.get("win", false), "time": b.time, "base": b.base_hp / b.base_max, "prog": 1 - b.fac_hp / b.fac_max}
	b.free(); return r

func campaign() -> void:
	Save.reset(); var total := 0; var t0 := Time.get_ticks_msec()
	for m in range(1, Data.NUM_MISSIONS + 1):
		var attempts := 0; var farm := 0; var r := {}
		while true:
			shop(); attempts += 1; r = play(m)
			if r["win"] or attempts > 40: break
			if m > 1: shop(); play(m - 1); farm += 1
		total += attempts + farm
		var S: Dictionary = Save.S
		print("M%2d attempts=%d farm=%d win=%s t=%3.0fs base=%3.0f%% | out T%d gun T%d chars T%s lv %s coins %d" % [m, attempts, farm, str(r["win"]), r["time"], r["base"] * 100, S["out"]["tier"], S["gun"]["tier"],
			"".join(Data.CHAR_ORDER.map(func(c): return str(S["chars"][c]["tier"]))), "/".join(Data.CHAR_ORDER.map(func(c): return str(S["chars"][c]["lvl"]))), S["coins"]])
		if not r["win"]: break
	print("CAMPAIGN total battles %d  wall %.0fs" % [total, (Time.get_ticks_msec() - t0) / 1000.0])
