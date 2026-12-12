class_name PainterCtl extends Control
## Control version of Painter, for screen-space HUD drawing.
var fn: Callable
func _draw() -> void:
	if fn.is_valid(): fn.call(self)
