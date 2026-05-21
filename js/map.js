function generateMap() {
  const state = window.getGameState();
  if (!state) return;

  const width = state.map.width;
  const height = state.map.height;
  const tiles = [];

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let terrain = "dirt";

      const rand = Math.random();
      if (rand < 0.1) terrain = "rock";
      else if (rand < 0.3) terrain = "grass";
      else if (rand < 0.4) terrain = "soil";
      else if (rand < 0.45) terrain = "water";

      let object = null;
      let walkable = terrain !== "water" && terrain !== "rock";

      if (walkable && Math.random() < 0.05) {
        if (terrain === "grass") {
          object = { type: "tree", name: "Tree" };
          walkable = false;
        } else if (terrain === "dirt" || terrain === "rock") {
          object = { type: "rock_chunk", name: "Rock Chunk" };
          walkable = false;
        }
      }

      tiles.push({
        x: x,
        y: y,
        terrain: terrain,
        object: object,
        wall: null,
        floor: null,
        items: [],
        walkable: walkable
      });
    }
  }

  state.map.tiles = tiles;
}

function getTile(x, y) {
  const state = window.getGameState();
  if (!state || x < 0 || x >= state.map.width || y < 0 || y >= state.map.height) {
    return null;
  }
  return state.map.tiles[y * state.map.width + x];
}

window.generateMap = generateMap;
window.getTile = getTile;
