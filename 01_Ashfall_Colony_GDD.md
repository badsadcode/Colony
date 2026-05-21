# Game Design Document  
# Ashfall Colony

## 1. High Concept

**Ashfall Colony** is a 2D HTML5 colony management survival game where the player oversees a small group of survivors trying to build a functioning settlement in a hostile, procedurally generated region.

The player manages colonists, assigns jobs, builds rooms and workstations, gathers resources, handles mood and social conflicts, defends against threats, and reacts to emergent events such as illness, fires, raids, storms, crop failure, breakdowns, and strange discoveries.

The game is inspired by the colony-sim genre: a living settlement full of tiny people with needs, skills, flaws, relationships, priorities, and bad timing.

The player does not directly control every movement like an action game. Instead, the player gives orders, sets priorities, builds plans, and watches colonists attempt to survive through their own schedules and job logic.

Core fantasy:

> “I am not just building a base. I am trying to keep a bunch of complicated little disasters alive long enough to become a community.”

---

## 2. Core Pillars

### 2.1 Emergent Colony Drama

The game should create stories through systems.

A colonist may be hungry, tired, jealous, wounded, bad at cooking, and currently responsible for preparing dinner. This should create natural chaos.

The goal is not to script every moment, but to allow the systems to collide.

### 2.2 Meaningful Colonists

Every colonist should matter.

Each colonist has:

- Name
- Skills
- Traits
- Needs
- Mood
- Health
- Relationships
- Work priorities
- Personal quirks
- Possible mental breaks

Losing one colonist should hurt because they had a role, personality, and history.

### 2.3 Building a Functional Settlement

The player expands from a few sleeping spots and a storage pile into a larger colony with:

- Bedrooms
- Kitchen
- Farm plots
- Workshop
- Infirmary
- Power systems
- Defensive walls
- Recreation spaces
- Research station
- Trade beacon or radio tower

The base should become increasingly personal over time.

### 2.4 Survival Pressure

The colony must survive:

- Hunger
- Weather
- Injuries
- Disease
- Raiders
- Wild animals
- Fires
- Resource shortages
- Internal conflict
- Mental breakdowns

Pressure should rise over time.

### 2.5 Simple to Read, Hard to Master

The interface should avoid overwhelming the player early. The first version should focus on a readable colony grid, clear colonist panels, simple task assignment, and visible needs.

Depth should come from systems interacting, not from hidden menus.

---

## 3. Target Platform

### 3.1 Technology

Initial version:

- HTML5
- CSS
- Vanilla JavaScript
- HTML Canvas for colony map
- DOM panels for UI
- JSON files for data
- LocalStorage for save/load

Optional later:

- WebAudio
- IndexedDB
- Procedural map seeds
- Modding through JSON
- Desktop wrapper through Electron or Tauri
- Multiplayer observer mode

### 3.2 Display

Target:

- 1280x720 minimum
- 16:9 layout
- Mouse-driven interface
- Keyboard shortcuts later

Recommended UI layout:

```text
+------------------------------------------------------+
| Top Bar: day, time, resources, alerts                |
+------------------+--------------------+--------------+
| Left Panel       | Main Colony Map    | Right Panel  |
| build/jobs/info  | grid/canvas view   | colonist info|
+------------------+--------------------+--------------+
| Bottom Log / Alerts / Speed Controls                 |
+------------------------------------------------------+
```

---

## 4. Game Loop

The game runs in real time with pause and speed controls, but can be simplified into tick-based simulation.

Core loop:

1. Player gives orders:
   - Build structures
   - Mark resources for hauling
   - Assign work priorities
   - Create farm plots
   - Designate storage
   - Draft colonists during danger

2. Colonists evaluate needs:
   - Eat
   - Sleep
   - Work
   - Rest
   - Socialize
   - Heal
   - Haul resources

3. Job system assigns tasks:
   - Highest priority valid job
   - Colonist skill and availability matter
   - Task requires reachable target

4. World updates:
   - Time passes
   - Plants grow
   - Resources decay
   - Fires spread
   - Weather changes
   - Threats appear

5. Events occur:
   - Raider attack
   - Trader arrival
   - Illness
   - Animal aggression
   - Colonist breakdown
   - Strange signal

6. Colony either stabilizes or spirals into disaster.

---

## 5. Game Modes

### 5.1 Scenario Mode

The player starts with a predefined group and starting resources.

Example scenario:

**Crash Survivors**

- 3 colonists
- Some packaged food
- Scrap metal
- Medicine
- Random tools
- Hostile wilderness

### 5.2 Sandbox Mode

The player customizes:

- Starting colonists
- Starting resources
- Map type
- Difficulty
- Event intensity

### 5.3 Storyteller / Pressure Director

Optional later system.

A director controls event pacing:

- Gentle Director
- Chaotic Director
- Brutal Director
- Weird Director

This should be original in presentation and logic, not a clone of any specific existing game system.

---

## 6. Colony Map

### 6.1 Grid

The world is a 2D tile grid.

Recommended MVP size:

```text
60 x 40 tiles
```

Each tile can contain:

- Terrain
- Floor
- Wall
- Object
- Item stack
- Plant
- Fire
- Colonist
- Enemy

Tile data example:

```js
{
  x: 10,
  y: 22,
  terrain: "soil",
  floor: null,
  wall: null,
  object: null,
  items: [],
  roofed: false,
  walkable: true,
  roomId: null
}
```

### 6.2 Terrain Types

MVP terrain:

- Dirt
- Soil
- Rock
- Water
- Sand
- Ruins
- Grass

Later terrain:

- Mud
- Snow
- Toxic ash
- Swamp
- Concrete
- Deep water
- Lava cracks

### 6.3 Map Objects

Examples:

- Tree
- Bush
- Rock chunk
- Metal debris
- Ancient crate
- Ruined wall
- Animal nest
- Wreckage

---

## 7. Colonists

### 7.1 Colonist Data Structure

```js
{
  id: "colonist_001",
  name: "Mara Vale",
  age: 34,

  position: { x: 12, y: 18 },
  status: "idle",

  health: 100,
  maxHealth: 100,
  hunger: 30,
  rest: 70,
  mood: 55,
  recreation: 40,
  pain: 0,
  stress: 15,

  skills: {
    construction: 4,
    plants: 2,
    mining: 1,
    cooking: 3,
    medicine: 0,
    crafting: 2,
    combat: 3,
    social: 1,
    research: 0
  },

  traits: ["Practical", "Impatient"],
  workPriorities: {
    firefighting: 1,
    patient: 1,
    doctor: 4,
    cooking: 2,
    construction: 2,
    growing: 3,
    mining: 3,
    hauling: 2,
    cleaning: 3,
    crafting: 3,
    research: 4
  },

  currentJob: null,
  inventory: [],
  relationships: {},
  thoughts: [],
  injuries: []
}
```

### 7.2 Needs

#### Hunger

Increases over time. Colonists need meals or raw food.

If hunger is too high:

- Mood drops
- Work speed drops
- Collapse risk rises
- Starvation damage begins

#### Rest

Decreases while awake. Recovered by sleeping.

Low rest causes:

- Slow work
- Bad mood
- Higher mistakes
- Mental break risk

#### Mood

Overall emotional state.

Affected by:

- Food quality
- Room quality
- Pain
- Weather
- Social interactions
- Deaths
- Comfort
- Recreation
- Traits
- Events

#### Recreation

Optional for early version, useful later.

Low recreation reduces mood.

#### Pain

Comes from injuries and sickness.

Pain lowers mood and work speed.

#### Stress

Rises from danger, overwork, hunger, trauma, bad events.

High stress can trigger mental breaks.

---

## 8. Skills

Skills range from 0 to 10.

### Construction

Builds walls, furniture, floors, power structures, defenses.

### Plants

Plants crops, harvests food, cuts trees.

### Mining

Mines stone and metal deposits.

### Cooking

Prepares meals, reduces food poisoning chance.

### Medicine

Treats wounds, sickness, infections.

### Crafting

Creates tools, weapons, clothes, components.

### Combat

Improves ranged and melee performance.

### Social

Improves trade, recruitment, negotiation, conflict resolution.

### Research

Unlocks new buildings and technology.

### Hauling

Not a skill, but a job category.

### Cleaning

Not a skill, but affects room quality and disease risk.

---

## 9. Traits

Traits should produce readable, sometimes funny, sometimes painful outcomes.

### Positive Traits

#### Hard Worker

Works faster, gains fatigue faster.

#### Calm Nerves

Reduced panic during raids.

#### Green Thumb

Better plant work and crop yield.

#### Field Medic

Better emergency treatment.

#### Night Owl

Better mood when awake at night.

#### Optimist

Small permanent mood bonus.

#### Builder’s Eye

Construction quality bonus.

#### Careful Cook

Lower food poisoning chance.

### Negative Traits

#### Lazy

Works slower, but loses rest slower.

#### Short Fuse

More likely to insult or fight.

#### Sickly

Higher disease chance.

#### Clumsy

Higher chance to fail construction or crafting.

#### Pessimist

Permanent mood penalty.

#### Pyrophobic

Panics near fire.

#### Heavy Sleeper

Slower to wake during attacks.

#### Greedy

Mood penalty if bedroom is poor.

### Mixed Traits

#### Reckless

Better combat aggression, higher injury chance.

#### Loner

Better alone, worse in crowded rooms.

#### Former Bandit

Good combat and social intimidation, causes trust problems.

#### Haunted

Worse mood, occasionally senses danger early.

#### Perfectionist

Crafts better items, works slower.

---

## 10. Work System

### 10.1 Job Categories

MVP jobs:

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
- Guarding

Each colonist has a priority from 1 to 4:

```text
1 = highest priority
2 = normal priority
3 = low priority
4 = disabled or very low priority
```

### 10.2 Job Selection Logic

Each simulation tick:

1. Check if colonist is alive and conscious.
2. Check urgent needs:
   - Eat if starving
   - Sleep if exhausted
   - Seek treatment if badly injured
3. Check emergency jobs:
   - Firefighting
   - Patient
   - Doctor
4. Check work priorities from highest to lowest.
5. Find closest valid task.
6. Assign task.
7. Move to target.
8. Perform work.

### 10.3 Task Examples

#### Build Wall

Requires:

- Blueprint exists
- Materials available
- Colonist has construction enabled

Outcome:

- Wall appears after work progress reaches 100

#### Cook Meal

Requires:

- Cooking station
- Raw food
- Colonist with cooking enabled

Outcome:

- Meal item created
- Food poisoning chance based on cooking skill and cleanliness

#### Harvest Crop

Requires:

- Mature crop
- Plants job enabled

Outcome:

- Food item appears

#### Haul Item

Requires:

- Item not stored properly
- Storage zone exists

Outcome:

- Item moved to storage

---

## 11. Building System

### 11.1 Build Designations

The player places blueprints on the grid.

Blueprint data:

```js
{
  id: "blueprint_001",
  type: "wall_wood",
  x: 15,
  y: 18,
  requiredMaterials: {
    wood: 5
  },
  workRequired: 100,
  workDone: 0
}
```

### 11.2 Core Structures

MVP:

- Wall
- Door
- Sleeping Spot
- Bed
- Stockpile Zone
- Farm Plot
- Cooking Fire
- Simple Workbench
- Research Desk
- Medical Bed

Later:

- Stone wall
- Metal wall
- Battery
- Generator
- Solar panel
- Cooler
- Heater
- Turret
- Radio station
- Trade beacon
- Prison cell
- Recreation table
- Hydroponic tray

---

## 12. Rooms

Rooms are enclosed spaces detected by walls and doors.

Room stats:

- Size
- Cleanliness
- Beauty
- Temperature
- Light
- Comfort
- Ownership

Room types:

- Bedroom
- Barracks
- Kitchen
- Storage
- Workshop
- Infirmary
- Dining room
- Recreation room
- Prison room

MVP can skip advanced room detection and use simplified zones first.

Recommended MVP approach:

- Player creates named zones.
- Zone type determines room function.
- Later replace with automatic room detection.

---

## 13. Zones

Zones allow the player to mark areas.

MVP zones:

### Stockpile Zone

Colonists haul items here.

Settings:

- Allow food
- Allow medicine
- Allow materials
- Allow weapons
- Allow corpses, probably not by default unless you want tiny horror goblin energy

### Farm Zone

Colonists plant and harvest crops.

Settings:

- Crop type
- Allow sowing
- Allow harvesting

### Home Zone

Area colonists clean and repair.

### Medical Zone

Beds placed here can be used for treatment.

---

## 14. Resources and Items

### 14.1 Raw Resources

- Wood
- Stone
- Metal
- Components
- Cloth
- Fuel
- Medicine
- Raw Food
- Water, optional
- Herbs

### 14.2 Processed Items

- Simple Meals
- Preserved Meals
- Bandages
- Tools
- Basic Weapons
- Clothing
- Building Parts

### 14.3 Item Data

```js
{
  id: "wood",
  name: "Wood",
  category: "material",
  stackSize: 75,
  decayRate: 0,
  flammable: true
}
```

### 14.4 Food Decay

Optional but recommended later.

Food can spoil if:

- Left outside
- Too hot
- Not preserved
- Not stored properly

---

## 15. Health System

### 15.1 Body-Simple MVP

For the first prototype, avoid complex body parts.

Use general injuries:

- Bruise
- Cut
- Deep wound
- Burn
- Infection
- Fever
- Broken bone
- Bite wound

Each injury has:

- Severity
- Pain
- Bleeding
- Infection risk
- Healing progress
- Treatment quality

### 15.2 Injury Example

```js
{
  id: "deep_wound",
  name: "Deep Wound",
  severity: 3,
  pain: 20,
  bleeding: 4,
  infectionRisk: 25,
  treated: false,
  healingProgress: 0
}
```

### 15.3 Treatment

Treatment requires:

- Colonist with doctor job
- Patient resting
- Medicine or bandages
- Medical bed improves outcome

Bad treatment can cause infection.

---

## 16. Mood and Thoughts

Colonists collect temporary thoughts.

Examples:

Positive:

- Ate a cooked meal
- Slept in own bed
- Impressive dining area
- Friend helped me
- Raid survived

Negative:

- Hungry
- Exhausted
- Slept outside
- Ate raw food
- Witnessed death
- In pain
- Insulted by another colonist
- Ugly room
- Colonist died
- Friend died

Thought data:

```js
{
  id: "slept_outside",
  text: "Slept outside",
  moodEffect: -8,
  durationHours: 16
}
```

Mood is calculated from base mood plus active thoughts.

---

## 17. Mental Breaks

When mood is very low, colonists can break.

Break examples:

### Minor Breaks

- Hide in room
- Wander sadly
- Refuse work
- Eat extra food

### Major Breaks

- Smash items
- Start fight
- Run away
- Set fire
- Open gates during panic

### Extreme Breaks

- Betray colony
- Attempt murder
- Leave permanently

MVP should include only minor breaks.

---

## 18. Social System

Colonists should interact.

MVP social features:

- Random positive chat
- Random insult
- Friendship score
- Rivalry score

Relationships affect:

- Mood
- Fight chance
- Rescue priority
- Mental break severity
- Social events

Example relationship:

```js
relationships: {
  "colonist_002": {
    opinion: 25,
    tags: ["friend"]
  }
}
```

---

## 19. Threats

### 19.1 Environmental Threats

- Heat wave
- Cold snap
- Storm
- Fire
- Toxic ash
- Crop blight
- Animal attack
- Disease outbreak

### 19.2 Human Threats

- Raiders
- Thieves
- Deserters
- Refugees being chased
- Traders with hidden agenda
- Faction demands

### 19.3 Strange Threats

Optional, depending on tone:

- Unknown signal
- Ancient machine
- Dream sickness
- Mutated wildlife
- Memory fog
- Whispering ruin

---

## 20. Combat

MVP combat should be simple.

### 20.1 Draft Mode

Player can draft colonists.

Drafted colonists:

- Stop normal work
- Can be ordered to move
- Can attack enemies
- Ignore most routine needs temporarily

### 20.2 Combat Calculation

Factors:

- Combat skill
- Weapon
- Cover
- Distance
- Injury
- Fatigue
- Mood panic
- Random roll

MVP can use simple range checks and attack timers.

### 20.3 Weapons

MVP:

- Fists
- Knife
- Club
- Bow
- Pistol
- Rifle

Later:

- Shotgun
- Spear
- Improvised gun
- Crossbow
- Turret
- Explosives

---

## 21. Research

Research unlocks better technology.

MVP research tree:

1. Basic Furniture
2. Farming Tools
3. Stonecutting
4. Simple Medicine
5. Battery Storage
6. Radio Communication
7. Defensive Traps

Research requires:

- Research desk
- Colonist assigned to research
- Time

---

## 22. Factions and Visitors

Later system.

Faction types:

- Traders
- Raiders
- Refugees
- Tech cult
- Nomad clan
- Military remnants
- Isolationist farmers
- Strange machine-worshippers

Faction relationship score:

```text
-100 hostile
0 neutral
100 allied
```

Faction events:

- Trade caravan arrives
- Demand tribute
- Request rescue
- Offer prisoner exchange
- Raid colony
- Ask for shelter

---

## 23. Story and Tone

The tone should be grounded survival with room for absurd emergent situations.

Writing style:

- Clear
- Human
- Slightly dark
- Occasionally funny
- Not too heroic
- Not too clean

Example alert:

> Cal started a fistfight with Mara after complaining that the stew “looked like boiled carpet.” The stew remains undefeated.

Example serious event:

> A stranger arrived before dawn carrying a child wrapped in a thermal blanket. She says people are following her. She also says the child is not hers.

---

## 24. Progression

### Early Game

Focus:

- Shelter
- Food
- Basic storage
- Beds
- First crops
- Simple cooking
- Avoiding starvation

### Mid Game

Focus:

- Workshop
- Research
- Stronger defenses
- Medicine
- Better rooms
- Trade
- Handling raids

### Late Game

Focus:

- Power
- Advanced production
- Faction pressure
- Large threats
- Endgame objective

---

## 25. Win and Lose Conditions

### Lose Conditions

- All colonists dead
- Colony abandoned
- Essential resources collapse
- Hostile faction destroys colony
- Story failure

### Win Conditions

Choose one or more:

#### Escape

Repair long-range radio and construct escape transport.

#### Permanent Settlement

Survive 100 days and reach colony stability score.

#### Alliance Victory

Unite several local factions.

#### Strange Signal Ending

Investigate the source of a repeating signal and decide what to do with it.

---

## 26. MVP Feature Set

The first playable prototype should include:

- 2D grid map
- 3 colonists
- Colonist needs: hunger, rest, mood
- Simple skills
- Work priorities
- Stockpile zone
- Farm zone
- Basic building placement
- Resource hauling
- Sleeping
- Eating
- Simple cooking
- Simple construction
- Day/night cycle
- Basic events
- Save/load

MVP resources:

- Wood
- Metal
- Food
- Medicine

MVP structures:

- Wall
- Door
- Sleeping Spot
- Bed
- Stockpile Zone
- Farm Plot
- Cooking Fire
- Workbench

MVP jobs:

- Construct
- Haul
- Grow
- Harvest
- Cook
- Rest
- Eat
- Doctor
- Patient

---

## 27. Example Starting Scenario

### Scenario: Ashfall Crash

Three survivors wake near a crashed transport pod during a gray ash storm.

Starting colonists:

#### Mara Vale

- Good construction
- Practical
- Impatient

#### Eli Marr

- Good medicine
- Sickly
- Kind

#### Rook Danton

- Good plants and combat
- Reckless
- Loner

Starting resources:

```js
{
  wood: 80,
  metal: 50,
  food: 24,
  medicine: 5
}
```

Starting map:

- Open dirt field
- Some trees
- A few rocks
- Wreckage chunks
- Small ruin nearby
- Fertile soil patch

First goals:

1. Create stockpile.
2. Build sleeping spots.
3. Build walls or shelter.
4. Create farm zone.
5. Build cooking fire.
6. Survive first event.

---

## 28. UI Screens

### Main Colony Screen

- Grid map
- Colonists visible as small characters
- Resource top bar
- Alerts
- Speed controls

### Colonist Detail Panel

Shows:

- Name
- Health
- Hunger
- Rest
- Mood
- Current job
- Skills
- Traits
- Thoughts
- Injuries

### Work Priorities Screen

Grid of colonists and job categories.

### Build Menu

Categories:

- Structure
- Furniture
- Production
- Zones
- Security
- Power
- Misc

### Research Screen

Shows unlock tree.

### Event Panel

Shows narrative event and choices.

### Report / Log

Shows recent colony history.

---

## 29. Data Files

Recommended data files:

```text
/data/colonists.json
/data/traits.json
/data/items.json
/data/buildings.json
/data/jobs.json
/data/events.json
/data/research.json
/data/scenarios.json
/data/balance.json
```

---

## 30. Scope Warning

This genre is a feature-creep demon wearing a tiny construction helmet.

Build in strict layers:

1. Grid rendering
2. Colonist data
3. Needs
4. Jobs
5. Hauling
6. Building
7. Food
8. Farming
9. Mood
10. Events
11. Combat
12. Research

Do not start with combat, factions, body parts, or advanced AI unless the base loop already works.
