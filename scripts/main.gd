extends Node
## Root: switches between the hub and a battle, owns the modal layer.

const BattleScript := preload("res://scripts/battle.gd")
const HubScript := preload("res://scripts/hub.gd")
var hub: Control
var battle: Node2D
var modal_layer: CanvasLayer
var modal_root: Control
var hub_layer: CanvasLayer

func _ready() -> void:
	get_window().title = "EsteWar"
	hub_layer = CanvasLayer.new(); hub_layer.layer = 1; add_child(hub_layer)
	modal_layer = CanvasLayer.new(); modal_layer.layer = 50; add_child(modal_layer)
	show_hub()

func show_hub() -> void:
	if battle:
		battle.cleanup(); battle.queue_free(); battle = null
	close_modal()
	if hub == null:
		hub = HubScript.new(); hub.main = self; hub_layer.add_child(hub)
	hub.visible = true; hub.refresh()
	Sound.duck(1.0); Sound.music("music_hub")

func start_battle(m: int) -> void:
	close_modal()
	if battle:
		battle.cleanup(); battle.queue_free()
	hub.visible = false
	battle = BattleScript.new(); add_child(battle); battle.setup(m)
	battle.finished.connect(_on_finished)

func _on_finished(res: Dictionary) -> void:
	hub.show_result(res)

func confirm_retreat(b) -> void:
	var prev: float = b.speed; b.set_speed(0)
	hub.confirm_retreat(func(): close_modal(); b.end_battle(false), func(): close_modal(); b.set_speed(prev if prev > 0 else 1.0))

# ---------------- modal helpers ----------------
func open_modal(content: Control, accent := Color("#444"), dismissable := true) -> void:
	close_modal()
	modal_root = Control.new(); modal_root.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT); modal_layer.add_child(modal_root)
	var dim = ColorRect.new(); dim.color = Color(0.02, 0.01, 0.03, 0.78); dim.set_anchors_preset(Control.PRESET_FULL_RECT); modal_root.add_child(dim)
	if dismissable: dim.gui_input.connect(func(ev): if ev is InputEventMouseButton and ev.pressed: close_modal())
	var center = CenterContainer.new(); center.set_anchors_preset(Control.PRESET_FULL_RECT); center.mouse_filter = Control.MOUSE_FILTER_IGNORE; modal_root.add_child(center)
	var box = PanelContainer.new()
	var sb = UI.sbox(UI.PANEL, 18, 3, Color.BLACK, 8); sb.content_margin_left = 0; sb.content_margin_right = 0; sb.content_margin_top = 0; sb.content_margin_bottom = 0
	box.add_theme_stylebox_override("panel", sb); center.add_child(box)
	var scroll = ScrollContainer.new(); scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	var vs = get_viewport().get_visible_rect().size
	scroll.custom_minimum_size = Vector2(min(960.0, vs.x - 40), 0); box.add_child(scroll)
	content.size_flags_horizontal = Control.SIZE_EXPAND_FILL; scroll.add_child(content)
	content.set_meta("accent", accent)
	await get_tree().process_frame
	if is_instance_valid(scroll) and is_instance_valid(content):
		scroll.custom_minimum_size.y = min(content.get_combined_minimum_size().y, vs.y - 40)

func close_modal() -> void:
	if modal_root and is_instance_valid(modal_root): modal_root.queue_free()
	modal_root = null
