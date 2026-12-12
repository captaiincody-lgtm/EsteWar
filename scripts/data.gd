extends Node
## Static game data: troops, robots, missions, upgrade tables. Ported 1:1 from the balanced web build.

const W := 1280.0
const H := 600.0
const GROUND := 486.0
const WORLD_W := 2560.0
const BASE_SC := 2.0
const PBASE_X := 350.0
const EBASE_X := 2200.0
const CAM_MIN_Z := W / WORLD_W
const CAM_MAX_Z := 1.6
const US := 1.45            # world pixels per art unit for troops/robots
const GUN_SC := 3.2         # world pixels per art unit for the mounted gun
const MARCH := 1.35
const MAX_TIER := 7
const MAX_LVL := 50
const LVL_BONUS := 0.025
const NUM_MISSIONS := 24
const BOSS_MISSIONS := [6, 12, 18, 24]
const LOB_MAX := 1.2

const TIER_NAMES := ["Stone Age","Bronze Age","Iron Age","Steel Age","Modern","Military","Near-Future","Future"]
const TIER_COLORS := ["#a57a4a","#c98a3a","#8d939b","#c7d0da","#4fa3ff","#6f8f4a","#29d3c3","#c58bff"]
const OUTFITS := ["Animal Pelt","Linen Tunic & Bronze Bracers","Leather & Chainmail","Steel Plate","Street Jacket","Combat Fatigues","Exo-Rig","Power Armor"]
const OUTPOST_NAMES := ["Cave Camp","Mudbrick Hall","Timber Fort","Stone Keep","Concrete Bunker","Military Compound","Hex Fortress","Aegis Citadel"]
const T_HP := 1.62
const T_DMG := 1.68
const T_COST := 0.35

const CHAR_ORDER := ["cody","esteban","wes","zach"]
var CHARS = {
	"cody": {"name":"Cody","role":"Heavy","color":Color("#3d8bff"),"blurb":"The wall. Huge health, slow, hits hard. Later carries the big guns.",
		"base":{"hp":240.0,"dmg":15.0,"cd":1.05,"speed":34.0,"cost":90.0,"cool":4.5},
		"weapons":[
			{"n":"Bone Club","k":"club","kind":"melee","r":30},
			{"n":"Bronze Mace","k":"mace","kind":"melee","r":30,"dm":1.05},
			{"n":"Iron Warhammer","k":"hammer","kind":"melee","r":34,"aoe":34,"cdm":1.1},
			{"n":"Steel Greatsword","k":"greatsword","kind":"melee","r":38,"aoe":40,"dm":1.05,"cdm":1.05},
			{"n":"Riot Shield & Revolver","k":"revolver","kind":"ranged","proj":"bullet","r":95,"dm":0.9,"cdm":0.9},
			{"n":"M-249 Light MG","k":"lmg","kind":"ranged","proj":"bullet","r":150,"dm":0.34,"cdm":0.32},
			{"n":"Rotary Minigun","k":"minigun","kind":"ranged","proj":"bullet","r":160,"dm":0.2,"cdm":0.18},
			{"n":"Plasma Cannon","k":"plasmacannon","kind":"ranged","proj":"plasma","r":175,"dm":1.35,"cdm":1.15,"aoe":55}]},
	"esteban": {"name":"Esteban","role":"Spearman","color":Color("#ff4d4d"),"blurb":"Reach fighter. Pokes from behind the front line with his spear, then rifles.",
		"base":{"hp":140.0,"dmg":20.0,"cd":0.9,"speed":44.0,"cost":75.0,"cool":3.2},
		"weapons":[
			{"n":"Flint Spear","k":"spear","kind":"melee","r":54},
			{"n":"Bronze Spear","k":"spear","kind":"melee","r":56,"dm":1.05},
			{"n":"Iron Pike","k":"pike","kind":"melee","r":62,"dm":1.05},
			{"n":"Steel Halberd","k":"halberd","kind":"melee","r":62,"aoe":30,"dm":1.05},
			{"n":"9mm Handgun","k":"pistol","kind":"ranged","proj":"bullet","r":150,"dm":0.72,"cdm":0.7},
			{"n":"Assault Rifle","k":"rifle","kind":"ranged","proj":"bullet","r":185,"dm":0.38,"cdm":1.05,"burst":3},
			{"n":"Gauss Rifle","k":"gauss","kind":"ranged","proj":"rail","r":205,"dm":0.95,"cdm":0.9,"pierce":2},
			{"n":"Plasma Rifle","k":"plasmarifle","kind":"ranged","proj":"plasma","r":215,"dm":0.55,"cdm":0.48,"aoe":26}]},
	"wes": {"name":"Wes","role":"Brawler","color":Color("#38d16a"),"blurb":"Fast and cheap. Rushes in swinging. Shotguns tear through crowds later.",
		"base":{"hp":115.0,"dmg":12.0,"cd":0.55,"speed":62.0,"cost":60.0,"cool":2.4},
		"weapons":[
			{"n":"Stone Axe","k":"axe","kind":"melee","r":28},
			{"n":"Bronze Khopesh","k":"khopesh","kind":"melee","r":28,"dm":1.05},
			{"n":"Iron Twin Blades","k":"twin","kind":"melee","r":28,"dm":0.6,"cdm":0.55},
			{"n":"Steel Sabre","k":"sabre","kind":"melee","r":30,"dm":1.05,"cdm":0.95},
			{"n":"Pump Shotgun","k":"shotgun","kind":"ranged","proj":"pellet","r":85,"dm":1.8,"cdm":1.6,"aoe":48},
			{"n":"Auto Shotgun","k":"autoshotgun","kind":"ranged","proj":"pellet","r":95,"dm":0.95,"cdm":0.85,"aoe":50},
			{"n":"Arc Shotgun","k":"arcshotgun","kind":"ranged","proj":"pellet","r":105,"dm":1.0,"cdm":0.85,"aoe":62},
			{"n":"Ion Scattergun","k":"ion","kind":"ranged","proj":"plasma","r":115,"dm":1.0,"cdm":0.8,"aoe":72}]},
	"zach": {"name":"Zach","role":"Long-Range","color":Color("#ff9a2e"),"blurb":"Fragile, but outranges almost everything. Keep him behind the line.",
		"base":{"hp":85.0,"dmg":17.0,"cd":1.4,"speed":40.0,"cost":100.0,"cool":5.0},
		"weapons":[
			{"n":"Rock Sling","k":"sling","kind":"ranged","proj":"rock","r":175},
			{"n":"Bronze Bow","k":"bow","kind":"ranged","proj":"arrow","r":195},
			{"n":"Iron Crossbow","k":"crossbow","kind":"ranged","proj":"bolt","r":215,"dm":1.15,"cdm":1.1},
			{"n":"Steel Arbalest","k":"arbalest","kind":"ranged","proj":"bolt","r":235,"dm":1.1,"pierce":2},
			{"n":"Hunting Rifle","k":"huntrifle","kind":"ranged","proj":"bullet","r":265},
			{"n":"Sniper Rifle","k":"sniper","kind":"ranged","proj":"bullet","r":315,"dm":1.6,"cdm":1.5},
			{"n":"Railgun","k":"railgun","kind":"ranged","proj":"rail","r":335,"dm":1.4,"cdm":1.45,"pierce":99},
			{"n":"Laser Lance","k":"laserlance","kind":"ranged","proj":"laser","r":355,"dm":1.35,"cdm":1.25,"pierce":99}]},
}
# melee categories (for swing timing) and weapon muzzle lengths (art units)
const MELEE_THRUST := ["spear","pike","halberd"]
const WLEN := {"revolver":20,"pistol":17,"rifle":38,"lmg":46,"minigun":44,"shotgun":36,"autoshotgun":34,"arcshotgun":36,"ion":36,"huntrifle":44,"sniper":54,"railgun":56,"laserlance":58,"gauss":44,"plasmarifle":38,"plasmacannon":42,"sling":20,"bow":18,"crossbow":22,"arbalest":24}

var GUNS = [
	{"n":"Sling Post","proj":"rock","dm":1.0,"cd":1.0,"range":820.0,"spd":760.0},
	{"n":"Great Bow","proj":"arrow","dm":1.0,"cd":0.9,"range":850.0,"spd":900.0},
	{"n":"Iron Ballista","proj":"bolt","dm":1.35,"cd":1.2,"range":880.0,"spd":980.0,"pierce":3},
	{"n":"Steel Scorpion","proj":"bolt","dm":0.58,"cd":0.5,"range":910.0,"spd":1050.0},
	{"n":"Heavy Machine Gun","proj":"bullet","dm":0.14,"cd":0.12,"range":940.0,"spd":1700.0},
	{"n":"Rocket Pod","proj":"rocket","dm":1.6,"cd":1.3,"range":970.0,"spd":720.0,"aoe":75.0},
	{"n":"Railgun","proj":"rail","dm":2.0,"cd":1.6,"range":1000.0,"spd":0.0,"pierce":99},
	{"n":"Plasma Lance","proj":"plasma","dm":0.42,"cd":0.34,"range":1040.0,"spd":980.0,"aoe":48.0}]
const GUN_BASE_DMG := 16.0
const GUN_T_DMG := 1.75
const GUN_MUZ := [14,16,30,34,62,30,74,68]
const MOUNT := [[112,-136],[116,-132],[112,-160],[112,-212],[112,-124],[112,-140],[112,-176],[112,-196]]

var CHAR_UPS = [
	{"k":"hp","n":"Health","base":15.0,"g":1.20,"max":30},
	{"k":"dmg","n":"Damage","base":18.0,"g":1.20,"max":30},
	{"k":"wpn","n":"Weapon","base":25.0,"g":1.24,"max":20},
	{"k":"spd","n":"Speed","base":12.0,"g":1.30,"max":10},
	{"k":"dodge","n":"Dodge Chance","base":30.0,"g":1.32,"max":15},
	{"k":"def","n":"Defense","base":20.0,"g":1.22,"max":25}]
var OUT_UPS = [
	{"k":"hp","n":"Outpost Health","base":20.0,"g":1.20,"max":30},
	{"k":"inc","n":"Money Generation","base":25.0,"g":1.22,"max":25},
	{"k":"start","n":"Starting Funds","base":15.0,"g":1.25,"max":15}]
var GUN_UPS = [
	{"k":"dmg","n":"Damage","base":20.0,"g":1.22,"max":25},
	{"k":"rate","n":"Fire Rate","base":25.0,"g":1.24,"max":20},
	{"k":"range","n":"Range","base":22.0,"g":1.23,"max":15}]

func tech_cost(kind: String, t: int) -> int:
	var b = {"char":100.0,"outpost":250.0,"gun":150.0}[kind] as float
	return int(round(b * pow(1.95, t)))
func up_cost(u: Dictionary, l: int) -> int:
	return int(round(u["base"] * pow(u["g"], l)))
func def_red(a: float) -> float:
	return a / (a + 100.0)
func xp_need(l: int) -> int:
	return int(round(15.0 * pow(l, 1.55)))

# ---------------- robots ----------------
var ROBOTS = {
	"tincan":   {"n":"Tin Can","hp":40.0,"dmg":6.0,"cd":1.0,"r":24.0,"sp":32.0,"b":14.0,"xp":4.0,"s":0.9,"desc":"Rusty can on legs. Barely holds together."},
	"scuttler": {"n":"Scuttler","hp":24.0,"dmg":4.0,"cd":0.6,"r":20.0,"sp":58.0,"b":10.0,"xp":3.0,"s":0.75,"desc":"Tiny crab-bot. Fast, flimsy."},
	"zapper":   {"n":"Zapper","hp":34.0,"dmg":7.0,"cd":1.4,"r":140.0,"sp":30.0,"b":16.0,"xp":5.0,"s":0.9,"proj":"zap","desc":"Shoots weak sparks from range."},
	"brute":    {"n":"Brute","hp":170.0,"dmg":15.0,"cd":1.3,"r":28.0,"sp":24.0,"b":30.0,"xp":12.0,"s":1.2,"desc":"Heavy plated bruiser."},
	"drone":    {"n":"Buzz Drone","hp":45.0,"dmg":6.0,"cd":0.9,"r":110.0,"sp":52.0,"b":18.0,"xp":6.0,"s":0.85,"fly":true,"proj":"zap","desc":"Hovering gunner."},
	"boomer":   {"n":"Boomer","hp":60.0,"dmg":45.0,"cd":1.0,"r":22.0,"sp":46.0,"b":22.0,"xp":8.0,"s":0.95,"bomb":70.0,"desc":"Rolls in and explodes."},
	"goldguard":{"n":"Gold Guard","hp":130.0,"dmg":12.0,"cd":0.9,"r":30.0,"sp":36.0,"b":40.0,"xp":14.0,"s":1.1,"def":15.0,"desc":"Elite security of the Richest Man."},
	"bulwark":  {"n":"Bulwark","hp":130.0,"dmg":9.0,"cd":1.1,"r":26.0,"sp":26.0,"b":30.0,"xp":12.0,"s":1.1,"def":70.0,"desc":"Riot shield bot. Very armored."},
	"patchbot": {"n":"Patchbot","hp":70.0,"dmg":5.0,"cd":1.2,"r":100.0,"sp":30.0,"b":30.0,"xp":10.0,"s":0.95,"heal":0.05,"proj":"zap","desc":"Repairs nearby robots."},
	"longshot": {"n":"Longshot","hp":50.0,"dmg":24.0,"cd":2.6,"r":290.0,"sp":28.0,"b":30.0,"xp":11.0,"s":1.0,"proj":"laser","desc":"Sniper bot. Outranges early troops."},
	"nanoswarm":{"n":"Nanoswarm","hp":14.0,"dmg":3.0,"cd":0.5,"r":16.0,"sp":70.0,"b":4.0,"xp":2.0,"s":0.5,"swarm":6,"desc":"Comes in clouds of tiny bots."},
	"arachno":  {"n":"Arachnotank","hp":320.0,"dmg":20.0,"cd":1.8,"r":160.0,"sp":22.0,"b":55.0,"xp":20.0,"s":1.25,"proj":"shell","aoe":45.0,"desc":"Spider tank with splash cannon."},
	"blinker":  {"n":"Blinker","hp":80.0,"dmg":14.0,"cd":0.7,"r":24.0,"sp":34.0,"b":30.0,"xp":12.0,"s":0.95,"blink":true,"desc":"Teleports past your front line."},
	"titan":    {"n":"Titan Walker","hp":950.0,"dmg":42.0,"cd":2.0,"r":42.0,"sp":18.0,"b":90.0,"xp":40.0,"s":1.6,"aoe":40.0,"kb":40.0,"desc":"Huge stomping mech."},
	"prism":    {"n":"Prism Bot","hp":110.0,"dmg":16.0,"cd":2.0,"r":210.0,"sp":26.0,"b":40.0,"xp":16.0,"s":1.05,"proj":"beam","pierce":true,"desc":"Beam hits everything in a line."},
	"hive":     {"n":"Hive Carrier","hp":420.0,"dmg":8.0,"cd":1.2,"r":120.0,"sp":20.0,"b":70.0,"xp":28.0,"s":1.3,"fly":true,"proj":"zap","spawns":"drone","desc":"Flying carrier that launches drones."},
	"jugg":     {"n":"Juggernaut","hp":2400.0,"dmg":55.0,"cd":2.2,"r":36.0,"sp":14.0,"b":150.0,"xp":70.0,"s":1.75,"kb":55.0,"def":40.0,"desc":"Unstoppable armored wall."},
	"shredder": {"n":"Shredder","hp":120.0,"dmg":9.0,"cd":0.3,"r":26.0,"sp":80.0,"b":35.0,"xp":14.0,"s":1.0,"desc":"Buzzsaw assassin. Very fast."},
	"mortar":   {"n":"Mortar Bot","hp":160.0,"dmg":30.0,"cd":3.0,"r":380.0,"sp":20.0,"b":50.0,"xp":20.0,"s":1.1,"proj":"shell","aoe":60.0,"desc":"Lobs shells from way back."},
	"omega":    {"n":"Omega Sentinel","hp":3200.0,"dmg":40.0,"cd":1.0,"r":200.0,"sp":15.0,"b":220.0,"xp":110.0,"s":1.45,"proj":"beam","pierce":true,"def":30.0,"desc":"Apex war machine."},
	"boss":     {"n":"The Richest Man","hp":1700.0,"dmg":30.0,"cd":1.6,"r":170.0,"sp":13.0,"b":500.0,"xp":250.0,"s":1.35,"proj":"money","aoe":65.0,"kb":45.0,"def":20.0,"boss":true,"desc":"Owns the robots. Owns everything. Wants your outpost too."},
}
# hit boxes in art units: [center height, half width, half height]
const RBOX := {"tincan":[22,12,22],"scuttler":[10,14,10],"zapper":[22,11,22],"brute":[32,18,32],"drone":[10,16,10],"boomer":[13,13,13],"goldguard":[28,10,28],"bulwark":[28,13,28],"patchbot":[24,12,22],"longshot":[26,9,26],"nanoswarm":[8,7,8],"arachno":[22,22,16],"blinker":[24,9,24],"titan":[48,26,48],"prism":[30,10,30],"hive":[16,32,14],"jugg":[32,28,32],"shredder":[24,11,24],"mortar":[18,20,18],"omega":[66,30,32],"boss":[80,32,80]}
const WALK_RATE := {"tincan":8,"scuttler":16,"zapper":9,"brute":6.5,"drone":3,"boomer":7,"goldguard":8.5,"bulwark":6.8,"patchbot":3,"longshot":7,"nanoswarm":20,"arachno":8,"blinker":10,"titan":4.6,"prism":7.5,"hive":3,"jugg":6,"shredder":13,"mortar":6,"omega":2,"boss":4.2}
const ROBO_COL := {"tincan":"#a8784a","scuttler":"#a86a3a","zapper":"#8794a2","brute":"#5e6874","drone":"#6a7480","boomer":"#2a2a30","goldguard":"#d8a838","bulwark":"#55606c","patchbot":"#e6ebf0","longshot":"#4f5864","nanoswarm":"#7a8a62","arachno":"#5a604a","blinker":"#6a3fd1","titan":"#626c78","prism":"#4a5668","hive":"#5a5e3a","jugg":"#6b5a4a","shredder":"#8a2a2a","mortar":"#5a6a4a","omega":"#2e3442","boss":"#e8bc4a"}

const MISSION_NAMES := ["Tin Can Alley","Sparks Fly","Heavy Metal","Buzzkill","Kaboom Canyon","The Richest Man","Riot Gear","Patch Notes","Long Shot","Grey Goo","Eight Legs","Hostile Takeover","Now You See Me","Walking Fortress","Prismatic","Hive Mind","Juggernaut","Market Crash","Buzzsaw Boulevard","Incoming!","Omega Protocol","Scrap Metal Storm","The Machine Gauntlet","Trillionaire"]
const INTRO := {1:["tincan","scuttler"],2:["zapper"],3:["brute"],4:["drone"],5:["boomer"],6:["goldguard"],7:["bulwark"],8:["patchbot"],9:["longshot"],10:["nanoswarm"],11:["arachno"],13:["blinker"],14:["titan"],15:["prism"],16:["hive"],17:["jugg"],19:["shredder"],20:["mortar"],21:["omega"]}
const WEIGHTS := {"tincan":10.0,"scuttler":8.0,"zapper":7.0,"brute":4.0,"drone":5.0,"boomer":3.0,"goldguard":2.0,"bulwark":3.0,"patchbot":2.0,"longshot":2.0,"nanoswarm":2.0,"arachno":1.5,"blinker":3.0,"titan":0.8,"prism":1.5,"hive":0.8,"jugg":0.5,"shredder":3.0,"mortar":1.2,"omega":0.35}

func mission_scale(m: int) -> float:
	return pow(1.205, m - 1) * pow(1.035, max(0, m - 12))
func mission_reward(m: int) -> int:
	return int(round(80.0 * pow(1.25, m - 1)))
func build_mission(m: int) -> Dictionary:
	var pool = {}
	for i in range(1, m + 1):
		for t in INTRO.get(i, []):
			pool[t] = WEIGHTS[t]
	if m > 8:
		pool["tincan"] *= 0.6; pool["scuttler"] *= 0.6
	if m > 14:
		pool["tincan"] *= 0.5; pool["scuttler"] *= 0.5; pool["zapper"] *= 0.6
	for t in INTRO.get(m, []):
		pool[t] *= (1.0 if m == 1 else 2.2)
	var boss: bool = m in BOSS_MISSIONS
	if not boss and m < 12:
		pool.erase("goldguard")
	elif boss:
		pool["goldguard"] = 1.5 + 0.5 * BOSS_MISSIONS.find(m)
	var sc = mission_scale(m)
	return {"m":m,"name":MISSION_NAMES[m-1],"boss":boss,"pool":pool,"scale":sc,
		"factory_hp":round(1300.0*sc*(1.0+0.04*(m-1))*(1.3 if boss else 1.0)),
		"reward":mission_reward(m),"bg":mini(5,int((m-1)/4)),"new_types":INTRO.get(m,[]),"boss_level":BOSS_MISSIONS.find(m)+1}

func era_of(tier: int) -> int:
	return mini(3, tier / 2)
