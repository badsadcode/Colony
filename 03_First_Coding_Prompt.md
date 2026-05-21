# First Coding Prompt  
# Ashfall Colony HTML5 Prototype

Use this prompt with Codex or another coding AI to start the project.

```text
Create the first prototype of an HTML5 colony management survival game called Ashfall Colony.

Use vanilla HTML, CSS, and JavaScript. Do not use frameworks.

Create this structure:

index.html
css/style.css
js/main.js
js/state.js
js/renderer.js
js/ui.js
js/map.js
js/colonists.js
js/save.js
js/balance.js

The game should have:

1. A dark colony-management UI.
2. A Canvas-based 2D grid map, 60x40 tiles.
3. Basic terrain types: dirt, grass, soil, rock, water.
4. Three starting colonists:
   - Mara Vale, good construction, practical and impatient.
   - Eli Marr, good medicine, sickly and kind.
   - Rook Danton, good plants and combat, reckless and loner.
5. Starting resources:
   - wood: 80
   - metal: 50
   - food: 24
   - medicine: 5
6. Top bar showing:
   - day
   - hour
   - speed
   - resources
7. Right panel showing selected colonist details:
   - health
   - hunger
   - rest
   - mood
   - current job
   - skills
   - traits
8. Basic time controls:
   - pause
   - speed 1
   - speed 2
   - speed 3
9. Needs simulation:
   - hunger increases over time
   - rest decreases over time
   - mood changes based on hunger and rest
10. Colonists should appear on the map as simple markers with names.
11. Clicking a colonist selects them.
12. Clicking a tile shows tile info.
13. Add a bottom log panel for events and simulation messages.
14. Add LocalStorage save/load buttons.

Keep the code clean and separated into files.
Make the first version simple, readable, and easy to expand.
Do not implement combat, research, advanced AI, or complex pathfinding yet.
```
