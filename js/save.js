function saveGame() {
  const state = window.getGameState();
  if (!state) return;
  try {
    const data = JSON.stringify(state);
    localStorage.setItem('ashfall_save', data);
    if (window.addLog) window.addLog("Game saved.");
  } catch (e) {
    console.error("Save error:", e);
    if (window.addLog) window.addLog("Failed to save game.");
  }
}

function loadGame() {
  try {
    const data = localStorage.getItem('ashfall_save');
    if (data) {
      const parsed = JSON.parse(data);
      if (window.setGameState) {
        window.setGameState(parsed);
        if (window.addLog) window.addLog("Game loaded.");
      }
    } else {
      if (window.addLog) window.addLog("No save found.");
    }
  } catch (e) {
    console.error("Load error:", e);
    if (window.addLog) window.addLog("Failed to load game.");
  }
}

function deleteSave() {
  localStorage.removeItem('ashfall_save');
  if (window.addLog) window.addLog("Save deleted.");
}

function hasSave() {
  return localStorage.getItem('ashfall_save') !== null;
}

function initSaveUI() {
  document.getElementById('btn-save').addEventListener('click', saveGame);
  document.getElementById('btn-load').addEventListener('click', loadGame);
  document.getElementById('btn-delete').addEventListener('click', deleteSave);
}

window.saveGame = saveGame;
window.loadGame = loadGame;
window.deleteSave = deleteSave;
window.hasSave = hasSave;
window.initSaveUI = initSaveUI;
