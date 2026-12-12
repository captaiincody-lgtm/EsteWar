# EsteWar

A lane-defense game in the style of Epic War and Battle Cats, built in **Godot 4.3**. Cody, Esteban, Wes and Zach climb from cavemen to power armor while fighting back an army of robots and the Richest Man who bankrolls them.

## Playing

1. Install [Godot 4.3](https://godotengine.org/download) (the standard build, not .NET).
2. Open Godot, choose **Import**, pick `project.godot` in this folder, then press **F5**.

| Input | Action |
|---|---|
| `1` `2` `3` `4` / click a card | Deploy Cody, Esteban, Wes or Zach (costs $) |
| Mouse | Aim the mounted gun. Shots arc under gravity |
| Left click / hold `Space` | Fire the mounted gun (auto-aims when the mouse is over the HUD) |
| Mouse wheel, `+` / `-` | Zoom |
| Right-drag, `A` / `D`, arrow keys, minimap | Pan |
| `P` / `Esc` | Pause. Speed buttons: 1×, 1.5×, 2× |

**Missions:** there are 24, with the Richest Man showing up at missions 6, 12, 18 and 24. While he's alive, his Gold Tower is shielded.

**Currencies:** $ drips in during a battle and pays for troops. Estecoins are earned by winning and pay for permanent upgrades between missions.

**Outpost tech:** this sets the era (Stone → Bronze → Iron → Steel → Modern → Military → Near-Future → Future). Troops and the mounted gun can't advance past it.

**Character levels:** these come from kills.

**Saving:** progress saves automatically to `user://`. Settings has a copyable save code for moving progress between devices.

## Project layout

```
scripts/   data.gd (all balance data), save.gd, art.gd, sound.gd   ← autoloads
           battle.gd (simulation, camera, rendering, HUD), ent.gd (troop/robot node)
           hub.gd (upgrade screens & missions), main.gd, ui.gd, painter*.gd
assets/    sprites/ (sheets + sprites.json metadata), audio/music, audio/sfx, fonts/
tests/     test_runner.tscn (headless smoke + full-campaign balance sim), shots.tscn
tools/     artgen/ (sprite pipeline), audiogen/ (music + SFX pipeline)
```

## Tests

```bash
godot --headless --path . res://tests/test_runner.tscn               # smoke: ballistics, auto-aim, M1, bosses
godot --headless --path . res://tests/test_runner.tscn -- campaign   # bot plays all 24 missions
godot --path . res://tests/shots.tscn -- /tmp/shots                  # screenshots (needs a display)
```

In the last balance run, the bot (which buys techs first and keeps a reserve) cleared all 24 missions in 106 battles.

## How the assets are made

All art and audio here was generated procedurally from source code in `tools/`, and you can regenerate it.

**Art** (`tools/artgen`)
- Characters, robots, bases, guns and backgrounds are drawn as vector canvas code (`draw_*.js`).
- Headless Chromium (Playwright) renders them at high resolution, frame by frame:
  - troops: 8–12-frame idle, walk, attack and death cycles for every era;
  - robots: idle, walk and attack cycles;
  - an animated "live" strip for each outpost.
- `light.py` adds a rim-light and form-shadow pass with OpenCV.
- Frames are packed into WebP sheets, with `sprites.json` holding cell sizes and anchors.
- Run with `python render_sprites.py` and `python render_world.py`, then copy `out/` into `assets/sprites/`.

**Music** (`tools/audiogen`)
- `songs.py` composes MIDI with `mido`:
  - four era battle themes (tribal, medieval, rock, synthwave);
  - a boss theme, a hub theme, and win/lose jingles.
- `compose.py` renders it through **FluidSynth** with the **FluidR3_GM** soundfont, with reverb and chorus, and loops it seamlessly.
- Encoding to Ogg Vorbis is done with ffmpeg.

**SFX** (`sfx.py`): 40 sounds that layer numpy/scipy synthesis (noise bursts, sweeps, filtered clicks) with General MIDI percussion and orchestra samples.

Requirements: `pip install playwright numpy opencv-python mido scipy`, `playwright install chromium`, plus `fluidsynth`, `fluid-soundfont-gm` and `ffmpeg`.

## Credits

- Fonts: [Bungee](https://fonts.google.com/specimen/Bungee) and [Rubik](https://fonts.google.com/specimen/Rubik), SIL Open Font License (`assets/fonts/OFL.txt`).
- Instrument samples: FluidR3_GM soundfont by Frank Wen (MIT license), rendered with FluidSynth.
- Engine: Godot Engine (MIT).
