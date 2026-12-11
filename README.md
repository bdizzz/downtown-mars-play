![Downtown Mars key art: the hole cut open, floors of rooms round the shaft, a drill at the bottom](images/downtown_mars_title.jpg)

# Downtown Mars

*Hole sweet hole.*

A city builder where the city is a hole in Mars. Dig a shaft, carve rooms into its walls, keep everyone breathing, and try not to put the CO2 scrubber next to someone's bedroom.

**[Play it in your browser](https://mars.bryon.site/)** · [Player's guide](GUIDE.md) · [Downloads](https://github.com/bdizzz/downtown-mars-play/releases) · [Report a bug](https://github.com/bdizzz/downtown-mars-play/issues/new?template=bug.yml)

[![Latest release](https://img.shields.io/github/v/release/bdizzz/downtown-mars-play)](https://github.com/bdizzz/downtown-mars-play/releases) [![License: PolyForm Strict](https://img.shields.io/badge/license-PolyForm%20Strict%201.0.0-blue)](LICENSE)

> [!NOTE]
> This is an early playtest build: a hole or two and roughly the first hour of play. Your score is how many people the colony supports.

## What you do

### Dig

![A day and a half in the cutaway, sped up: day turns to night and back, crews finish rooms, the drill breaks into a lava tube on floor 3, and a card asks whether to open it up or mine its walls](images/dig.gif)

Every city starts as a shaft. The drill chews down one floor at a time, and every room slot on a new floor is solid rock until you dig it out. Sometimes the drill hits something on the way down. Above, it broke into an old lava tube, and now it's your call: open it up for free floor space, or mine the walls for rock.

### Build

![Picking a bunk dorm from the Homes menu, its card pops up, the footprint turns red over taken slots and green over rock, and a click places it](images/build.gif)

Homes, galleys, farms, CO2 scrubbers, electrolyzers, workshops and plenty more go in rings around the shaft. A room's footprint shows green where it fits and red where it doesn't, and the status line tells you what it'll dig out and what's in walking distance. Glass gallery tubes, corridors and stairs tie it all together. Building takes time, and crews work through the queue while the colony carries on.

### Mind the neighbours

![Floor 2 of a grown colony with the noise, smell and happiness overlays switched on in turn, rooms glowing red where they hurt and green where they help](images/neighbours.gif)

Rooms leak. Noise, smell, comfort and health spill into whatever's next door, and air and smell drift along the corridors. Flip on an overlay to see who's paying for your floor plan. People only use what they can walk to, so where you put the clinic matters as much as building one.

### Keep people going

<img src="images/paper.jpg" alt="The Hole Truth, the colony's monthly paper: six new colonists arrived, letters to the editor, the neighbour of the month and the galley's mushroom special" width="300" align="right">

Watch the oxygen, water, food and power. Ride out dust storms. Patch rooms up as they wear down. Colonists turn up at the office with complaints and requests, and you can click anyone in the galleries to see who they are.

Once a month the colony's paper, *The Hole Truth*, lands on your desk with the month's news, letters to the editor and the neighbour of the month. It's a good way to find out what everyone thinks of you.

**Charts → Milestones** keeps the record: the first harvest, the first Martian adult, five floors down, and what's still ahead.

<br clear="right">

### Walk around

![First person in a glass gallery tube: colonists walk past, then the view turns out over the shaft to the dorm and the farm on the far side, and back](images/walk.gif)

Drop into first person and walk the tubes with everyone else. WASD to move, Q and E to turn, R and F to take the stairs.

### Spread out

![The Mars globe with two holes, Bradbury and Gale, joined by a rover route: zooming in, picking a site shows what's in the ground and what founding a hole there needs, then zooming back out](images/map.gif)

At 50 colonists the map opens. It's the real Mars, shaded from NASA's elevation data, with ice, aquifers, ore and silica to find. Pick a site, send a convoy to found a second hole, and trade between them by rover.

New games start with a short welcome and a tutorial from your deputy. The [player's guide](GUIDE.md) has everything else.

<details>
<summary>More screenshots</summary>

| | |
| --- | --- |
| ![The hole sliced open: floors of furnished rooms round the glass-walled shaft, the lander on the surface above](images/cutaway.jpg) | ![A floor at night, lit by lamps and the smelter's furnaces](images/night.jpg) |
| **Cutaway:** the whole hole, sliced open | **Night:** lamps, furnaces and night lights |
| ![A floor in Free view: plazas and a park round the shaft, homes, workshops and storage in the rings beyond](images/floor.jpg) | ![A dormitory in first person: rows of bunk beds and lockers](images/firstperson.jpg) |
| **Free view:** a floor from above, to build on | **First person:** inside a dorm |
| ![A floor as the 2D plan, rooms in rings round the shaft with their names and icons](images/plan.jpg) | ![Mars as a globe, with two holes joined by a rover route and the deposits found so far](images/globe.jpg) |
| **Plan:** a floor as a flat map | **The map:** deposits and sites for new holes |

![The interface: resources along the top, the build rail with Food open, a clinic's panel with the homes it reaches, event cards and the deputy's tip](images/interface.jpg)

These stills are from November 2026: the interface, first person and the map from the web game, the rest from the Godot viewer. The loops above are the web game in December 2026.

</details>

## Why a hole?

Because the surface would kill you, slowly. Burying the colony is one of the leading real ideas for living on Mars long term.

- Curiosity measured about **0.6–0.7 mSv a day** on the surface ([Hassler et al., *Science*, 2014](https://doi.org/10.1126/science.1244797)). That's around **230 mSv a year**, roughly 100 times Earth's natural background.
- NASA's career limit for astronauts is **600 mSv**. Living unshielded on the surface, you'd use it up in two or three years.
- Space suits are built to hold air in and keep you warm, not to stop radiation. Thin-walled habitats block most of a solar storm but do little against the steady background.

That steady background is cosmic rays: very high-energy particles from deep space, and they're hard to stop. A thin shield can even make it worse, because the particles shatter in it and spray secondary radiation. What works is mass, about **2–3 m of rock or soil**, so living a floor or more down does the job. Solar storms are the smaller problem: a few centimetres of water or plastic blocks them.

Going underground also gets you away from day-night swings of more than 100 °C and the odd small meteorite. Real proposals include buried habitats, lava tubes and dug-out caverns. Your borehole fits right in.

## Playing

The game runs in the browser at **[mars.bryon.site](https://mars.bryon.site/)**, on a computer, tablet or phone.

The keys worth knowing:

| Key | Does |
| --- | --- |
| B V C M | Build, View, Charts and Map |
| O | The office |
| 1 – 7 | A group on the build rail: Access, Homes, Food, Utilities, Community, Industry, Storage (again to close) |
| Space | Pause / resume |
| − + | Slower / faster |
| R, Z, X | Turn the room (its next layout), corridor tool, demolish (in Build) |
| ⌘Z / Ctrl+Z | Undo your last placement |
| ↑ ↓ | Floor up / down |
| ? | All the controls |

It plays on phones and tablets too: tap to aim, tap again to build, drag to turn, two fingers to pinch, twist and pan. A tablet in landscape works best (see Controls in the [guide](GUIDE.md)). Add it to your home screen (Android: ⋮ → Install app; iPhone: Share → Add to Home Screen) and it opens full screen with its own icon. After the first visit it plays offline, and when there's a newer version a banner offers it (tap **Update**; your saves carry over).

The game autosaves every month (one game day) in your browser. Use the menu to save to a slot, or export a save to a file and import it again.

## Downloads

Each new version gets a release on the [Releases page](https://github.com/bdizzz/downtown-mars-play/releases), with what changed and that version's web build as a zip.

## Report a bug

[Open an issue](https://github.com/bdizzz/downtown-mars-play/issues/new?template=bug.yml) and say what happened, what you expected and how to make it happen again. The version is at the bottom of the game's menu. A screenshot or an exported save helps a lot.

## About this repo

This repo holds what players see: the site's build (the `gh-pages` branch), the downloads and the bug reports. The game's source isn't public.

## Credits

Mars elevation: NASA Mars Global Surveyor, Mars Orbiter Laser Altimeter (MOLA) Mission Experiment Gridded Data Records (PDS Geosciences Node), public domain: the map's relief and the game's own elevation grid.

Mars colour: USGS Astrogeology Science Center, Viking colour mosaic of Mars (`Mars_Viking_ClrMosaic_global_925m`), public domain: the map's colour and each site's soil.

Mars names: the IAU's Gazetteer of Planetary Nomenclature (USGS Astrogeology), public domain: the names on the map's globe.

## License

[PolyForm Strict 1.0.0](LICENSE), © 2026 Bryon Zandt: free to play for any noncommercial purpose; not to be sold, modified or redistributed. For anything else, ask. The Mars data above is public domain.
