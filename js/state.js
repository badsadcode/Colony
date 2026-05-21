let gameState = null;

function createNewGame() {
  gameState = {
    tick: 0,
    day: 1,
    hour: 8,
    speed: 1,
    paused: true,
    resources: {
      wood: 80,
      metal: 50,
      food: 24,
      medicine: 5
    },
    map: {
      width: 60,
      height: 40,
      tiles: []
    },
    colonists: [],
    items: [],
    blueprints: [],
    jobs: [],
    events: [],
    alerts: [],
    selectedTile: null,
    selectedColonistId: null
  };

  // Initialize parts of state that rely on window functions
  if (window.generateMap) window.generateMap();
  if (window.initColonists) window.initColonists();

  return gameState;
}

function getGameState() {
  return gameState;
}

function setGameState(newState) {
  gameState = newState;
}

function updateGame(deltaTime) {
  if (!gameState || gameState.paused) return;

  gameState.tick += gameState.speed;

  if (gameState.tick >= window.BALANCE.TICKS_PER_HOUR) {
    gameState.tick = 0;
    gameState.hour += 1;
    if (gameState.hour >= 24) {
      gameState.hour = 0;
      gameState.day += 1;
    }

    if (window.updateColonistsHour) {
      window.updateColonistsHour();
    }
  }
}

function pauseGame() {
  if (gameState) {
    gameState.paused = true;
  }
}

function setSpeed(speed) {
  if (gameState) {
    gameState.speed = speed;
    if (speed > 0) {
      gameState.paused = false;
    }
  }
}

window.createNewGame = createNewGame;
window.getGameState = getGameState;
window.setGameState = setGameState;
window.updateGame = updateGame;
window.pauseGame = pauseGame;
window.setSpeed = setSpeed;
