let lastTime = 0;

function gameLoop(timestamp) {
  if (!lastTime) lastTime = timestamp;
  const deltaTime = timestamp - lastTime;

  window.updateGame(deltaTime);

  if (window.render) window.render();

  if (window.updateUI) window.updateUI();

  lastTime = timestamp;
  requestAnimationFrame(gameLoop);
}

function init() {
  console.log("Ashfall Colony initialized.");

  window.createNewGame();

  if (window.initRenderer) window.initRenderer();
  if (window.initUI) window.initUI();
  if (window.initSaveUI) window.initSaveUI();

  if (window.addLog) window.addLog("Ashfall Colony initialized.");

  requestAnimationFrame(gameLoop);
}

window.addEventListener('load', init);
