let canvas;
let ctx;

const TILE_SIZE = 32;

const camera = {
  x: 0,
  y: 0,
  zoom: 1.0,
  isDragging: false,
  dragStartX: 0,
  dragStartY: 0
};

const terrainColors = {
  "dirt": "#5C4033",
  "soil": "#3b2f2f",
  "rock": "#555555",
  "grass": "#228B22",
  "water": "#4682B4"
};

function initRenderer() {
  canvas = document.getElementById('game-canvas');
  if (!canvas) return;

  ctx = canvas.getContext('2d');

  const container = document.getElementById('map-container');
  canvas.width = container.clientWidth;
  canvas.height = container.clientHeight;

  const state = window.getGameState();
  if (state && state.map.width) {
    camera.x = (state.map.width * TILE_SIZE) / 2 - canvas.width / 2;
    camera.y = (state.map.height * TILE_SIZE) / 2 - canvas.height / 2;
  }

  canvas.addEventListener('mousedown', (e) => {
    if (e.button === 2 || e.button === 1) {
      camera.isDragging = true;
      camera.dragStartX = e.clientX;
      camera.dragStartY = e.clientY;
    }
  });

  window.addEventListener('mouseup', (e) => {
    camera.isDragging = false;
  });

  window.addEventListener('mousemove', (e) => {
    if (camera.isDragging) {
      const dx = e.clientX - camera.dragStartX;
      const dy = e.clientY - camera.dragStartY;

      camera.x -= dx / camera.zoom;
      camera.y -= dy / camera.zoom;

      camera.dragStartX = e.clientX;
      camera.dragStartY = e.clientY;
    }
  });

  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const zoomAmount = 0.1;
    if (e.deltaY < 0) {
      camera.zoom = Math.min(3.0, camera.zoom + zoomAmount);
    } else {
      camera.zoom = Math.max(0.5, camera.zoom - zoomAmount);
    }
  });

  canvas.addEventListener('contextmenu', e => e.preventDefault());
}

function render() {
  if (!ctx) return;
  const state = window.getGameState();
  if (!state) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();

  ctx.scale(camera.zoom, camera.zoom);
  ctx.translate(-camera.x, -camera.y);

  if (state.map && state.map.tiles) {
    state.map.tiles.forEach(tile => {
      ctx.fillStyle = terrainColors[tile.terrain] || "#000";
      ctx.fillRect(tile.x * TILE_SIZE, tile.y * TILE_SIZE, TILE_SIZE, TILE_SIZE);

      ctx.strokeStyle = "rgba(0,0,0,0.2)";
      ctx.strokeRect(tile.x * TILE_SIZE, tile.y * TILE_SIZE, TILE_SIZE, TILE_SIZE);

      if (tile.object) {
        if (tile.object.type === "tree") {
          ctx.fillStyle = "#006400";
          ctx.beginPath();
          ctx.arc(tile.x * TILE_SIZE + TILE_SIZE/2, tile.y * TILE_SIZE + TILE_SIZE/2, TILE_SIZE/3, 0, Math.PI * 2);
          ctx.fill();
        } else if (tile.object.type === "rock_chunk") {
          ctx.fillStyle = "#888";
          ctx.fillRect(tile.x * TILE_SIZE + TILE_SIZE/4, tile.y * TILE_SIZE + TILE_SIZE/4, TILE_SIZE/2, TILE_SIZE/2);
        }
      }

      if (state.selectedTile && state.selectedTile.x === tile.x && state.selectedTile.y === tile.y) {
        ctx.strokeStyle = "yellow";
        ctx.lineWidth = 2;
        ctx.strokeRect(tile.x * TILE_SIZE, tile.y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
        ctx.lineWidth = 1;
      }
    });
  }

  if (state.colonists) {
    state.colonists.forEach(col => {
      const cx = col.x * TILE_SIZE + TILE_SIZE/2;
      const cy = col.y * TILE_SIZE + TILE_SIZE/2;

      ctx.fillStyle = "#ffcc99";
      if (state.selectedColonistId === col.id) {
        ctx.fillStyle = "#ffaa00";
        ctx.strokeStyle = "white";
        ctx.beginPath();
        ctx.arc(cx, cy, TILE_SIZE/2 + 2, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(cx, cy, TILE_SIZE/3, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "white";
      ctx.font = "10px monospace";
      ctx.textAlign = "center";
      ctx.fillText(col.name, cx, cy - TILE_SIZE/2);
    });
  }

  ctx.restore();
}

function screenToTileCoords(screenX, screenY) {
  if (!canvas) return null;
  const rect = canvas.getBoundingClientRect();
  const x = screenX - rect.left;
  const y = screenY - rect.top;

  const worldX = (x / camera.zoom) + camera.x;
  const worldY = (y / camera.zoom) + camera.y;

  return {
    x: Math.floor(worldX / TILE_SIZE),
    y: Math.floor(worldY / TILE_SIZE)
  };
}

window.initRenderer = initRenderer;
window.render = render;
window.screenToTileCoords = screenToTileCoords;
