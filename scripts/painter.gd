class_name Painter extends Node2D
## Calls an external draw function every frame (used for FX, glows, overlays).
var fn: Callable
func _draw() -> void:
	if fn.is_valid(): fn.call(self)
