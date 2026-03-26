// main.js — Entry point
const config = {
  type: Phaser.AUTO,
  width: 1280,
  height: 720,
  parent: 'game-container',
  backgroundColor: '#0a0a0f',
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 400 },
      debug: false
    }
  },
  scene: [GameScene, WorldMapScene],
};

// Start Phaser
const phaserGame = new Phaser.Game(config);

// ─── Menu functions (called from HTML) ──────────────────────────────────────

function startGame() {
  document.getElementById('main-menu').style.display = 'none';
  SaveSystem.clear();
  const scene = phaserGame.scene.getScene('GameScene');
  scene.startLevel(0);
}

function loadGameFromMenu() {
  if (!SaveSystem.hasSave()) {
    showNotification('No save data found!');
    return;
  }
  document.getElementById('main-menu').style.display = 'none';
  const scene = phaserGame.scene.getScene('GameScene');
  const levelIndex = scene.loadSave();
  scene.startLevel(levelIndex);
}

function restartLevel() {
  document.getElementById('game-over').style.display = 'none';
  const scene = phaserGame.scene.getScene('GameScene');
  scene.player.health = scene.player.maxHealth;
  scene.player.stamina = scene.player.maxStamina;
  scene.player.dead = false;
  scene.startLevel(scene.currentLevelIndex);
}

function backToMenu() {
  document.getElementById('game-over').style.display = 'none';
  document.getElementById('inventory-panel').style.display = 'none';
  document.getElementById('quest-log').style.display = 'none';
  document.getElementById('level-title').style.display = 'none';
  document.getElementById('main-menu').style.display = 'flex';
  const scene = phaserGame.scene.getScene('GameScene');
  if (scene) {
    scene.gameStarted = false;
    scene.pauseInput = false;
    scene.sceneManager._clearLevel(scene);
    if (scene.weather) scene.weather.clearWeather();
  }
}

function showCredits() {
  const menu = document.getElementById('main-menu');
  menu.innerHTML += `
    <div style="color:#a09070;font-size:13px;margin-top:20px;text-align:center;max-width:400px;line-height:2;">
      <div style="color:#c9a84c;margin-bottom:8px;font-size:16px;">Credits</div>
      Based on the Throne of Glass series by Sarah J. Maas<br>
      Built with Phaser.js 3<br>
      All graphics procedurally generated<br>
      <br>
      <button class="menu-btn" onclick="location.reload()" style="font-size:13px;padding:8px 24px;">Back</button>
    </div>
  `;
}
