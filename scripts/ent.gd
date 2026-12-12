class_name Ent extends Node2D
## A troop or robot on the battlefield. Logic lives in battle.gd; this holds state + the animated sprite.

var team = 0
var kind = "char"
var type = ""
var tier = 0
var cat = ""
var lane = 0.0
var hp = 1.0
var maxhp = 1.0
var dmg = 1.0
var cd = 1.0
var cdT = 0.0
var rng = 30.0
var speed = 30.0
var dodge = 0.0
var armor = 0.0
var crit = 0.0
var w: Dictionary = {}
var R: Dictionary = {}
var t = 0.0
var atk = 0.0
var atkDur = 0.4
var flash = 0.0
var hit = 0.0
var kbv = 0.0
var burst = 0
var burstT = 0.0
var spawn = 0.0
var step = 0.0
var pend = null
var special = 0.0
var summonT = 6.0
var blinkT = 4.0
var open = 0.0
var walking = false
var dead = false
var no_bounty = false
var sprite: Sprite2D
var _anims = {}
var _sheet_rows = 1

func setup_visual() -> void:
	sprite = Sprite2D.new(); sprite.centered = false; add_child(sprite)
	if kind == "char":
		sprite.texture = Art.char_sheet(type, tier); sprite.hframes = 8; sprite.vframes = 6
		sprite.offset = -Art.char_anchor()
		_anims = {"idle": _ia(Art.char_anim("idle")), "walk": _ia(Art.char_anim("walk")), "attack": _ia(Art.char_anim("attack"))}
	else:
		sprite.texture = Art.robot_sheet(type); sprite.hframes = 8; sprite.vframes = 4
		sprite.offset = -Art.robot_anchor(type)
		_anims = {"idle": _ia(Art.robot_anim("idle")), "walk": _ia(Art.robot_anim("walk")), "attack": _ia(Art.robot_anim("attack"))}
	var s = Data.US / 2.6
	sprite.scale = Vector2(s, s)

func _ia(a: Array) -> Array:
	return [int(a[0]), int(a[1])]

func base_y() -> float:
	return Data.GROUND - lane * 0.6

func update_visual() -> void:
	position.y = base_y()
	z_index = 100 - int(lane)
	var a: Array; var f = 0
	if atk > 0.0:
		a = _anims["attack"]; f = a[0] + mini(a[1] - 1, int(atk * a[1]))
	elif walking:
		a = _anims["walk"]
		var rate: float = 9.5 if kind == "char" else float(Data.WALK_RATE[type])
		f = a[0] + int(fposmod(t * rate / TAU, 1.0) * a[1]) % a[1]
	else:
		a = _anims["idle"]
		var per = TAU / 2.4 if kind == "char" else 1.2
		f = a[0] + int(fposmod(t / per, 1.0) * a[1]) % a[1]
	sprite.frame = f
	var al = 1.0 if spawn >= 1.0 else ease(spawn, 0.4)
	sprite.self_modulate = Color(1 + flash * 1.4, 1 + flash * 1.4, 1 + flash * 1.4, al)
	sprite.rotation = (-hit * 0.14) if kind == "char" else (hit * 0.08)
	var sc = Data.US / 2.6 * (0.85 + 0.15 * al)
	sprite.scale = Vector2(sc, sc)
