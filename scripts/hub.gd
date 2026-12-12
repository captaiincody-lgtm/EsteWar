extends Control
## Hub: squad, outpost and gun upgrades, mission select, plus all modals.

var main
var coins_lbl: Label
var squad_grid: GridContainer
var base_row: HBoxContainer
var mission_grid: GridContainer
var detail: VBoxContainer
var progress_lbl: Label
var snd_btn: Button

func _ready() -> void:
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	var bg = ColorRect.new(); bg.color = UI.BG; bg.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT); add_child(bg)
	var root = UI.vbox(0); root.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT); add_child(root)
	# header
	var head = PanelContainer.new(); var hs = UI.sbox(Color("#211722"), 0); hs.border_width_bottom = 3; hs.border_color = Color.BLACK; hs.content_margin_left = 24; hs.content_margin_right = 24
	head.add_theme_stylebox_override("panel", hs); root.add_child(head)
	var hrow = UI.hbox(14); head.add_child(hrow)
	var logo = UI.title("ESTEWAR", 40, UI.GOLD); logo.add_theme_color_override("font_shadow_color", Color("#7a3a06")); logo.add_theme_constant_override("shadow_offset_x", 3); logo.add_theme_constant_override("shadow_offset_y", 3)
	logo.add_theme_constant_override("outline_size", 6); logo.add_theme_color_override("font_outline_color", Color.BLACK); hrow.add_child(logo)
	var sub = UI.label("Cavemen vs. the Machines", 15, UI.MUTE, Art.font_bold); sub.size_flags_vertical = Control.SIZE_SHRINK_CENTER; hrow.add_child(sub)
	var sp = Control.new(); sp.size_flags_horizontal = Control.SIZE_EXPAND_FILL; hrow.add_child(sp)
	var wal = PanelContainer.new(); wal.add_theme_stylebox_override("panel", UI.sbox(Color("#0d0a12"), 999, 2, Color("#5a4214"))); hrow.add_child(wal)
	var wrow = UI.hbox(8); wal.add_child(wrow); wrow.add_child(UI.coin_icon(30))
	coins_lbl = UI.label("0", 22, UI.GOLD, Art.font_title); wrow.add_child(coins_lbl)
	snd_btn = UI.button("Sound: On", Color("#0d0a12"), UI.GOLD, 15); snd_btn.pressed.connect(_toggle_sound); hrow.add_child(snd_btn)
	var set_btn = UI.button("Settings", Color("#0d0a12"), UI.MUTE, 15); set_btn.pressed.connect(open_settings); hrow.add_child(set_btn)
	# body
	var margin = MarginContainer.new(); margin.size_flags_vertical = Control.SIZE_EXPAND_FILL
	for k in ["left","right","top","bottom"]: margin.add_theme_constant_override("margin_" + k, 18)
	root.add_child(margin)
	var cols = UI.hbox(18); margin.add_child(cols)
	var left = UI.panel(); left.size_flags_horizontal = Control.SIZE_EXPAND_FILL; left.size_flags_stretch_ratio = 1.15; cols.add_child(left)
	var lv = UI.vbox(12); left.add_child(lv)
	var lh = UI.hbox(10); lv.add_child(lh); lh.add_child(UI.title("Squad", 22)); var lsub = UI.label("Click a fighter to upgrade", 14, UI.MUTE); lsub.size_flags_vertical = Control.SIZE_SHRINK_CENTER; lh.add_child(lsub)
	squad_grid = GridContainer.new(); squad_grid.columns = 2; squad_grid.add_theme_constant_override("h_separation", 12); squad_grid.add_theme_constant_override("v_separation", 12); lv.add_child(squad_grid)
	base_row = UI.hbox(12); lv.add_child(base_row)
	var hint = UI.label("Troop and mounted-gun technology can't pass your Outpost's age. Upgrade the Outpost to unlock the next era.", 13, UI.MUTE); hint.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART; lv.add_child(hint)
	var right = UI.panel(); right.size_flags_horizontal = Control.SIZE_EXPAND_FILL; cols.add_child(right)
	var rv = UI.vbox(12); right.add_child(rv)
	var rh = UI.hbox(10); rv.add_child(rh); rh.add_child(UI.title("Missions", 22)); progress_lbl = UI.label("", 14, UI.MUTE); progress_lbl.size_flags_vertical = Control.SIZE_SHRINK_CENTER; rh.add_child(progress_lbl)
	mission_grid = GridContainer.new(); mission_grid.columns = 8; mission_grid.add_theme_constant_override("h_separation", 8); mission_grid.add_theme_constant_override("v_separation", 8); rv.add_child(mission_grid)
	var dp = PanelContainer.new(); dp.add_theme_stylebox_override("panel", UI.sbox(UI.PANEL2, 14, 2, UI.LINE)); dp.size_flags_vertical = Control.SIZE_EXPAND_FILL; rv.add_child(dp)
	detail = UI.vbox(10); dp.add_child(detail)

func refresh() -> void:
	var S: Dictionary = Save.S
	coins_lbl.text = UI.fmt(S["coins"]); snd_btn.text = "Sound: On" if Save.settings["on"] else "Sound: Off"
	for c in squad_grid.get_children(): c.queue_free()
	for cid in Data.CHAR_ORDER: squad_grid.add_child(_char_card(cid))
	for c in base_row.get_children(): c.queue_free()
	base_row.add_child(_base_card()); base_row.add_child(_gun_card())
	for c in mission_grid.get_children(): c.queue_free()
	for m in range(1, Data.NUM_MISSIONS + 1):
		var lock: bool = m > S["cleared"] + 1
		var col = Color("#2f5a3a") if m <= S["cleared"] else (Color("#a0661a") if m == S["cleared"] + 1 else Color("#3a2f46"))
		if lock: col = Color("#1d1824")
		var b = UI.button(str(m), col, Color("#4a4058") if lock else UI.INK, 18, Art.font_title, 10)
		b.custom_minimum_size = Vector2(52, 52); b.disabled = lock
		if m == S["sel"]:
			var sel = UI.sbox(col.lightened(0.1), 10, 3, UI.GOLD, 4); b.add_theme_stylebox_override("normal", sel)
		if m in Data.BOSS_MISSIONS: b.text = "%d★" % m
		b.pressed.connect(func(): Save.S["sel"] = m; Save.save(); refresh())
		mission_grid.add_child(b)
	progress_lbl.text = "%d/%d cleared" % [S["cleared"], Data.NUM_MISSIONS]
	_render_detail()

func _card(accent: Color, portrait: Texture2D, lines: Array, on_press: Callable, wide := false) -> Button:
	var b = Button.new(); b.focus_mode = Control.FOCUS_ALL; b.custom_minimum_size = Vector2(0, 118); b.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	var n = UI.sbox(UI.PANEL2, 14, 2, UI.LINE); n.border_width_left = 8; n.border_color = accent
	var h = n.duplicate(); h.bg_color = UI.PANEL2.lightened(0.07); h.border_color = accent
	b.add_theme_stylebox_override("normal", n); b.add_theme_stylebox_override("hover", h); b.add_theme_stylebox_override("pressed", h); b.add_theme_stylebox_override("focus", UI.sbox(Color(0,0,0,0), 14, 3, UI.GOLD))
	b.mouse_default_cursor_shape = Control.CURSOR_POINTING_HAND
	var row = UI.hbox(10); row.set_anchors_preset(Control.PRESET_FULL_RECT); row.offset_left = 14; row.offset_right = -8; row.mouse_filter = Control.MOUSE_FILTER_IGNORE; b.add_child(row)
	var tr = TextureRect.new(); tr.texture = portrait; tr.custom_minimum_size = Vector2(104 if not wide else 120, 108); tr.expand_mode = TextureRect.EXPAND_IGNORE_SIZE; tr.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED; tr.mouse_filter = Control.MOUSE_FILTER_IGNORE; row.add_child(tr)
	var v = UI.vbox(2); v.alignment = BoxContainer.ALIGNMENT_CENTER; v.mouse_filter = Control.MOUSE_FILTER_IGNORE; v.size_flags_horizontal = Control.SIZE_EXPAND_FILL; row.add_child(v)
	for l in lines:
		l.mouse_filter = Control.MOUSE_FILTER_IGNORE
		if l is Label: l.clip_text = true
		v.add_child(l)
	b.pressed.connect(func(): Sound.sfx("click"); on_press.call())
	return b

func _char_card(cid: String) -> Button:
	var C: Dictionary = Data.CHARS[cid]; var d: Dictionary = Save.S["chars"][cid]; var st = Save.char_stats(cid)
	var lines = [UI.title(C["name"], 20), UI.label("%s · Lv %d" % [Data.TIER_NAMES[d["tier"]], d["lvl"]], 13, Color(Data.TIER_COLORS[d["tier"]]), Art.font_bold),
		UI.label("%s · %s" % [C["role"], C["weapons"][d["tier"]]["n"]], 13, UI.MUTE), UI.label("HP %s · DPS %s · $%d" % [UI.fmt(st["hp"]), UI.f1(st["dps"]), st["cost"]], 13, UI.MUTE)]
	var xpb = ProgressBar.new(); xpb.show_percentage = false; xpb.custom_minimum_size = Vector2(0, 7); xpb.max_value = 1.0
	xpb.value = 1.0 if d["lvl"] >= Data.MAX_LVL else float(d["xp"]) / Data.xp_need(d["lvl"])
	xpb.add_theme_stylebox_override("background", UI.sbox(Color("#0d0a12"), 9)); var fill = UI.sbox(Color("#a98bff"), 9); fill.content_margin_top = 0; fill.content_margin_bottom = 0; xpb.add_theme_stylebox_override("fill", fill)
	lines.append(xpb)
	return _card(C["color"], Art.char_frame_tex(cid, d["tier"], 0, Rect2(150, 30, 175, 235)), lines, func(): open_char(cid))

func _base_card() -> Button:
	var o: Dictionary = Save.S["out"]; var O = Save.out_stats()
	return _card(UI.GOLD, Art.tex("bases/outpost_%d.webp" % o["tier"]), [UI.title("Outpost", 20), UI.label(Data.TIER_NAMES[o["tier"]], 13, Color(Data.TIER_COLORS[o["tier"]]), Art.font_bold), UI.label(Data.OUTPOST_NAMES[o["tier"]], 13, UI.MUTE), UI.label("HP %s · $%.1f/s" % [UI.fmt(O["hp"]), O["inc"]], 13, UI.MUTE)], open_outpost, true)

func _gun_card() -> Button:
	var g: Dictionary = Save.S["gun"]; var G = Save.gun_stats()
	return _card(UI.GOLD, Art.tex("guns/gun_%d_1.webp" % g["tier"]), [UI.title("Mounted Gun", 20), UI.label(Data.TIER_NAMES[g["tier"]], 13, Color(Data.TIER_COLORS[g["tier"]]), Art.font_bold), UI.label(Data.GUNS[g["tier"]]["n"], 13, UI.MUTE), UI.label("%s dmg · %.1f/s · range %d" % [UI.f1(G["dmg"]), 1.0 / G["cd"], G["range"]], 13, UI.MUTE)], open_gun, true)

func _render_detail() -> void:
	for c in detail.get_children(): c.queue_free()
	var S: Dictionary = Save.S; var m: int = min(S["sel"], S["cleared"] + 1, Data.NUM_MISSIONS); S["sel"] = m
	var M = Data.build_mission(m); var first: bool = m > S["cleared"]
	var tr = UI.hbox(10); detail.add_child(tr); tr.add_child(UI.title("%d. %s" % [m, M["name"]], 26, UI.GOLD))
	if M["boss"]: var bl = UI.label("BOSS", 13, UI.GOLD, Art.font_bold); bl.size_flags_vertical = Control.SIZE_SHRINK_CENTER; tr.add_child(bl)
	var clears = int(S["clears"].get(str(m), 0))
	detail.add_child(UI.label("%s HP %s · Threat ×%.1f%s" % ["Gold Tower" if M["boss"] else "Robot Factory", UI.fmt(M["factory_hp"]), M["scale"], (" · cleared %d×" % clears) if clears > 0 else ""], 14, UI.MUTE))
	var bots = HFlowContainer.new(); bots.add_theme_constant_override("h_separation", 8); bots.add_theme_constant_override("v_separation", 8); detail.add_child(bots)
	var types: Array = M["pool"].keys()
	if M["boss"]: types.append("boss")
	for t in types:
		var p = PanelContainer.new(); var ps = UI.sbox(Color("#120e18"), 10, 2 if t in M["new_types"] else 0, UI.RED); ps.content_margin_left = 4; ps.content_margin_right = 4; ps.content_margin_top = 4; ps.content_margin_bottom = 4
		p.add_theme_stylebox_override("panel", ps); p.tooltip_text = Data.ROBOTS[t]["desc"]
		var v = UI.vbox(0); p.add_child(v)
		var ic = TextureRect.new(); ic.texture = Art.robot_frame_tex(t, 0); ic.custom_minimum_size = Vector2(84, 64); ic.expand_mode = TextureRect.EXPAND_IGNORE_SIZE; ic.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED; v.add_child(ic)
		var nl = UI.label(Data.ROBOTS[t]["n"] + (" · NEW" if t in M["new_types"] else ""), 11, UI.INK, Art.font_bold); nl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER; nl.custom_minimum_size = Vector2(84, 0); nl.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART; v.add_child(nl)
		bots.add_child(p)
	var sp = Control.new(); sp.size_flags_vertical = Control.SIZE_EXPAND_FILL; detail.add_child(sp)
	var br = UI.hbox(10); detail.add_child(br)
	br.add_child(UI.coin_icon(26)); br.add_child(UI.label(UI.fmt(M["reward"] if first else round(M["reward"] * 0.5)), 20, UI.GOLD, Art.font_title))
	var fl = UI.label("first clear" if first else "replay (50%)", 13, UI.MUTE); fl.size_flags_vertical = Control.SIZE_SHRINK_CENTER; br.add_child(fl)
	var sp2 = Control.new(); sp2.size_flags_horizontal = Control.SIZE_EXPAND_FILL; br.add_child(sp2)
	var go = UI.button("Deploy", UI.RED, Color.WHITE, 24, Art.font_title, 14); go.custom_minimum_size = Vector2(180, 56); go.pressed.connect(func(): main.start_battle(m)); br.add_child(go)

# ---------------- modals ----------------
func _modal_shell(title_text: String, sub: String, accent: Color, portrait: Texture2D, next_tex: Texture2D = null, next_lines := "") -> Dictionary:
	var root = UI.vbox(0)
	var head = PanelContainer.new(); var hs = StyleBoxFlat.new(); hs.bg_color = accent.darkened(0.35); hs.content_margin_left = 20; hs.content_margin_right = 20; hs.content_margin_top = 16; hs.content_margin_bottom = 16
	hs.border_width_bottom = 2; hs.border_color = Color.BLACK; head.add_theme_stylebox_override("panel", hs); root.add_child(head)
	var hr = UI.hbox(16); head.add_child(hr)
	var pf = PanelContainer.new(); pf.add_theme_stylebox_override("panel", UI.sbox(Color(0,0,0,0.25), 14)); hr.add_child(pf)
	var tr = TextureRect.new(); tr.texture = portrait; tr.custom_minimum_size = Vector2(150, 150); tr.expand_mode = TextureRect.EXPAND_IGNORE_SIZE; tr.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED; pf.add_child(tr)
	var tv = UI.vbox(4); tv.size_flags_horizontal = Control.SIZE_EXPAND_FILL; tv.alignment = BoxContainer.ALIGNMENT_CENTER; hr.add_child(tv)
	tv.add_child(UI.title(title_text, 34)); var sl = UI.label(sub, 15, Color("#e8dff2")); sl.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART; tv.add_child(sl)
	if next_tex:
		var np = PanelContainer.new(); np.add_theme_stylebox_override("panel", UI.sbox(Color(0,0,0,0.3), 12)); hr.add_child(np)
		var nr = UI.hbox(8); np.add_child(nr)
		var nt = TextureRect.new(); nt.texture = next_tex; nt.custom_minimum_size = Vector2(80, 80); nt.expand_mode = TextureRect.EXPAND_IGNORE_SIZE; nt.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED; nr.add_child(nt)
		var nl = UI.label(next_lines, 13, UI.INK, Art.font_bold); nl.size_flags_vertical = Control.SIZE_SHRINK_CENTER; nr.add_child(nl)
	var close = UI.button("✕", Color("#0d0a12"), UI.INK, 18); close.custom_minimum_size = Vector2(44, 44); close.size_flags_vertical = Control.SIZE_SHRINK_BEGIN; close.pressed.connect(func(): main.close_modal(); refresh()); hr.add_child(close)
	var body = MarginContainer.new(); for k in ["left","right","top","bottom"]: body.add_theme_constant_override("margin_" + k, 20)
	root.add_child(body)
	var cols = UI.hbox(18); body.add_child(cols)
	var stats = GridContainer.new(); stats.columns = 2; stats.add_theme_constant_override("h_separation", 18); stats.add_theme_constant_override("v_separation", 4)
	var sp = PanelContainer.new(); sp.add_theme_stylebox_override("panel", UI.sbox(Color("#120e18"), 12)); sp.size_flags_horizontal = Control.SIZE_EXPAND_FILL; sp.size_flags_stretch_ratio = 0.8; sp.size_flags_vertical = Control.SIZE_SHRINK_BEGIN; sp.add_child(stats); cols.add_child(sp)
	var ups = UI.vbox(8); ups.size_flags_horizontal = Control.SIZE_EXPAND_FILL; ups.size_flags_stretch_ratio = 1.2; cols.add_child(ups)
	return {"root": root, "stats": stats, "ups": ups}

func _stat(grid: GridContainer, k: String, v: String) -> void:
	grid.add_child(UI.label(k, 14, UI.MUTE)); var l = UI.label(v, 14, UI.INK, Art.font_bold); l.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT; l.size_flags_horizontal = Control.SIZE_EXPAND_FILL; grid.add_child(l)

func _up_row(parent: Control, name: String, lv: int, mx: int, cur: String, nxt: String, cost: int, enabled: bool, on_buy: Callable, tech := false, note := "") -> void:
	var p = PanelContainer.new(); var ps = UI.sbox(Color("#3a2a10") if tech else UI.PANEL2, 12, 2, UI.GOLD if tech else UI.LINE); p.add_theme_stylebox_override("panel", ps); parent.add_child(p)
	var r = UI.hbox(12); p.add_child(r)
	var v = UI.vbox(2); v.size_flags_horizontal = Control.SIZE_EXPAND_FILL; r.add_child(v)
	var t = UI.hbox(6); v.add_child(t); t.add_child(UI.label(name, 16, UI.GOLD if tech else UI.INK, Art.font_title if tech else Art.font_bold))
	if not tech: t.add_child(UI.label("MAX" if lv >= mx else "Lv %d/%d" % [lv, mx], 12, UI.MUTE, Art.font_bold))
	var dl = UI.label(cur + ("" if lv >= mx else "  →  " + nxt), 13, UI.MUTE); dl.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART; v.add_child(dl)
	if note != "": v.add_child(UI.label(note, 13, UI.RED, Art.font_bold))
	if lv >= mx and not tech:
		var mb = UI.button("Maxed", UI.PANEL2, UI.MUTE, 15); mb.disabled = true; r.add_child(mb); return
	var b = UI.button("  " + UI.fmt(cost), UI.GOLD, Color("#1a1000"), 16); b.icon = Art.tex("fx/coin.webp"); b.expand_icon = false; b.add_theme_constant_override("icon_max_width", 22)
	b.disabled = not enabled or Save.S["coins"] < cost; b.custom_minimum_size = Vector2(120, 44)
	b.pressed.connect(func():
		if Save.S["coins"] < cost: Sound.sfx("deny"); return
		Save.S["coins"] -= cost; on_buy.call(); Save.save(); Sound.sfx("tech" if tech else "buy"))
	r.add_child(b)

func open_char(cid: String) -> void:
	var C: Dictionary = Data.CHARS[cid]; var d: Dictionary = Save.S["chars"][cid]; var st = Save.char_stats(cid); var t: int = d["tier"]
	var nt: Texture2D = Art.char_frame_tex(cid, t + 1, 0, Rect2(150, 30, 175, 235)) if t < Data.MAX_TIER else null
	var sh = _modal_shell(C["name"], "%s · %s\n%s · Level %d%s" % [C["role"], C["blurb"], Data.TIER_NAMES[t], d["lvl"], (" · %d/%d XP" % [d["xp"], Data.xp_need(d["lvl"])]) if d["lvl"] < Data.MAX_LVL else " · MAX"],
		C["color"], Art.char_frame_tex(cid, t, 0, Rect2(150, 30, 175, 235)), nt, ("Next era\n%s\n%s" % [Data.TIER_NAMES[t + 1], C["weapons"][t + 1]["n"]]) if t < Data.MAX_TIER else "")
	var g: GridContainer = sh["stats"]
	for kv in [["Weapon", C["weapons"][t]["n"]],["Outfit", Data.OUTFITS[t]],["Health", UI.fmt(st["hp"])],["Damage / hit", UI.f1(st["dmg"]) + (" ×%d" % st["w"]["burst"] if st["w"].has("burst") else "")],
		["Attacks / sec", "%.2f" % (1.0 / st["cd"])],["DPS", UI.f1(st["dps"])],["Range", str(int(st["range"])) + (" · splash" if st["w"].has("aoe") else "") + (" · pierce" if st["w"].has("pierce") else "")],
		["Move speed", str(int(st["speed"]))],["Dodge", "%d%%" % int(st["dodge"] * 100)],["Damage reduction", "%d%%" % int(Data.def_red(st["armor"]) * 100)],["Crit chance", "%d%%" % int(st["crit"] * 100)],
		["Level bonus", "+%.1f%%" % ((d["lvl"] - 1) * Data.LVL_BONUS * 100)],["Deploy cost", "$%d" % st["cost"]],["Cooldown", "%.1fs" % st["cool"]]]: _stat(g, kv[0], kv[1])
	var ups: VBoxContainer = sh["ups"]
	if t < Data.MAX_TIER:
		var dd: Dictionary = d.duplicate(true); dd["tier"] += 1; var nx = Save.char_stats(cid, dd); var need: bool = Save.S["out"]["tier"] < t + 1
		_up_row(ups, "Advance to " + Data.TIER_NAMES[t + 1], 0, 1, "%s · %s" % [C["weapons"][t + 1]["n"], Data.OUTFITS[t + 1]], "%s HP, %s DPS, range %d" % [UI.fmt(nx["hp"]), UI.f1(nx["dps"]), nx["range"]], Data.tech_cost("char", t), not need,
			func(): d["tier"] += 1; open_char(cid), true, ("Requires Outpost: " + Data.OUTPOST_NAMES[t + 1]) if need else "")
	for u in Data.CHAR_UPS:
		var k: String = u["k"]; var lv: int = d["up"][k]; var dd: Dictionary = d.duplicate(true); dd["up"][k] += 1; var nx = Save.char_stats(cid, dd)
		var show = {"hp":[UI.fmt(st["hp"]) + " HP", UI.fmt(nx["hp"]) + " HP"],"dmg":[UI.f1(st["dps"]) + " DPS", UI.f1(nx["dps"]) + " DPS"],"wpn":[UI.f1(st["dps"]) + " DPS", UI.f1(nx["dps"]) + " DPS"],
			"spd":["%d speed" % st["speed"], "%d speed" % nx["speed"]],"dodge":["%d%% dodge" % int(st["dodge"] * 100), "%d%% dodge" % int(nx["dodge"] * 100)],"def":["%d%% reduction" % int(Data.def_red(st["armor"]) * 100), "%d%% reduction" % int(Data.def_red(nx["armor"]) * 100)]}[k]
		_up_row(ups, u["n"], lv, u["max"], show[0], show[1], Data.up_cost(u, lv), true, func(): d["up"][k] += 1; open_char(cid))
	main.open_modal(sh["root"], C["color"]); coins_lbl.text = UI.fmt(Save.S["coins"])

func open_outpost() -> void:
	var o: Dictionary = Save.S["out"]; var O = Save.out_stats(); var t: int = o["tier"]
	var sh = _modal_shell("Outpost", "%s · %s\nYour home base. Its age caps how far your squad and gun can advance." % [Data.OUTPOST_NAMES[t], Data.TIER_NAMES[t]], Color("#8a5a1a"),
		Art.tex("bases/outpost_%d.webp" % t), Art.tex("bases/outpost_%d.webp" % (t + 1)) if t < Data.MAX_TIER else null, ("Next\n" + Data.OUTPOST_NAMES[t + 1]) if t < Data.MAX_TIER else "")
	for kv in [["Health", UI.fmt(O["hp"])],["Income", "$%.1f/s" % O["inc"]],["Wallet cap", "$" + UI.fmt(O["cap"])],["Starting funds", "$%d" % O["start"]],["Era bonus", "+%d%% HP, +%d%% $" % [t * 40, t * 35]]]: _stat(sh["stats"], kv[0], kv[1])
	if t < Data.MAX_TIER:
		var oo: Dictionary = o.duplicate(); oo["tier"] += 1; var nx = Save.out_stats(oo)
		_up_row(sh["ups"], "Build " + Data.OUTPOST_NAMES[t + 1], 0, 1, "Unlocks the %s for troops and the mounted gun" % Data.TIER_NAMES[t + 1], "%s HP, $%.1f/s" % [UI.fmt(nx["hp"]), nx["inc"]], Data.tech_cost("outpost", t), true, func(): o["tier"] += 1; open_outpost(), true)
	for u in Data.OUT_UPS:
		var k: String = u["k"]; var lv: int = o[k]; var oo: Dictionary = o.duplicate(); oo[k] += 1; var nx = Save.out_stats(oo)
		var show = {"hp":[UI.fmt(O["hp"]) + " HP", UI.fmt(nx["hp"]) + " HP"],"inc":["$%.1f/s, cap $%s" % [O["inc"], UI.fmt(O["cap"])], "$%.1f/s, cap $%s" % [nx["inc"], UI.fmt(nx["cap"])]],"start":["$%d" % O["start"], "$%d" % nx["start"]]}[k]
		_up_row(sh["ups"], u["n"], lv, u["max"], show[0], show[1], Data.up_cost(u, lv), true, func(): o[k] += 1; open_outpost())
	main.open_modal(sh["root"], Color("#8a5a1a")); coins_lbl.text = UI.fmt(Save.S["coins"])

func open_gun() -> void:
	var g: Dictionary = Save.S["gun"]; var G = Save.gun_stats(); var t: int = g["tier"]
	var sh = _modal_shell("Mounted Gun", "%s · %s\nAim with the mouse; shots arc under gravity. Range is a flat shot; lobs reach up to 20%% farther." % [Data.GUNS[t]["n"], Data.TIER_NAMES[t]], Color("#7a4306"),
		Art.tex("guns/gun_%d_1.webp" % t), Art.tex("guns/gun_%d_1.webp" % (t + 1)) if t < Data.MAX_TIER else null, ("Next\n" + Data.GUNS[t + 1]["n"]) if t < Data.MAX_TIER else "")
	for kv in [["Damage", UI.f1(G["dmg"])],["Shots / sec", "%.2f" % (1.0 / G["cd"])],["DPS", UI.f1(G["dps"])],["Range", str(int(G["range"]))],["Special", "Splash" if G["G"].has("aoe") else ("Pierce" if G["G"].has("pierce") else "—")]]: _stat(sh["stats"], kv[0], kv[1])
	if t < Data.MAX_TIER:
		var gg: Dictionary = g.duplicate(); gg["tier"] += 1; var nx = Save.gun_stats(gg); var need: bool = Save.S["out"]["tier"] < t + 1; var N: Dictionary = Data.GUNS[t + 1]
		_up_row(sh["ups"], "Build " + N["n"], 0, 1, ("Splash damage · " if N.has("aoe") else "") + ("Pierces enemies · " if N.has("pierce") else "") + "%s DPS" % UI.f1(nx["dps"]), "range %d" % nx["range"], Data.tech_cost("gun", t), not need,
			func(): g["tier"] += 1; open_gun(), true, ("Requires Outpost: " + Data.OUTPOST_NAMES[t + 1]) if need else "")
	for u in Data.GUN_UPS:
		var k: String = u["k"]; var lv: int = g[k]; var gg: Dictionary = g.duplicate(); gg[k] += 1; var nx = Save.gun_stats(gg)
		var show = {"dmg":["%s dmg (%s DPS)" % [UI.f1(G["dmg"]), UI.f1(G["dps"])], "%s dmg (%s DPS)" % [UI.f1(nx["dmg"]), UI.f1(nx["dps"])]],"rate":["%.2f/s (%s DPS)" % [1.0 / G["cd"], UI.f1(G["dps"])], "%.2f/s (%s DPS)" % [1.0 / nx["cd"], UI.f1(nx["dps"])]],"range":["%d range" % G["range"], "%d range" % nx["range"]]}[k]
		_up_row(sh["ups"], u["n"], lv, u["max"], show[0], show[1], Data.up_cost(u, lv), true, func(): g[k] += 1; open_gun())
	main.open_modal(sh["root"], Color("#7a4306")); coins_lbl.text = UI.fmt(Save.S["coins"])

func _simple_box(title_text: String, col := UI.INK) -> VBoxContainer:
	var v = UI.vbox(12); var mc = MarginContainer.new(); for k in ["left","right","top","bottom"]: mc.add_theme_constant_override("margin_" + k, 26)
	mc.add_child(v); v.set_meta("outer", mc); v.add_child(UI.title(title_text, 36, col)); return v

func open_settings() -> void:
	var v = _simple_box("Sound")
	for spec in [["Music","music"],["Sound effects","sfx"]]:
		var r = UI.hbox(14); v.add_child(r); var l = UI.label(spec[0], 16, UI.INK, Art.font_bold); l.custom_minimum_size = Vector2(150, 0); r.add_child(l)
		var s = HSlider.new(); s.min_value = 0; s.max_value = 1; s.step = 0.05; s.value = Save.settings[spec[1]]; s.size_flags_horizontal = Control.SIZE_EXPAND_FILL; s.custom_minimum_size = Vector2(380, 30)
		var key: String = spec[1]
		s.value_changed.connect(func(val): Save.settings[key] = val; Save.save_settings(); Sound.apply_settings())
		if key == "sfx": s.drag_ended.connect(func(_c): Sound.sfx("coin"))
		r.add_child(s)
	v.add_child(UI.title("Save data", 28))
	v.add_child(UI.label("Progress saves automatically. Copy this code to move it to another device.", 14, UI.MUTE))
	var te = TextEdit.new(); te.text = Save.export_code(); te.custom_minimum_size = Vector2(620, 100); te.wrap_mode = TextEdit.LINE_WRAPPING_BOUNDARY; v.add_child(te)
	var msg = UI.label("", 14, UI.GOLD, Art.font_bold)
	var r2 = UI.hbox(10); v.add_child(r2)
	var cp = UI.button("Copy code"); cp.pressed.connect(func(): DisplayServer.clipboard_set(te.text); msg.text = "Copied."); r2.add_child(cp)
	var ld = UI.button("Load pasted code"); ld.pressed.connect(func(): msg.text = "Loaded." if Save.import_code(te.text) else "That code didn't work."; refresh()); r2.add_child(ld)
	var sp = Control.new(); sp.size_flags_horizontal = Control.SIZE_EXPAND_FILL; r2.add_child(sp)
	var rs = UI.button("Reset progress", UI.PANEL2, UI.RED); var armed = [false]
	rs.pressed.connect(func():
		if not armed[0]: armed[0] = true; rs.text = "Click again to wipe everything"; return
		Save.reset(); main.close_modal(); refresh())
	r2.add_child(rs); v.add_child(msg)
	var close = UI.button("Close"); close.pressed.connect(func(): main.close_modal(); refresh()); v.add_child(close)
	main.open_modal(v.get_meta("outer"))

func show_result(r: Dictionary) -> void:
	var win: bool = r["win"]; var m: int = r["m"]
	var v = _simple_box(("THE MACHINES FALL" if m == Data.NUM_MISSIONS else "VICTORY!") if win else "DEFEAT", UI.GOLD if win else UI.RED)
	v.alignment = BoxContainer.ALIGNMENT_CENTER
	v.add_child(UI.label(("First clear!" if r["first"] else "Replay clear") if win else "Factory damaged: %d%%" % int(r["prog"] * 100), 15, UI.MUTE))
	v.add_child(UI.label("%d robots scrapped · %ds" % [r["kills"], int(r["time"])], 15, UI.MUTE))
	var cr = UI.hbox(10); v.add_child(cr); cr.add_child(UI.coin_icon(40)); cr.add_child(UI.title("+" + UI.fmt(r["coins"]), 36, UI.GOLD))
	if r["lvl_ups"].size() > 0:
		var lu = UI.label(" · ".join(r["lvl_ups"].slice(-6)), 15, UI.GOLD, Art.font_bold); lu.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART; v.add_child(lu)
	for cid in Data.CHAR_ORDER:
		if r["xp"][cid] > 0:
			var row = UI.hbox(10); v.add_child(row); row.add_child(UI.label(Data.CHARS[cid]["name"], 15, Data.CHARS[cid]["color"], Art.font_bold))
			row.add_child(UI.label("+%d XP · Lv %d" % [r["xp"][cid], Save.S["chars"][cid]["lvl"]], 15, UI.INK))
	var br = UI.hbox(10); v.add_child(br)
	var hb = UI.button("Upgrades & missions"); hb.pressed.connect(func(): main.show_hub()); br.add_child(hb)
	var rb = UI.button("Replay" if win else "Retry"); rb.pressed.connect(func(): main.start_battle(m)); br.add_child(rb)
	if win and m < Data.NUM_MISSIONS:
		var nb = UI.button("Mission %d" % (m + 1), UI.RED, Color.WHITE, 20, Art.font_title); nb.pressed.connect(func(): main.start_battle(m + 1)); br.add_child(nb)
	main.open_modal(v.get_meta("outer"), UI.GOLD, false)

func confirm_retreat(on_yes: Callable, on_no: Callable) -> void:
	var v = _simple_box("Retreat?")
	v.add_child(UI.label("You keep any XP earned and a share of Estecoins for factory damage dealt.", 15, UI.MUTE))
	var r = UI.hbox(10); v.add_child(r)
	var no = UI.button("Keep fighting"); no.pressed.connect(on_no); r.add_child(no)
	var yes = UI.button("Retreat", UI.RED, Color.WHITE, 18, Art.font_title); yes.pressed.connect(on_yes); r.add_child(yes)
	main.open_modal(v.get_meta("outer"), UI.RED, false)

func _toggle_sound() -> void:
	Save.settings["on"] = not Save.settings["on"]; Save.save_settings(); Sound.apply_settings(); refresh()
