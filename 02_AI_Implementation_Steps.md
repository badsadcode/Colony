# Ashfall Colony  
# AI Implementation Steps

This document divides the colony manager project into practical development chunks.

Each chunk should be completed and tested before starting the next one.

---

## Chunk 1: Project Setup

Create project structure:

```text
ashfall-colony/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── state.js
│   ├── renderer.js
│   ├── ui.js
│   ├── map.js
│   ├── colonists.js
│   ├── jobs.js
│   ├── buildings.js
│   ├── items.js
│   ├── events.js
│   ├── save.js
│   └── balance.js
│
└── data/
    ├── colonists.json
    ├── traits.json
    ├── items.json
    ├── buildings.json
    ├── jobs.json
    ├── events.json
    └── research.json
```

Build:

- HTML page
- Dark UI
- Canvas element for map
- Top resource bar
- Left build/order panel
- Right colonist panel
- Bottom log panel

Acceptance criteria:

- Page loads.
- Canvas displays placeholder grid.
- UI panels are visible.
- Console logs “Ashfall Colony initialized.”

---

## Chunk 2: Core Game State

Create `gameState`.

Include:

```js
{
  tick: 0,
  day: 1,
  hour: 8,
  speed: 1,
  paused: true,
  resources: {},
  map: {},
  colonists: [],
  items: [],
  blueprints: [],
  jobs: [],
  events: [],
  alerts: [],
  selectedTile: null,
  selectedColonistId: null
}
```

Functions:

```js
createNewGame()
getGameState()
setGameState(newState)
updateGame(deltaTime)
pauseGame()
setSpeed(speed)
```

Acceptance criteria:

- New game creates stable state.
- Pause/speed buttons work.
- Time can advance when unpaused.
- UI updates day and hour.

---

## Chunk 3: Grid Map Rendering

Create a 60x40 tile map.

Tile fields:

- x
- y
- terrain
- object
- wall
- floor
- items
- walkable

Render terrain on Canvas.

MVP terrain:

- Dirt
- Soil
- Rock
- Grass
- Water

Acceptance criteria:

- Grid renders on screen.
- Different terrain types are visually distinct.
- Camera can remain fixed for now.
- Clicking tile selects it.

---

## Chunk 4: Camera Controls

Add map camera.

Controls:

- Mouse drag to pan
- Mouse wheel to zoom
- Clamp zoom to reasonable limits

Acceptance criteria:

- Player can move around map.
- Tile selection still works.
- UI shows selected tile coordinates.

---

## Chunk 5: Starting Scenario

Create starting scenario data.

Starting resources:

```js
wood: 80
metal: 50
food: 24
medicine: 5
```

Starting colonists:

- Mara Vale
- Eli Marr
- Rook Danton

Starting map contents:

- Trees
- Rocks
- Wreckage
- Fertile soil patch

Acceptance criteria:

- New game loads scenario.
- Resources display correctly.
- Colonists appear on map.
- Starting objects appear on map.

---

## Chunk 6: Colonist Rendering and Selection

Render colonists as small sprites or colored circles with name labels.

Clicking a colonist opens detail panel.

Colonist panel shows:

- Name
- Health
- Hunger
- Rest
- Mood
- Current job
- Skills
- Traits

Acceptance criteria:

- Colonists visible on map.
- Player can select colonist.
- Detail panel updates.

---

## Chunk 7: Time and Needs

Implement basic needs.

Each in-game hour:

- Hunger increases.
- Rest decreases.
- Mood recalculates from hunger/rest.
- Colonists become exhausted if rest too low.
- Colonists starve if hunger too high.

Acceptance criteria:

- Needs change over time.
- UI displays need bars.
- Low hunger/rest affects mood.
- Pausing stops simulation.

---

## Chunk 8: Basic Movement

Implement tile movement.

For MVP, use simple direct movement or basic pathfinding.

Recommended:

- Start with simple straight-line movement.
- Later replace with A*.

Functions:

```js
moveColonistToward(colonist, targetX, targetY)
isTileWalkable(x, y)
```

Acceptance criteria:

- Colonists can move to reachable target tile.
- Walls/rocks block movement if implemented.
- Movement updates visually.

---

## Chunk 9: Job System Foundation

Create job objects.

```js
{
  id: "job_001",
  type: "haul",
  target: { x: 15, y: 20 },
  priority: 2,
  reservedBy: null,
  progress: 0,
  requiredWork: 100
}
```

Create job manager:

```js
createJob(type, target)
findBestJobForColonist(colonist)
assignJob(colonist, job)
performJob(colonist, job)
completeJob(job)
```

Acceptance criteria:

- Jobs can be created.
- Colonists can reserve jobs.
- Colonists move to job location.
- Job completes after progress reaches 100.

---

## Chunk 10: Work Priorities

Add work priorities per colonist.

Jobs:

- Firefighting
- Patient
- Doctor
- Cooking
- Construction
- Growing
- Mining
- Hauling
- Cleaning
- Crafting
- Research

Priority values:

```text
1 = high
2 = normal
3 = low
4 = disabled
```

Acceptance criteria:

- Work priority UI appears.
- Player can change priorities.
- Job selection respects priorities.

---

## Chunk 11: Items and Stockpiles

Create item system.

Items have:

- ID
- Type
- Quantity
- Position
- Stack size

Add stockpile zones.

Player can mark rectangle as stockpile.

Hauling jobs are generated when:

- Item is outside stockpile.
- Stockpile accepts that item.
- Colonist has hauling enabled.

Acceptance criteria:

- Items appear on map.
- Player can create stockpile zone.
- Colonists haul items to stockpile.
- Resources update or items stack visually.

---

## Chunk 12: Build Designations

Add build menu.

MVP buildables:

- Wall
- Door
- Sleeping Spot
- Bed
- Cooking Fire
- Workbench

When player places building:

- Create blueprint.
- Create construction job.
- Reserve required resources when possible.

Acceptance criteria:

- Player can place blueprint.
- Blueprint appears on map.
- Colonist builds it.
- Completed building appears.

---

## Chunk 13: Resource Consumption for Construction

Implement material requirements.

Example:

- Wall costs 5 wood.
- Door costs 8 wood.
- Bed costs 15 wood.
- Cooking Fire costs 10 wood.
- Workbench costs 20 wood + 10 metal.

Acceptance criteria:

- Building fails if not enough materials.
- Materials are consumed.
- Blueprint stores required materials.
- UI shows costs.

---

## Chunk 14: Sleeping

Implement sleep behavior.

Rules:

- Colonists seek bed/sleeping spot when rest is low.
- Bed improves rest recovery.
- Sleeping outside gives negative thought.
- Sleeping on ground gives smaller negative thought.

Acceptance criteria:

- Colonists sleep automatically.
- Rest increases while sleeping.
- Mood affected by bad sleep.

---

## Chunk 15: Eating

Implement eating.

Rules:

- Colonist eats when hunger is high.
- Simple meals preferred.
- Raw food can be eaten if desperate.
- Eating raw food gives mood penalty and sickness chance.

Acceptance criteria:

- Colonists consume food.
- Hunger decreases after eating.
- If no food, hunger continues rising.
- Starvation can damage health.

---

## Chunk 16: Cooking

Add cooking fire.

Cooking job:

- Requires raw food.
- Requires cooking fire.
- Produces simple meal.
- Cooking skill affects food poisoning chance later.

Acceptance criteria:

- Colonist cooks food.
- Raw food becomes simple meal.
- Meals are stored.
- Colonists prefer meals over raw food.

---

## Chunk 17: Farming

Add farm zones.

Player marks farm zone and selects crop.

MVP crop:

- Potatoes or hardy tubers

Crop data:

- Growth percentage
- Required soil
- Days to mature
- Yield

Jobs generated:

- Sow
- Harvest

Acceptance criteria:

- Player creates farm zone.
- Colonists plant crops.
- Crops grow over time.
- Mature crops can be harvested into raw food.

---

## Chunk 18: Mining and Tree Cutting

Add designations:

- Chop tree
- Mine rock

Jobs:

- Cutting tree produces wood.
- Mining rock produces metal or stone.

Acceptance criteria:

- Player can designate tree/rock.
- Colonists perform jobs.
- Resources appear as items or resource counts.

---

## Chunk 19: Thoughts and Mood

Implement thought system.

Thoughts:

- Ate cooked meal
- Ate raw food
- Slept outside
- Slept in bed
- Hungry
- Exhausted
- In pain

Mood recalculates from active thoughts.

Acceptance criteria:

- Thoughts appear in colonist detail panel.
- Thoughts expire after duration.
- Mood changes based on thoughts.
- Low mood creates warning alert.

---

## Chunk 20: Health and Injuries

Create simple injury system.

Injuries:

- Bruise
- Cut
- Deep Wound
- Burn
- Fever

Each injury affects:

- Pain
- Bleeding
- Healing progress
- Treatment state

Acceptance criteria:

- Colonists can receive injury through debug button or event.
- Injuries show in panel.
- Untreated injuries heal slowly or worsen.
- Pain affects mood.

---

## Chunk 21: Medical Treatment

Add doctor and patient logic.

Rules:

- Injured colonist becomes patient if badly hurt.
- Doctor colonist treats patient.
- Treatment consumes medicine for serious wounds.
- Medical bed improves healing.

Acceptance criteria:

- Doctor job works.
- Treatment changes injury state.
- Medicine can be consumed.
- Treated injuries heal faster.

---

## Chunk 22: Random Events

Add event manager.

MVP events:

- Supply drop
- Minor illness
- Stranger passing by
- Animal attack
- Fire spark
- Bad weather

Event structure:

```js
{
  id: "minor_illness",
  title: "A Bad Cough",
  description: "One colonist has developed a worrying cough.",
  choices: [...]
}
```

Acceptance criteria:

- Events trigger randomly.
- Event panel pauses game.
- Choices affect state.
- Event result appears in log.

---

## Chunk 23: Alerts and Log

Create alert system.

Alerts:

- Colonist starving
- Colonist exhausted
- Low food
- No beds
- Mental break risk
- Raid incoming

Acceptance criteria:

- Alerts appear clearly.
- Clicking alert selects relevant object/colonist if possible.
- Log records important events.

---

## Chunk 24: Mental Breaks

Implement simple mental breaks.

Triggers:

- Mood below threshold for long enough
- Stress event

MVP breaks:

- Sad wandering
- Refuses work
- Eats extra food
- Starts insulting others

Acceptance criteria:

- Low mood can cause break.
- Broken colonist ignores normal work.
- Break ends after time.
- Log explains what happened.

---

## Chunk 25: Social Interactions

Add simple social ticks.

Possible interactions:

- Friendly chat
- Insult
- Argument
- Bonding moment

Effects:

- Relationship score changes
- Mood thought added

Acceptance criteria:

- Colonists develop opinions.
- Social events appear in log.
- Bad relationships increase fight chance.

---

## Chunk 26: Fire System

Add fire as tile object.

Rules:

- Fire damages objects.
- Fire can spread to flammable tiles.
- Firefighting job has highest priority.
- Rain reduces fire spread.

Acceptance criteria:

- Fire can appear through event/debug.
- Colonists fight fire.
- Fire can destroy items/buildings.
- Fire produces alerts.

---

## Chunk 27: Combat Foundation

Add hostile entity type.

Hostiles:

- Wild animal
- Raider

Combat basics:

- Draft colonist.
- Select drafted colonist.
- Right-click target or attack command.
- Attack based on range and weapon.

Acceptance criteria:

- Enemy appears.
- Colonist can attack.
- Enemy can attack colonist.
- Health changes.
- Death/removal works.

---

## Chunk 28: Raid Event

Add simple raid event.

Raid flow:

1. Warning alert.
2. Hostile enters map edge.
3. Moves toward stockpile or colonists.
4. Attacks.
5. Flees if injured or after stealing.

Acceptance criteria:

- Raid can occur.
- Colonists can defend.
- Raider can steal/damage.
- Raid result logged.

---

## Chunk 29: Research System

Add research desk and research points.

MVP research:

- Better Beds
- Stone Walls
- Simple Medicine
- Battery Storage
- Radio Communication

Acceptance criteria:

- Research job generates points.
- Player selects research project.
- Completed research unlocks building/item.
- Research saved.

---

## Chunk 30: Power System

Simple power network.

Objects:

- Generator
- Battery
- Lamp
- Cooler

Rules:

- Generator consumes fuel.
- Battery stores power.
- Powered objects need network.

Acceptance criteria:

- Generator produces power.
- Fuel decreases.
- Battery charges.
- Powered building works only with power.

---

## Chunk 31: Temperature and Weather

Add weather states:

- Clear
- Rain
- Storm
- Heat Wave
- Cold Snap
- Ashfall

MVP effects:

- Rain affects farming/fire.
- Heat/cold affects mood and health.
- Ashfall reduces crop growth.

Acceptance criteria:

- Weather changes.
- UI displays weather.
- Weather affects systems.

---

## Chunk 32: Save and Load

Use LocalStorage.

Functions:

```js
saveGame()
loadGame()
deleteSave()
hasSave()
```

Acceptance criteria:

- Save stores colony state.
- Reload restores map, colonists, jobs, items, buildings, zones, and events.
- Delete save works.

---

## Chunk 33: Victory and Failure

Add basic end conditions.

Failure:

- All colonists dead.
- Colony abandoned after morale collapse.

Victory:

- Build radio station.
- Complete signal research.
- Survive final event.

Acceptance criteria:

- Game over screen works.
- Victory screen works.
- Player can start new game.

---

## Chunk 34: UI Polish

Improve:

- Build menu categories
- Tooltips
- Need bars
- Skill display
- Color-coded alerts
- Job icons
- Hover info on tiles

Acceptance criteria:

- Game is readable.
- Player can understand problems quickly.
- Buttons show disabled reasons.

---

## Chunk 35: Balance Pass

Move numbers into `balance.js`.

Include:

- Hunger rate
- Rest decay
- Mood thresholds
- Job speeds
- Crop growth rates
- Event frequency
- Combat damage
- Fire spread chance

Acceptance criteria:

- Game can be tuned easily.
- No major balance values are scattered everywhere.

---

## Chunk 36: Final Prototype Testing

Test:

- First 10 minutes of play
- First 5 in-game days
- Building shelter
- Growing food
- Cooking
- Injury treatment
- Fire event
- Raid event
- Save/load

Acceptance criteria:

- No fatal errors.
- Colony can survive if player acts sensibly.
- Disaster can happen if player ignores needs.
- Prototype is shareable as a ZIP.
