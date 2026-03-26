// engine/game.js
class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  preload() {
    // All graphics are drawn procedurally — nothing to load
  }

  create() {
    this.pauseInput = false;
    this.currentLevelIndex = 0;
    this.levelComplete = false;
    this.levelCompleteTimer = 0;
    this.gameStarted = false;

    // Expose game globally for UI callbacks
    window.game = this;

    // Init systems
    this.dialogue = new DialogueSystem();
    this.quests   = new QuestSystem();
    this.hud      = new HUD();
    this.sceneManager = new SceneManager(this);

    // Init player
    this.player = new Player(this, 80, 600);

    // Keys
    // Input handling – use configurable key mapping
    this.cursors = this.input.keyboard.createCursorKeys();
    // Ensure control config is loaded (fallback to defaults if missing)
    const cfg = (window && window.controlConfig) ? window.controlConfig : {
      moveLeft: 'A', moveRight: 'D', moveUp: 'W', moveDown: 'S',
      interact: 'E', inventory: 'I', dodge: 'Q', heal: 'H', heavyAttack: 'F', pause: 'ESC'
    };
    // Helper to convert a key name (e.g., 'A') to Phaser keycode
    const toKey = (k) => Phaser.Input.Keyboard.KeyCodes[k];
    this.keys = this.input.keyboard.addKeys({
      a: toKey(cfg.moveLeft),
      d: toKey(cfg.moveRight),
      w: toKey(cfg.moveUp),
      s: toKey(cfg.moveDown),
      e: toKey(cfg.interact),
      i: toKey(cfg.inventory),
      q: toKey(cfg.dodge),
      h: toKey(cfg.heal),
      shift: Phaser.Input.Keyboard.KeyCodes.SHIFT,
      ctrl: Phaser.Input.Keyboard.KeyCodes.CTRL,
      f: toKey(cfg.heavyAttack),
      esc: toKey(cfg.pause),
    });

    // Mouse attack
    this.input.on('pointerdown', (ptr) => {
      if (this.pauseInput || this.dialogue.isActive()) return;
      if (ptr.button === 0) this._handleAttack(false);
      if (ptr.button === 2) this._handleAttack(true);
    });
    this.input.mouse?.disableContextMenu();

    // Keyboard shortcuts
    this.input.keyboard.on('keydown-I', () => this.toggleInventory());
    this.input.keyboard.on('keydown-TAB', (e) => { e.preventDefault(); this.toggleQuestLog(); });
    this.input.keyboard.on('keydown-H', () => this._quickHeal());
    this.input.keyboard.on('keydown-F', () => this._quickHeal()); // alternate
    this.input.keyboard.on('keydown-ESC', () => { this.closeInventory(); this.closeQuestLog(); });
    // New shortcut: open World Map (configurable)
    const worldMapCfg = (window && window.controlConfig) ? window.controlConfig : {};
    const worldMapKey = worldMapCfg.worldMap || 'M'; // default 'M'
    this.input.keyboard.on('keydown', (e) => {
      if (e.code === `Key${worldMapKey.toUpperCase()}`) {
        // Launch world map scene and pause the game scene
        this.scene.launch('WorldMapScene', { originScene: this });
        this.scene.pause('GameScene');
      }
    });

    // Camera
    this.cameras.main.startFollow(this.player.container, true, 0.1, 0.1);
    this.cameras.main.setZoom(1.0);

    // Weather
    this.weather = null;
  }

  startLevel(index) {
    this.currentLevelIndex = index;
    const levelData = LEVELS[index];
    if (!levelData) { this._showVictory(); return; }

    this.levelComplete = false;
    this.sceneManager.loadLevel(levelData, this);

    // Weather
    if (this.weather) this.weather.clearWeather();
    this.weather = new WeatherSystem(this);
    this.weather.setWeather(levelData.weather || 'clear');
    this.hud.setWeather(levelData.weather || 'clear');
    this.hud.setArea(levelData.areaName || '');

    // Add colliders
    this.sceneManager.addColliders(this, this.player.container);

    // Reset player position
    this.player.container.x = 80;
    this.player.container.y = 580;
    this.player.physBody.reset(80, 580);
    this.player.dead = false;
    this.player.body_gfx.setAlpha(1);

    // Heal player between levels (partial)
    this.player.health = Math.min(this.player.maxHealth, this.player.health + 30);
    this.player.stamina = this.player.maxStamina;

    // Level title splash
    this._showLevelTitle(levelData);

    // Start quests
    if (levelData.startQuests) levelData.startQuests.forEach(q => this.quests.startQuest(q));
    if (levelData.onStart) levelData.onStart(this);

    // Dialogue on start
    if (levelData.dialogueOnStart) {
      this.time.delayedCall(1200, () => {
        if (this.dialogue) this.dialogue.start(levelData.dialogueOnStart);
      });
    }

    // Save
    this._autoSave();
    this.gameStarted = true;
  }

  update(time, delta) {
    if (!this.gameStarted || this.pauseInput) {
      if (this.player) this.player._drawPlayer();
      return;
    }
    if (this.player.dead) return;

    // Player update
    this.player.update(this.cursors, this.keys, delta);

    // Scene update (enemies, npcs, items)
    this.sceneManager.update(this.player, delta, this.keys);

    // Weather
    if (this.weather) this.weather.update();

    // Check enemy hits
    this._checkCombatHits();

    // Check level exit
    if (!this.levelComplete && this.sceneManager.checkExitCollision(this.player)) {
      this._levelComplete();
    }
  }

  _handleAttack(heavy) {
    if (this.player.dead) return;
    let attacked;
    if (heavy) attacked = this.player.heavyAttack();
    else attacked = this.player.attack();
    if (!attacked) return;

    // Check for enemy hits
    this.time.delayedCall(50, () => this._checkCombatHits(true));
  }

  _checkCombatHits(forced = false) {
    if (!this.player.isAttacking && !forced) return;
    const attackBox = this.player.getAttackBox();
    const ax = attackBox.x, ay = attackBox.y;

    this.sceneManager.enemies.forEach(enemy => {
      if (enemy.dead) return;
      const dist = Phaser.Math.Distance.Between(ax, ay, enemy.container.x, enemy.container.y);
      if (dist < 65) {
        const dmg = CombatSystem.attack(this.player, enemy);
        enemy.takeDamage(dmg);
        this._showDamageNumber(enemy.container.x, enemy.container.y - 30, dmg);
      }
    });
  }

  _showDamageNumber(x, y, dmg) {
    const color = dmg > 25 ? '#ff4444' : dmg > 15 ? '#ff8844' : '#ffcc44';
    const txt = this.add.text(x, y, `-${dmg}`, {
      fontSize: '16px', color, fontFamily: 'Georgia', fontStyle: 'bold'
    }).setDepth(20).setOrigin(0.5);
    this.tweens.add({
      targets: txt, y: y - 50, alpha: 0, duration: 900,
      onComplete: () => txt.destroy()
    });
  }

  _levelComplete() {
    if (this.levelComplete) return;
    this.levelComplete = true;

    const levelData = LEVELS[this.currentLevelIndex];

    // Show completion
    const cx = this.cameras.main.scrollX + 640;
    const cy = this.cameras.main.scrollY + 200;
    const txt = this.add.text(cx, cy, 'LEVEL COMPLETE', {
      fontSize: '36px', color: '#c9a84c', fontFamily: 'Georgia',
      backgroundColor: '#00000088', padding: { x: 20, y: 12 }
    }).setOrigin(0.5).setDepth(50).setScrollFactor(0);

    this.tweens.add({ targets: txt, alpha: 0, duration: 2000, delay: 1500, onComplete: () => txt.destroy() });

    // Camera flash
    this.cameras.main.flash(400, 200, 180, 100);

    // Check if boss level
    if (levelData?.isBossLevel) {
      const bossAlive = this.sceneManager.enemies.some(e => e.stats?.isBoss && !e.dead);
      if (bossAlive) {
        showNotification('Defeat the boss first!');
        this.levelComplete = false;
        return;
      }
    }

    this._autoSave();

    this.time.delayedCall(2500, () => {
      const nextIndex = this.currentLevelIndex + 1;
      if (nextIndex >= LEVELS.length) {
        this._showVictory();
      } else {
        this.startLevel(nextIndex);
      }
    });
  }

  _showLevelTitle(levelData) {
    const el = document.getElementById('level-title');
    document.getElementById('level-act').textContent = levelData.act || '';
    document.getElementById('level-name').textContent = levelData.name || '';
    el.style.display = 'block';
    el.style.opacity = '1';
    setTimeout(() => {
      el.style.transition = 'opacity 1s';
      el.style.opacity = '0';
      setTimeout(() => { el.style.display = 'none'; el.style.transition = ''; }, 1100);
    }, 2500);
  }

  _showVictory() {
    const el = document.getElementById('level-title');
    document.getElementById('level-act').textContent = '🏆 Congratulations';
    document.getElementById('level-name').textContent = 'Celaena is Champion!';
    el.style.display = 'block';
    el.style.opacity = '1';
    this.pauseInput = true;
    setTimeout(() => {
      el.insertAdjacentHTML('beforeend', `
        <div style="margin-top:30px;">
          <button class="menu-btn" onclick="backToMenu()">Main Menu</button>
        </div>
      `);
    }, 2000);
  }

  playerDied() {
    this.cameras.main.shake(300, 0.02);
    this.cameras.main.fade(1000, 80, 0, 0);
    this.time.delayedCall(1200, () => {
      document.getElementById('game-over').style.display = 'flex';
    });
  }

  _autoSave() {
    SaveSystem.save({
      level: this.currentLevelIndex,
      player: this.player.serialize(),
      quests: this.quests.serialize(),
    });
  }

  loadSave() {
    const data = SaveSystem.load();
    if (!data) return false;
    this.player.deserialize(data.player);
    this.quests.deserialize(data.quests);
    return data.level || 0;
  }

  _quickHeal() {
    const items = this.player.inventory.items;
    const potion = items.find(i => i.id === 'health_potion');
    if (potion) {
      this.player.inventory.use('health_potion', this.player);
    } else {
      showNotification('No health potions!');
    }
  }

  triggerMerchantQuest() {
    this.quests.completeObjective('merchant_debt', 'help_merchant');
  }

  toggleInventory() {
    const panel = document.getElementById('inventory-panel');
    const visible = panel.style.display === 'block';
    if (visible) { this.closeInventory(); }
    else {
      panel.style.display = 'block';
      this.pauseInput = true;
      this.renderInventory();
    }
  }

  closeInventory() {
    document.getElementById('inventory-panel').style.display = 'none';
    if (!this.dialogue.isActive()) this.pauseInput = false;
  }

  toggleQuestLog() {
    const log = document.getElementById('quest-log');
    const visible = log.style.display === 'block';
    if (visible) { this.closeQuestLog(); }
    else {
      log.style.display = 'block';
      this.pauseInput = true;
      this.renderQuestLog();
    }
  }

  closeQuestLog() {
    document.getElementById('quest-log').style.display = 'none';
    if (!this.dialogue.isActive()) this.pauseInput = false;
  }

  renderInventory() {
    const inv = this.player.inventory;
    const renderSlots = (containerId, items, type) => {
      const el = document.getElementById(containerId);
      if (!el) return;
      el.innerHTML = '';
      items.forEach(item => {
        const slot = document.createElement('div');
        slot.className = 'inv-slot';
        const isEquipped = (type === 'weapon' && inv.equippedWeapon?.id === item.id)
                        || (type === 'armor'  && inv.equippedArmor?.id  === item.id);
        if (isEquipped) slot.classList.add('equipped');
        slot.innerHTML = item.emoji || '?';
        if (item.qty > 1) slot.innerHTML += `<span class="item-count">${item.qty}</span>`;
        slot.title = `${item.name}: ${item.description}`;
        slot.addEventListener('click', () => {
          if (type === 'weapon' || type === 'armor') inv.equip(item.id);
          else inv.use(item.id, this.player);
        });
        el.appendChild(slot);
      });
      // Add empty slots up to 6
      const empty = 6 - items.length;
      for (let i = 0; i < Math.max(0, empty); i++) {
        const slot = document.createElement('div');
        slot.className = 'inv-slot';
        el.appendChild(slot);
      }
    };
    renderSlots('inv-weapons', inv.weapons, 'weapon');
    renderSlots('inv-armor', inv.armor, 'armor');
    renderSlots('inv-items', [...inv.items, ...inv.questItems], 'item');
  }

  renderQuestLog() {
    const list = document.getElementById('quest-list');
    if (!list) return;
    list.innerHTML = '';
    const allQuests = [...Object.values(this.quests.active), ...Object.values(this.quests.completed)];
    if (allQuests.length === 0) {
      list.innerHTML = '<div style="color:#6a5a3a;font-size:13px;text-align:center;">No active quests</div>';
      return;
    }
    allQuests.forEach(q => {
      const done = this.quests.isQuestComplete(q.id);
      const div = document.createElement('div');
      div.className = 'quest-item';
      div.innerHTML = `<div class="quest-name ${done ? 'quest-done' : ''}">${done ? '✓ ' : ''}${q.name} <span style="color:#6a5a3a;font-size:11px;">(${q.act})</span></div>`;
      q.objectives.forEach(obj => {
        const p = document.createElement('div');
        p.className = 'quest-obj';
        p.style.color = obj.done ? '#4a8a4a' : '#a09070';
        p.textContent = (obj.done ? '✓ ' : '○ ') + obj.text;
        div.appendChild(p);
      });
      list.appendChild(div);
    });
  }
}
