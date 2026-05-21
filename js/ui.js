function initUI() {
  const canvas = document.getElementById('game-canvas');
  if (canvas) {
    canvas.addEventListener('mousedown', handleCanvasClick);
  }

  document.getElementById('btn-pause').addEventListener('click', () => {
    window.pauseGame();
    addLog("Game Paused");
  });
  document.getElementById('btn-speed-1').addEventListener('click', () => {
    window.setSpeed(1);
    addLog("Speed set to 1x");
  });
  document.getElementById('btn-speed-2').addEventListener('click', () => {
    window.setSpeed(2);
    addLog("Speed set to 2x");
  });
  document.getElementById('btn-speed-3').addEventListener('click', () => {
    window.setSpeed(3);
    addLog("Speed set to 3x");
  });
}

function handleCanvasClick(e) {
  if (e.button !== 0) return;

  if (!window.screenToTileCoords) return;
  const coords = window.screenToTileCoords(e.clientX, e.clientY);
  if (!coords) return;

  const state = window.getGameState();
  if (!state) return;

  let clickedColonist = null;
  for (let col of state.colonists) {
    if (col.x === coords.x && col.y === coords.y) {
      clickedColonist = col;
      break;
    }
  }

  if (clickedColonist) {
    state.selectedColonistId = clickedColonist.id;
    state.selectedTile = null;
  } else {
    state.selectedColonistId = null;
    const tile = window.getTile(coords.x, coords.y);
    state.selectedTile = tile || null;
  }
}

function updateUI() {
  const state = window.getGameState();
  if (!state) return;

  const timeDisplay = document.getElementById('time-display');
  const h = state.hour.toString().padStart(2, '0');
  timeDisplay.innerText = `Day ${state.day}, ${h}:00`;

  document.getElementById('res-wood').innerText = state.resources.wood;
  document.getElementById('res-metal').innerText = state.resources.metal;
  document.getElementById('res-food').innerText = state.resources.food;
  document.getElementById('res-medicine').innerText = state.resources.medicine;

  document.getElementById('btn-pause').className = state.paused ? 'active' : '';
  document.getElementById('btn-speed-1').className = (!state.paused && state.speed === 1) ? 'active' : '';
  document.getElementById('btn-speed-2').className = (!state.paused && state.speed === 2) ? 'active' : '';
  document.getElementById('btn-speed-3').className = (!state.paused && state.speed === 3) ? 'active' : '';

  const detailPanel = document.getElementById('detail-panel');
  if (state.selectedColonistId) {
    const col = state.colonists.find(c => c.id === state.selectedColonistId);
    if (col) {
      detailPanel.innerHTML = `
        <h4>${col.name}</h4>
        <p>Health: ${col.health}%</p>
        <p>Hunger: ${Math.floor(col.hunger)}%</p>
        <p>Rest: ${Math.floor(col.rest)}%</p>
        <p>Mood: ${Math.floor(col.mood)}%</p>
        <p>Job: ${col.currentJob}</p>
        <h5>Skills</h5>
        <ul>
          <li>Const: ${col.skills.construction}</li>
          <li>Med: ${col.skills.medicine}</li>
          <li>Plants: ${col.skills.plants}</li>
          <li>Combat: ${col.skills.combat}</li>
        </ul>
        <h5>Traits</h5>
        <p>${col.traits.join(', ')}</p>
      `;
    }
  } else if (state.selectedTile) {
    const t = state.selectedTile;
    const objStr = t.object ? t.object.name : 'None';
    detailPanel.innerHTML = `
      <h4>Tile Info</h4>
      <p>X: ${t.x}, Y: ${t.y}</p>
      <p>Terrain: ${t.terrain}</p>
      <p>Object: ${objStr}</p>
      <p>Walkable: ${t.walkable}</p>
    `;
  } else {
    detailPanel.innerHTML = "Select a tile or colonist.";
  }
}

function addLog(msg) {
  const container = document.getElementById('log-messages');
  if (!container) return;
  const state = window.getGameState();
  const timeStr = state ? `[D${state.day} ${state.hour.toString().padStart(2,'0')}:00] ` : '';

  const div = document.createElement('div');
  div.innerText = timeStr + msg;
  container.appendChild(div);

  container.parentElement.scrollTop = container.parentElement.scrollHeight;
}

window.initUI = initUI;
window.updateUI = updateUI;
window.addLog = addLog;
