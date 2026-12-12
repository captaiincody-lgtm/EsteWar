class_name UI
## Shared UI helpers: one visual language for every screen.

const BG := Color("#16121c")
const PANEL := Color("#231c2b")
const PANEL2 := Color("#2e2538")
const LINE := Color("#3d3249")
const INK := Color("#f6f0ff")
const MUTE := Color("#b3a6c4")
const GOLD := Color("#ffc93a")
const RED := Color("#ff4a4a")
const GREEN := Color("#4be08a")

static func sbox(bg: Color, radius := 14, border := 0, bcol := Color.BLACK, shadow := 0) -> StyleBoxFlat:
	var s = StyleBoxFlat.new()
	s.bg_color = bg; s.set_corner_radius_all(radius)
	if border > 0: s.set_border_width_all(border); s.border_color = bcol
	if shadow > 0: s.shadow_color = Color(0,0,0,0.55); s.shadow_size = 0; s.shadow_offset = Vector2(0, shadow); s.expand_margin_bottom = 0
	s.content_margin_left = 12; s.content_margin_right = 12; s.content_margin_top = 8; s.content_margin_bottom = 8
	return s

static func panel(bg := PANEL, radius := 16) -> PanelContainer:
	var p = PanelContainer.new()
	var s = sbox(bg, radius, 2, Color.BLACK, 5); s.content_margin_left = 16; s.content_margin_right = 16; s.content_margin_top = 14; s.content_margin_bottom = 14
	p.add_theme_stylebox_override("panel", s); return p

static func label(text: String, size := 16, col := INK, font: Font = null) -> Label:
	var l = Label.new(); l.text = text
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", col)
	l.add_theme_font_override("font", font if font else Art.font_body)
	return l

static func title(text: String, size := 24, col := INK) -> Label:
	var l = label(text, size, col, Art.font_title)
	l.add_theme_color_override("font_shadow_color", Color(0,0,0,0.6)); l.add_theme_constant_override("shadow_offset_y", 3); l.add_theme_constant_override("shadow_offset_x", 0)
	return l

static func button(text: String, bg := PANEL2, fg := INK, size := 16, font: Font = null, radius := 12) -> Button:
	var b = Button.new(); b.text = text; b.focus_mode = Control.FOCUS_ALL
	b.add_theme_font_override("font", font if font else Art.font_bold); b.add_theme_font_size_override("font_size", size)
	for st in ["font_color","font_hover_color","font_pressed_color","font_focus_color"]: b.add_theme_color_override(st, fg)
	b.add_theme_color_override("font_disabled_color", Color(fg, 0.45))
	var n = sbox(bg, radius, 2, Color.BLACK, 4); var h = sbox(bg.lightened(0.12), radius, 2, Color.BLACK, 4); var p = sbox(bg.darkened(0.15), radius, 2, Color.BLACK, 1)
	var d = sbox(Color("#3a3246"), radius, 2, Color.BLACK, 0); var f = sbox(bg.lightened(0.12), radius, 3, GOLD, 4)
	b.add_theme_stylebox_override("normal", n); b.add_theme_stylebox_override("hover", h); b.add_theme_stylebox_override("pressed", p)
	b.add_theme_stylebox_override("disabled", d); b.add_theme_stylebox_override("focus", f)
	b.custom_minimum_size = Vector2(0, 44)
	b.mouse_default_cursor_shape = Control.CURSOR_POINTING_HAND
	b.pressed.connect(func(): Sound.sfx("click"))
	return b

static func coin_icon(px := 26) -> TextureRect:
	var t = TextureRect.new(); t.texture = Art.tex("fx/coin.webp"); t.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	t.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED; t.custom_minimum_size = Vector2(px, px); return t

static func fmt(n: float) -> String:
	if n >= 1e6: return "%.2fM" % (n / 1e6)
	if n >= 1e4: return "%.1fk" % (n / 1e3)
	var s = str(int(round(n))); var out = ""; var c = 0
	for i in range(s.length() - 1, -1, -1):
		out = s[i] + out; c += 1
		if c % 3 == 0 and i > 0: out = "," + out
	return out

static func f1(n: float) -> String:
	if n >= 1000: return fmt(n)
	if n >= 100: return str(int(round(n)))
	if n >= 10: return "%.1f" % n
	return "%.2f" % n

static func hbox(sep := 10) -> HBoxContainer:
	var b = HBoxContainer.new(); b.add_theme_constant_override("separation", sep); return b
static func vbox(sep := 8) -> VBoxContainer:
	var b = VBoxContainer.new(); b.add_theme_constant_override("separation", sep); return b
