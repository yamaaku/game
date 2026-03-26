// engine/sceneManager.js
class SceneManager {
  constructor(game) {
    this.game = game;
    this.currentLevel = null;
    this.platforms = [];
    this.walls = [];
    this.enemies = [];
    this.npcs = [];
    this.items = [];
    this.decorations = [];
    this.exit = null;
    this.background = null;
    this.levelGraphics = null;
  }

  loadLevel(levelData, scene) {
    this._clearLevel(scene);
    this.currentLevel = levelData;

    // Background gradient
    this._drawBackground(scene, levelData);

    // Platforms and walls (physics static group)
    this.platformGroup = scene.physics.add.staticGroup();
    this.wallGroup = scene.physics.add.staticGroup();

    levelData.platforms.forEach(p => {
      const rect = scene.add.rectangle(p.x + p.w/2, p.y + p.h/2, p.w, p.h, levelData.groundColor || 0x3a3040);
      // Add edge highlight
      const edge = scene.add.graphics();
      edge.lineStyle(2, 0xffffff, 0.15);
      edge.strokeRect(p.x, p.y, p.w, p.h);
      this.decorations.push(edge);
      scene.physics.add.existing(rect, true);
      this.platforms.push(rect);
      this.platformGroup.add(rect);
      this.decorations.push(rect);
    });

    levelData.walls.forEach(w => {
      const rect = scene.add.rectangle(w.x + w.w/2, w.y + w.h/2, w.w, w.h, 0x1a1a2a);
      scene.physics.add.existing(rect, true);
      this.walls.push(rect);
      this.wallGroup.add(rect);
      this.decorations.push(rect);
    });

    // Decorative elements
    this._addDecorations(scene, levelData);

    // Exit marker
    this._createExit(scene, levelData);

    // Enemies
    levelData.enemies.forEach(e => {
      const enemy = new Enemy(scene, e.x, e.y, e.type);
      this.enemies.push(enemy);
    });

    // NPCs
    levelData.npcs.forEach(n => {
      const npc = new NPC(scene, n.x, n.y, n.type);
      this.npcs.push(npc);
    });

    // Items
    levelData.items.forEach(it => {
      const item = this._createItem(scene, it.x, it.y, it.id);
      this.items.push(item);
    });

    // Camera bounds
    scene.cameras.main.setBounds(0, 0, levelData.width, levelData.height);
    scene.physics.world.setBounds(0, 0, levelData.width, levelData.height);
  }

  _drawBackground(scene, levelData) {
    const W = levelData.width, H = levelData.height;
    const bg = scene.add.graphics();

    // Sky/cave gradient using multiple rects
    const c = levelData.bgColor;
    const r = (c >> 16) & 0xff, g = (c >> 8) & 0xff, b = c & 0xff;
    for (let i = 0; i < 8; i++) {
      const ratio = i / 8;
      const cr = Math.floor(r * (1 - ratio * 0.5));
      const cg = Math.floor(g * (1 - ratio * 0.5));
      const cb = Math.floor(b * (1 - ratio * 0.5));
      const color = (cr << 16) | (cg << 8) | cb;
      bg.fillStyle(color, 1);
      bg.fillRect(0, H/8 * i, W, H/8 + 1);
    }

    // Stars/particles for ambiance
    bg.fillStyle(0xffffff, 0.3);
    for (let i = 0; i < 60; i++) {
      const sx = Phaser.Math.Between(0, W);
      const sy = Phaser.Math.Between(0, H * 0.6);
      bg.fillCircle(sx, sy, Phaser.Math.FloatBetween(0.5, 2));
    }

    bg.setDepth(0);
    this.decorations.push(bg);
  }

  _addDecorations(scene, levelData) {
    const W = levelData.width;
    // Add some background pillars/trees etc.
    const count = Math.floor(W / 400);
    for (let i = 0; i < count; i++) {
      const x = 200 + i * 400 + Phaser.Math.Between(-50, 50);
      const g = scene.add.graphics();
      // Pillar or tree depending on area
      if (levelData.areaName.includes('Forest') || levelData.areaName.includes('Glade')) {
        // Tree
        g.fillStyle(0x2a1a0a, 1);
        g.fillRect(x - 6, 400, 12, 280);
        g.fillStyle(0x1a3a1a, 0.8);
        g.fillTriangle(x, 260, x-40, 440, x+40, 440);
        g.fillTriangle(x, 300, x-50, 500, x+50, 500);
      } else {
        // Stone pillar
        g.fillStyle(0x2a2a3a, 0.7);
        g.fillRect(x - 12, 300, 24, 380);
        g.fillStyle(0x3a3a4a, 0.5);
        g.fillRect(x - 16, 296, 32, 12);
      }
      g.setDepth(1);
      this.decorations.push(g);
    }
  }

  _createExit(scene, levelData) {
    const ex = levelData.exitX, ey = levelData.exitY;
    const exitGfx = scene.add.graphics();
    exitGfx.fillStyle(0x44ff88, 0.3);
    exitGfx.fillRect(ex - 20, ey - 60, 40, 60);
    exitGfx.lineStyle(2, 0x44ff88, 0.8);
    exitGfx.strokeRect(ex - 20, ey - 60, 40, 60);
    exitGfx.setDepth(5);

    // Pulsing label
    const label = scene.add.text(ex, ey - 70, '▲ EXIT', {
      fontSize: '12px', color: '#44ff88', fontFamily: 'Georgia'
    }).setOrigin(0.5).setDepth(6);

    scene.tweens.add({ targets: label, alpha: 0.3, duration: 800, yoyo: true, repeat: -1 });

    this.exit = { x: ex, y: ey, w: 40, h: 60, gfx: exitGfx, label };
    this.decorations.push(exitGfx, label);
  }

  _createItem(scene, x, y, id) {
    const def = ITEMS[id];
    if (!def) return null;
    const container = scene.add.container(x, y);

    const bg = scene.add.graphics();
    bg.fillStyle(0x8b6914, 0.4);
    bg.fillCircle(0, 0, 16);
    bg.lineStyle(1, 0xc9a84c, 0.8);
    bg.strokeCircle(0, 0, 16);

    const label = scene.add.text(0, 0, def.emoji, { fontSize: '18px' }).setOrigin(0.5);
    container.add([bg, label]);
    container.setDepth(6);

    scene.tweens.add({ targets: container, y: y - 8, duration: 1000, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

    scene.physics.world.enable(container);
    const body = container.body;
    body.setSize(32, 32);
    body.setAllowGravity(false);

    return { container, id, collected: false };
  }

  checkItemCollision(player) {
    const px = player.container.x, py = player.container.y;
    this.items.forEach(item => {
      if (!item || item.collected) return;
      const dist = Phaser.Math.Distance.Between(px, py, item.container.x, item.container.y);
      if (dist < 35) {
        player.inventory.addItem(item.id);
        item.collected = true;
        item.container.destroy();
      }
    });
  }

  checkExitCollision(player) {
    if (!this.exit) return false;
    const px = player.container.x, py = player.container.y;
    const ex = this.exit.x, ey = this.exit.y;
    return Math.abs(px - ex) < 40 && Math.abs(py - ey) < 80;
  }

  checkEnemiesDefeated() {
    return this.enemies.every(e => e.dead);
  }

  _clearLevel(scene) {
    this.decorations.forEach(d => { if (d?.active) d.destroy(); });
    this.enemies.forEach(e => e.destroy?.());
    this.npcs.forEach(n => n.destroy?.());
    this.items.forEach(i => { if (i?.container?.active) i.container.destroy(); });
    this.decorations = []; this.enemies = []; this.npcs = []; this.items = [];
    this.platforms = []; this.walls = []; this.exit = null;
  }

  update(player, delta, keys) {
    this.enemies.forEach(e => { if (!e.dead) e.update(player, delta); });
    this.npcs.forEach(n => n.update(player, delta, keys));
    this.checkItemCollision(player);
  }

  addColliders(scene, playerContainer) {
    if (this.platformGroup) {
      scene.physics.add.collider(playerContainer, this.platformGroup);
      this.enemies.forEach(e => scene.physics.add.collider(e.container, this.platformGroup));
      this.npcs.forEach(n => scene.physics.add.collider(n.container, this.platformGroup));
    }
    if (this.wallGroup) {
      scene.physics.add.collider(playerContainer, this.wallGroup);
      this.enemies.forEach(e => scene.physics.add.collider(e.container, this.wallGroup));
    }
  }
}
