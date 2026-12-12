extends Node
## Captures screenshots of the hub, an upgrade panel and battles (needs a display / xvfb).
## godot --path . res://tests/shots.tscn -- <outdir>
var main
func _ready() -> void:
	var out := "user://shots"
	var a := OS.get_cmdline_user_args()
	if a.size() > 0: out = a[0]
	DirAccess.make_dir_recursive_absolute(out)
	Save.reset()
	Save.S["coins"] = 5000; Save.S["cleared"] = 11
	for c in Data.CHAR_ORDER: Save.S["chars"][c]["lvl"] = 12
	main = load("res://scripts/main.gd").new(); add_child(main)
	await _wait(0.6); await _snap(out + "/01_hub.png")
	main.hub.open_char("cody"); await _wait(0.4); await _snap(out + "/02_cody.png")
	main.close_modal()
	for spec in [[0, 0, 0, 3, "03_stone"], [3, 3, 3, 9, "04_steel"], [5, 5, 5, 17, "05_military"], [7, 7, 7, 24, "06_future_boss"]]:
		Save.S["out"]["tier"] = spec[0]; Save.S["gun"]["tier"] = spec[1]
		for c in Data.CHAR_ORDER: Save.S["chars"][c]["tier"] = spec[2]
		main.start_battle(spec[3]); var b = main.battle
		b.money = 5000; b.cam_z = 1.0; b.cam_x = 120
		var t := 0.0
		while t < 22.0:
			for c in Data.CHAR_ORDER: b.spawn_char(c)
			if int(t * 10) % 7 == 0: b.fire_gun()
			if spec[3] == 24 and t > 8 and not b.boss_spawned: b.time = 60
			for i in 6: b.tick(1.0 / 60.0)
			t += 0.1
		b.cam_x = 380; b.aim["manual"] = true; b.aim["x"] = 900; b.aim["y"] = 250
		await _wait(0.3); await _snap(out + "/%s.png" % spec[4])
		b.cam_z = 0.5; b.cam_x = 0; await _wait(0.2); await _snap(out + "/%s_wide.png" % spec[4])
	get_tree().quit()

func _wait(s: float) -> void:
	await get_tree().create_timer(s).timeout
func _snap(p: String) -> void:
	await RenderingServer.frame_post_draw
	get_viewport().get_texture().get_image().save_png(p); print("saved ", p)
