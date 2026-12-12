// ================= CONSTANTS & DATA =================
const W = 1280, H = 600, GROUND = 486, WORLD_W = 2560, BASE_SC = 2, PBASE_X = 350, EBASE_X = 2200;
const CAM_MIN_Z = W/WORLD_W, CAM_MAX_Z = 1.6;
const TIER_NAMES = ['Stone Age','Bronze Age','Iron Age','Steel Age','Modern','Military','Near-Future','Future'];
const TIER_COLORS = ['#a57a4a','#c98a3a','#8d939b','#c7d0da','#4fa3ff','#6f8f4a','#29d3c3','#c58bff'];
const MAX_TIER = 7;

// Outfit names per tier (shared look, character accents vary)
const OUTFITS = ['Animal Pelt','Linen Tunic & Bronze Bracers','Leather & Chainmail','Steel Plate','Street Jacket','Combat Fatigues','Exo-Rig','Power Armor'];

// Weapon kinds: melee | ranged. proj: rock, arrow, bolt, bullet, pellet, rail, plasma, laser
const CHARS = [
  { id:'cody', name:'Cody', role:'Heavy', color:'#3d8bff',
    blurb:'The wall. Huge health, slow, hits hard. Later carries the big guns.',
    base:{hp:240, dmg:15, cd:1.05, speed:34, cost:90, cool:4.5},
    weapons:[
      {n:'Bone Club',   k:'club',   kind:'melee', r:30},
      {n:'Bronze Mace', k:'mace',   kind:'melee', r:30, dm:1.05},
      {n:'Iron Warhammer', k:'hammer', kind:'melee', r:34, aoe:34, dm:1.0, cdm:1.1},
      {n:'Steel Greatsword', k:'greatsword', kind:'melee', r:38, aoe:40, dm:1.05, cdm:1.05},
      {n:'Riot Shield & Revolver', k:'revolver', kind:'ranged', proj:'bullet', r:95, dm:0.9, cdm:0.9, shield:true},
      {n:'M-249 Light MG', k:'lmg', kind:'ranged', proj:'bullet', r:150, dm:0.34, cdm:0.32},
      {n:'Rotary Minigun', k:'minigun', kind:'ranged', proj:'bullet', r:160, dm:0.2, cdm:0.18},
      {n:'Plasma Cannon', k:'plasmacannon', kind:'ranged', proj:'plasma', r:175, dm:1.35, cdm:1.15, aoe:55},
    ]},
  { id:'esteban', name:'Esteban', role:'Spearman', color:'#ff4d4d',
    blurb:'Reach fighter. Pokes from behind the front line with his spear, then rifles.',
    base:{hp:140, dmg:20, cd:0.9, speed:44, cost:75, cool:3.2},
    weapons:[
      {n:'Flint Spear', k:'spear', kind:'melee', r:54},
      {n:'Bronze Spear', k:'spear', kind:'melee', r:56, dm:1.05},
      {n:'Iron Pike', k:'pike', kind:'melee', r:62, dm:1.05},
      {n:'Steel Halberd', k:'halberd', kind:'melee', r:62, aoe:30, dm:1.05},
      {n:'9mm Handgun', k:'pistol', kind:'ranged', proj:'bullet', r:150, dm:0.72, cdm:0.7},
      {n:'Assault Rifle', k:'rifle', kind:'ranged', proj:'bullet', r:185, dm:0.38, cdm:1.05, burst:3},
      {n:'Gauss Rifle', k:'gauss', kind:'ranged', proj:'rail', r:205, dm:0.95, cdm:0.9, pierce:2},
      {n:'Plasma Rifle', k:'plasmarifle', kind:'ranged', proj:'plasma', r:215, dm:0.55, cdm:0.48, aoe:26},
    ]},
  { id:'wes', name:'Wes', role:'Brawler', color:'#38d16a',
    blurb:'Fast and cheap. Rushes in swinging. Shotguns tear through crowds later.',
    base:{hp:115, dmg:12, cd:0.55, speed:62, cost:60, cool:2.4},
    weapons:[
      {n:'Stone Axe', k:'axe', kind:'melee', r:28},
      {n:'Bronze Khopesh', k:'khopesh', kind:'melee', r:28, dm:1.05},
      {n:'Iron Twin Blades', k:'twin', kind:'melee', r:28, dm:0.6, cdm:0.55},
      {n:'Steel Sabre', k:'sabre', kind:'melee', r:30, dm:1.05, cdm:0.95},
      {n:'Pump Shotgun', k:'shotgun', kind:'ranged', proj:'pellet', r:85, dm:1.8, cdm:1.6, aoe:48},
      {n:'Auto Shotgun', k:'autoshotgun', kind:'ranged', proj:'pellet', r:95, dm:0.95, cdm:0.85, aoe:50},
      {n:'Arc Shotgun', k:'arcshotgun', kind:'ranged', proj:'pellet', r:105, dm:1.0, cdm:0.85, aoe:62},
      {n:'Ion Scattergun', k:'ion', kind:'ranged', proj:'plasma', r:115, dm:1.0, cdm:0.8, aoe:72},
    ]},
  { id:'zach', name:'Zach', role:'Long-Range', color:'#ff9a2e',
    blurb:'Fragile, but outranges almost everything. Keep him behind the line.',
    base:{hp:85, dmg:17, cd:1.4, speed:40, cost:100, cool:5},
    weapons:[
      {n:'Rock Sling', k:'sling', kind:'ranged', proj:'rock', r:175},
      {n:'Bronze Bow', k:'bow', kind:'ranged', proj:'arrow', r:195},
      {n:'Iron Crossbow', k:'crossbow', kind:'ranged', proj:'bolt', r:215, dm:1.15, cdm:1.1},
      {n:'Steel Arbalest', k:'arbalest', kind:'ranged', proj:'bolt', r:235, dm:1.1, pierce:2},
      {n:'Hunting Rifle', k:'huntrifle', kind:'ranged', proj:'bullet', r:265},
      {n:'Sniper Rifle', k:'sniper', kind:'ranged', proj:'bullet', r:315, dm:1.6, cdm:1.5},
      {n:'Railgun', k:'railgun', kind:'ranged', proj:'rail', r:335, dm:1.4, cdm:1.45, pierce:99},
      {n:'Laser Lance', k:'laserlance', kind:'ranged', proj:'laser', r:355, dm:1.35, cdm:1.25, pierce:99},
    ]},
];
const CHAR_BY_ID = Object.fromEntries(CHARS.map(c=>[c.id,c]));

// Tier multipliers for troops
const T_HP = 1.62, T_DMG = 1.68, T_COST = 0.35;

// Mounted base weapon tiers
const GUNS = [
  {n:'Sling Post',        proj:'rock',   dm:1.0,  cd:1.0,  range:820, spd:760},
  {n:'Great Bow',         proj:'arrow',  dm:1.0,  cd:0.9,  range:850, spd:900},
  {n:'Iron Ballista',     proj:'bolt',   dm:1.35, cd:1.2,  range:880, spd:980, pierce:3},
  {n:'Steel Scorpion',    proj:'bolt',   dm:0.58, cd:0.5,  range:910, spd:1050},
  {n:'Heavy Machine Gun', proj:'bullet', dm:0.14, cd:0.12, range:940, spd:1700},
  {n:'Rocket Pod',        proj:'rocket', dm:1.6,  cd:1.3,  range:970, spd:720, aoe:75},
  {n:'Railgun',           proj:'rail',   dm:2.0,  cd:1.6,  range:1000, spd:0, pierce:99},
  {n:'Plasma Lance',      proj:'plasma', dm:0.42, cd:0.34, range:1040, spd:980, aoe:48},
];
const GUN_BASE_DMG = 16, GUN_T_DMG = 1.75;

const OUTPOST_NAMES = ['Cave Camp','Mudbrick Hall','Timber Fort','Stone Keep','Concrete Bunker','Military Compound','Hex Fortress','Aegis Citadel'];

// ================= UPGRADE TABLES =================
// cost(level) = base * growth^level  (level = current level)
const CHAR_UPS = [
  {k:'hp',    n:'Health',       base:15, g:1.20, max:30, fmt:l=>`+${l*8}% HP`},
  {k:'dmg',   n:'Damage',       base:18, g:1.20, max:30, fmt:l=>`+${l*8}% damage`},
  {k:'wpn',   n:'Weapon',       base:25, g:1.24, max:20, fmt:l=>`+${l*4}% attack speed, ${l}% crit`},
  {k:'spd',   n:'Speed',        base:12, g:1.30, max:10, fmt:l=>`+${l*5}% move speed`},
  {k:'dodge', n:'Dodge Chance', base:30, g:1.32, max:15, fmt:l=>`${l*2}% dodge`},
  {k:'def',   n:'Defense',      base:20, g:1.22, max:25, fmt:l=>`${Math.round(defRed(l*6)*100)}% damage reduction`},
];
function defRed(a){ return a/(a+100); }
const OUT_UPS = [
  {k:'hp',    n:'Outpost Health', base:20, g:1.20, max:30, fmt:l=>`+${l*12}% base HP`},
  {k:'inc',   n:'Money Generation', base:25, g:1.22, max:25, fmt:l=>`+$${(l*1.25).toFixed(2).replace(/\.?0+$/,'')}/s base income`},
  {k:'start', n:'Starting Funds', base:15, g:1.25, max:15, fmt:l=>`+$${l*40} at mission start`},
];
const GUN_UPS = [
  {k:'dmg',  n:'Damage',    base:20, g:1.22, max:25, fmt:l=>`+${l*12}% damage`},
  {k:'rate', n:'Fire Rate', base:25, g:1.24, max:20, fmt:l=>`+${Math.round((1/Math.pow(0.955,l)-1)*100)}% shots/sec`},
  {k:'range',n:'Range',     base:22, g:1.23, max:15, fmt:l=>`+${l*8}% range`},
];
const TECH_COST = {
  char:    t=>Math.round(100*Math.pow(1.95,t)),   // t = current tier
  outpost: t=>Math.round(250*Math.pow(1.95,t)),
  gun:     t=>Math.round(150*Math.pow(1.95,t)),
};
function upCost(u,l){ return Math.round(u.base*Math.pow(u.g,l)); }

// Level
const MAX_LVL = 50;
function xpNeed(l){ return Math.round(15*Math.pow(l,1.55)); }
const LVL_BONUS = 0.025;

// ================= ROBOTS =================
// stats at mission-1 scale. s = draw scale. bounty = $ reward
const ROBOTS = {
  tincan:   {n:'Tin Can',     hp:40,  dmg:6,  cd:1.0, r:24, sp:32, b:14, xp:4,  s:0.9, desc:'Rusty can on legs. Barely holds together.'},
  scuttler: {n:'Scuttler',    hp:24,  dmg:4,  cd:0.6, r:20, sp:58, b:10, xp:3,  s:0.75,desc:'Tiny crab-bot. Fast, flimsy.'},
  zapper:   {n:'Zapper',      hp:34,  dmg:7,  cd:1.4, r:140,sp:30, b:16, xp:5,  s:0.9, proj:'zap', desc:'Shoots weak sparks from range.'},
  brute:    {n:'Brute',       hp:170, dmg:15, cd:1.3, r:28, sp:24, b:30, xp:12, s:1.2, desc:'Heavy plated bruiser.'},
  drone:    {n:'Buzz Drone',  hp:45,  dmg:6,  cd:0.9, r:110,sp:52, b:18, xp:6,  s:0.85,fly:true, proj:'zap', desc:'Hovering gunner.'},
  boomer:   {n:'Boomer',      hp:60,  dmg:45, cd:1,   r:22, sp:46, b:22, xp:8,  s:0.95,bomb:70, desc:'Rolls in and explodes.'},
  goldguard:{n:'Gold Guard',  hp:130, dmg:12, cd:0.9, r:30, sp:36, b:40, xp:14, s:1.1, def:15, desc:'Elite security of the Richest Man.'},
  bulwark:  {n:'Bulwark',     hp:130, dmg:9,  cd:1.1, r:26, sp:26, b:30, xp:12, s:1.1, def:70, desc:'Riot shield bot. Very armored.'},
  patchbot: {n:'Patchbot',    hp:70,  dmg:5,  cd:1.2, r:100,sp:30, b:30, xp:10, s:0.95,heal:0.05, proj:'zap', desc:'Repairs nearby robots.'},
  longshot: {n:'Longshot',    hp:50,  dmg:24, cd:2.6, r:290,sp:28, b:30, xp:11, s:1.0, proj:'laser', desc:'Sniper bot. Outranges early troops.'},
  nanoswarm:{n:'Nanoswarm',   hp:14,  dmg:3,  cd:0.5, r:16, sp:70, b:4,  xp:2,  s:0.5, swarm:6, desc:'Comes in clouds of tiny bots.'},
  arachno:  {n:'Arachnotank', hp:320, dmg:20, cd:1.8, r:160,sp:22, b:55, xp:20, s:1.25,proj:'shell', aoe:45, desc:'Spider tank with splash cannon.'},
  blinker:  {n:'Blinker',     hp:80,  dmg:14, cd:0.7, r:24, sp:34, b:30, xp:12, s:0.95,blink:true, desc:'Teleports past your front line.'},
  titan:    {n:'Titan Walker',hp:950, dmg:42, cd:2.0, r:42, sp:18, b:90, xp:40, s:1.6, aoe:40, kb:40, desc:'Huge stomping mech.'},
  prism:    {n:'Prism Bot',   hp:110, dmg:16, cd:2.0, r:210,sp:26, b:40, xp:16, s:1.05,proj:'beam', pierce:true, desc:'Beam hits everything in a line.'},
  hive:     {n:'Hive Carrier',hp:420, dmg:8,  cd:1.2, r:120,sp:20, b:70, xp:28, s:1.3, fly:true, proj:'zap', spawns:'drone', desc:'Flying carrier that launches drones.'},
  jugg:     {n:'Juggernaut',  hp:2400,dmg:55, cd:2.2, r:36, sp:14, b:150,xp:70, s:1.75,kb:55, def:40, desc:'Unstoppable armored wall.'},
  shredder: {n:'Shredder',    hp:120, dmg:9,  cd:0.3, r:26, sp:80, b:35, xp:14, s:1.0, desc:'Buzzsaw assassin. Very fast.'},
  mortar:   {n:'Mortar Bot',  hp:160, dmg:30, cd:3.0, r:380,sp:20, b:50, xp:20, s:1.1, proj:'shell', aoe:60, desc:'Lobs shells from way back.'},
  omega:    {n:'Omega Sentinel',hp:3200,dmg:40,cd:1.0,r:200,sp:15, b:220,xp:110,s:1.45, proj:'beam', pierce:true, def:30, desc:'Apex war machine.'},
  boss:     {n:'The Richest Man',hp:1700,dmg:30,cd:1.6,r:170,sp:13,b:500,xp:250,s:1.35,proj:'money', aoe:65, kb:45, def:20, boss:true, desc:'Owns the robots. Owns everything. Wants your outpost too.'},
};

const MISSION_NAMES = [
  'Tin Can Alley','Sparks Fly','Heavy Metal','Buzzkill','Kaboom Canyon','The Richest Man',
  'Riot Gear','Patch Notes','Long Shot','Grey Goo','Eight Legs','Hostile Takeover',
  'Now You See Me','Walking Fortress','Prismatic','Hive Mind','Juggernaut','Market Crash',
  'Buzzsaw Boulevard','Incoming!','Omega Protocol','Scrap Metal Storm','The Machine Gauntlet','Trillionaire'
];
// type intro per mission (1-indexed)
const INTRO = {1:['tincan','scuttler'],2:['zapper'],3:['brute'],4:['drone'],5:['boomer'],6:['goldguard'],7:['bulwark'],8:['patchbot'],9:['longshot'],10:['nanoswarm'],11:['arachno'],13:['blinker'],14:['titan'],15:['prism'],16:['hive'],17:['jugg'],19:['shredder'],20:['mortar'],21:['omega']};
const WEIGHTS = {tincan:10,scuttler:8,zapper:7,brute:4,drone:5,boomer:3,goldguard:2,bulwark:3,patchbot:2,longshot:2,nanoswarm:2,arachno:1.5,blinker:3,titan:0.8,prism:1.5,hive:0.8,jugg:0.5,shredder:3,mortar:1.2,omega:0.35};
const BOSS_MISSIONS = [6,12,18,24];
const NUM_MISSIONS = 24;

function missionScale(m){ return Math.pow(1.205, m-1)*Math.pow(1.035, Math.max(0,m-12)); }
function missionReward(m){ return Math.round(80*Math.pow(1.25, m-1)); }
function buildMission(m){
  const pool = {};
  for(let i=1;i<=m;i++) (INTRO[i]||[]).forEach(t=>pool[t]=WEIGHTS[t]);
  // old weak units fade later
  if(m>8){ pool.tincan*=0.6; pool.scuttler*=0.6; }
  if(m>14){ pool.tincan*=0.5; pool.scuttler*=0.5; pool.zapper*=0.6; }
  if(INTRO[m]) INTRO[m].forEach(t=>pool[t]*= (m===1?1:2.2)); // feature the new one
  const boss = BOSS_MISSIONS.includes(m);
  if(!boss && m<12) delete pool.goldguard; else if(boss) pool.goldguard=1.5+0.5*BOSS_MISSIONS.indexOf(m);
  return {
    m, name: MISSION_NAMES[m-1], boss, pool,
    scale: missionScale(m),
    factoryHp: Math.round(1300*missionScale(m)*(1+0.04*(m-1))*(boss?1.3:1)),
    reward: missionReward(m),
    bg: Math.min(5, Math.floor((m-1)/4)),
    newTypes: INTRO[m]||[],
    bossLevel: BOSS_MISSIONS.indexOf(m)+1,
  };
}
