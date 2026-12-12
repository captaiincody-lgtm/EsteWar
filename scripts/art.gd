extends Node
## Sprite atlas access. Sheets and metadata are produced by tools/artgen (see README).

const ROOT := "res://assets/sprites/"
var meta: Dictionary = {}
var _tex = {}
var font_title: Font
var font_body: Font
var font_bold: Font

func _ready() -> void:
	var f = FileAccess.open(ROOT + "sprites.json", FileAccess.READ)
	meta = JSON.parse_string(f.get_as_text())
	font_title = load("res://assets/fonts/Bungee-Regular.ttf")
	var base: Font = load("res://assets/fonts/Rubik[wght].ttf")
	var fv = FontVariation.new(); fv.base_font = base; fv.variation_opentype = {"wght": 500}
	font_body = fv
	var fb = FontVariation.new(); fb.base_font = base; fb.variation_opentype = {"wght": 800}
	font_bold = fb

func tex(path: String) -> Texture2D:
	if not _tex.has(path):
		_tex[path] = load(ROOT + path)
	return _tex[path]

# ---- characters ----
func char_sheet(cid: String, tier: int) -> Texture2D:
	return tex("chars/%s_%d.webp" % [cid, tier])
func char_cell() -> Vector2:
	var c: Array = meta["chars"]["cell"]; return Vector2(c[0], c[1])
func char_anchor() -> Vector2:
	var a: Array = meta["chars"]["anchor"]; return Vector2(a[0], a[1])
func char_anim(name: String) -> Array:
	return meta["chars"]["anims"][name]
func char_frame_tex(cid: String, tier: int, frame: int, crop := Rect2()) -> AtlasTexture:
	var at = AtlasTexture.new(); at.atlas = char_sheet(cid, tier)
	var cell = char_cell(); var cols: int = meta["chars"]["cols"]
	var r = Rect2(Vector2(frame % cols, frame / cols) * cell, cell)
	if crop.size != Vector2.ZERO: r = Rect2(r.position + crop.position, crop.size)
	at.region = r; return at

# ---- robots ----
func robot_sheet(t: String) -> Texture2D:
	return tex("robots/%s.webp" % t)
func robot_cell(t: String) -> Vector2:
	var c: Array = meta["robots"]["types"][t]["cell"]; return Vector2(c[0], c[1])
func robot_anchor(t: String) -> Vector2:
	var a: Array = meta["robots"]["types"][t]["anchor"]; return Vector2(a[0], a[1])
func robot_anim(name: String) -> Array:
	return meta["robots"]["anims"][name]
func robot_frame_tex(t: String, frame: int) -> AtlasTexture:
	var at = AtlasTexture.new(); at.atlas = robot_sheet(t)
	var cell = robot_cell(t); at.region = Rect2(Vector2(frame % 8, frame / 8) * cell, cell); return at

# ---- generic sprites with origin ----
func origin(group: String, key: String) -> Vector2:
	var o: Array = meta[group][key]["origin"]; return Vector2(o[0], o[1])
func scale_of(group: String, key: String) -> float:
	return float(meta[group][key]["scale"])

## Configure a Sprite2D so that the art origin sits at the node origin and 1 art unit == units_px world pixels.
func setup_sprite(sp: Sprite2D, group: String, key: String, units_px: float) -> void:
	sp.texture = tex("%s/%s.webp" % [group, key]) if group != "fx" or ResourceLoader.exists(ROOT + "fx/%s.webp" % key) else tex("fx/%s.png" % key)
	sp.centered = false
	sp.offset = -origin(group, key)
	var s = units_px / scale_of(group, key)
	sp.scale = Vector2(s, s)
