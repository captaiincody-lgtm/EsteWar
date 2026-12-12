extends Node
## Music (looping OGG with crossfades) and pooled sound effects with per-effect volume and rate limits.

const MUSIC_DIR := "res://assets/audio/music/"
const SFX_DIR := "res://assets/audio/sfx/"
const VOL := {"click":-12,"buy":-6,"tech":-4,"deny":-8,"start":-4,"deploy":-8,"swing":-9,"thud":-9,"clank":-10,"sling":-5,"bow":-5,"bolt":-7,"ballista":-4,
	"shotS":-9,"shotM":-10,"shotL":-6,"shotgun":-7,"plasma":-8,"plasmaBig":-5,"laser":-9,"rlaser":-10,"rail":-6,"zap":-14,"mortar":-8,"rocket":-6,"money":-6,
	"explode":-6,"explodeBig":-3,"ground":-12,"coin":-13,"lvl":-6,"rdie":-10,"cdie":-8,"basehit":-8,"blink":-10,"heal":-15,"alarm":-15,"overdrive":-15,"bossIn":-2,"bossDie":-2}
const GAP := {"coin":0.06,"thud":0.04,"clank":0.04,"shotM":0.05,"shotS":0.05,"swing":0.05,"basehit":0.18,"rdie":0.05,"explode":0.06,"zap":0.07,"laser":0.06,"heal":0.4,"ground":0.05,"bow":0.04,"sling":0.05,"cdie":0.08,"deploy":0.05}
const SHOT_SFX := {"rock":"sling","arrow":"bow","bolt":"bolt","pellet":"shotgun","plasma":"plasma","zap":"zap","shell":"mortar","money":"money","rocket":"rocket"}
const GUN_SFX := ["sling","bow","ballista","bolt","shotM","rocket","rail","plasmaBig"]

var _streams = {}
var _last = {}
var _pool2d: Array[AudioStreamPlayer2D] = []
var _pool: Array[AudioStreamPlayer] = []
var _music_a: AudioStreamPlayer
var _music_b: AudioStreamPlayer
var _jingle: AudioStreamPlayer
var current = ""
var world: Node2D = null   # set by battle so positional players live in the world
var _duck = 1.0

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	for b in ["Music","SFX"]:
		if AudioServer.get_bus_index(b) == -1:
			AudioServer.add_bus(); var i = AudioServer.bus_count - 1
			AudioServer.set_bus_name(i, b); AudioServer.set_bus_send(i, "Master")
	var lim = AudioEffectLimiter.new(); lim.ceiling_db = -0.8; lim.threshold_db = -4.0
	AudioServer.add_bus_effect(0, lim)
	_music_a = _mk_music(); _music_b = _mk_music(); _jingle = _mk_music()
	for i in 8:
		var p = AudioStreamPlayer.new(); p.bus = "SFX"; add_child(p); _pool.append(p)
	apply_settings()

func _mk_music() -> AudioStreamPlayer:
	var p = AudioStreamPlayer.new(); p.bus = "Music"; add_child(p); return p

func apply_settings() -> void:
	var st: Dictionary = Save.settings
	AudioServer.set_bus_mute(0, not st["on"])
	AudioServer.set_bus_volume_db(AudioServer.get_bus_index("Music"), linear_to_db(max(0.0001, st["music"] * 0.8 * _duck)))
	AudioServer.set_bus_volume_db(AudioServer.get_bus_index("SFX"), linear_to_db(max(0.0001, st["sfx"])))

func duck(d: float) -> void:
	_duck = d; apply_settings()

func _stream(path: String, loop: bool) -> AudioStream:
	if not _streams.has(path):
		var s = load(path)
		if s is AudioStreamOggVorbis: s.loop = loop
		_streams[path] = s
	return _streams[path]

# ---------------- music ----------------
func music(name: String) -> void:
	if name == current: return
	current = name
	_jingle.stop()
	var s = _stream(MUSIC_DIR + name + ".ogg", true)
	var old = _music_a if _music_a.playing else _music_b
	var nw = _music_b if old == _music_a else _music_a
	nw.stream = s; nw.volume_db = -40.0; nw.play()
	var tw = create_tween().set_parallel(true)
	tw.tween_property(nw, "volume_db", 0.0, 0.8)
	if old.playing:
		tw.tween_property(old, "volume_db", -40.0, 0.8)
		tw.chain().tween_callback(old.stop)

func battle_music(tier: int) -> void:
	music("music_battle%d" % Data.era_of(tier))

func jingle(kind: String) -> void:
	current = ""
	for p in [_music_a, _music_b]:
		var tw = create_tween(); tw.tween_property(p, "volume_db", -40.0, 0.4); tw.tween_callback(p.stop)
	_jingle.stream = _stream(MUSIC_DIR + "jingle_" + kind + ".ogg", false); _jingle.volume_db = 0.0; _jingle.play()

# ---------------- sfx ----------------
func sfx(name: String, pos = null, vol_db := 0.0) -> void:
	if not Save.settings["on"]: return
	var now = Time.get_ticks_msec() / 1000.0
	if now - _last.get(name, -9.0) < GAP.get(name, 0.03): return
	_last[name] = now
	var s = _stream(SFX_DIR + name + ".ogg", false)
	if s == null: return
	var v: float = VOL.get(name, -8) + vol_db
	if pos != null and world != null and is_instance_valid(world):
		var p = _get2d()
		p.stream = s; p.volume_db = v; p.global_position = pos; p.pitch_scale = randf_range(0.96, 1.04); p.play()
	else:
		var p = _get_ui()
		p.stream = s; p.volume_db = v; p.pitch_scale = 1.0; p.play()

func _get_ui() -> AudioStreamPlayer:
	for p in _pool:
		if not p.playing: return p
	return _pool[randi() % _pool.size()]

func _get2d() -> AudioStreamPlayer2D:
	for p in _pool2d:
		if is_instance_valid(p) and not p.playing: return p
	if _pool2d.size() < 28:
		var p = AudioStreamPlayer2D.new(); p.bus = "SFX"; p.max_distance = 2600.0; p.attenuation = 0.7; p.panning_strength = 0.8
		world.add_child(p); _pool2d.append(p); return p
	return _pool2d[randi() % _pool2d.size()]

func clear_world() -> void:
	for p in _pool2d:
		if is_instance_valid(p): p.queue_free()
	_pool2d.clear(); world = null

func bullet_sfx(k: String) -> String:
	if k in ["huntrifle","sniper"]: return "shotL"
	if k in ["pistol","revolver"]: return "shotS"
	return "shotM"
