// src/engine/worldMapScene.js
// Simple World Map scene allowing fast travel between chapters.
// Uses the configurable 'worldMap' key (default 'M') to open from GameScene.

class WorldMapScene extends Phaser.Scene {
  constructor() {
    super({ key: 'WorldMapScene' });
  }

  init(data) {
    // data can contain the originating GameScene instance if needed.
    this.originScene = data.originScene || null;
  }

  create() {
    const { width, height } = this.scale;
    // Dark translucent overlay
    this.add.rectangle(0, 0, width * 2, height * 2, 0x000000, 0.7).setOrigin(0);

    // Title
    this.add.text(width / 2, 80, 'World Map', {
      fontFamily: 'Georgia',
      fontSize: '48px',
      color: '#c9a84c'
    }).setOrigin(0.5);

    // Define regions and their corresponding starting level index.
    const regions = [
      { name: 'Endovier Mines', level: 0 },
      { name: 'Caravan Roads', level: 3 },
      { name: 'Oakwald Forest', level: 6 },
      { name: 'Rifthold City', level: 9 },
      { name: 'Glass Castle', level: 15 }
    ];

    const startY = 180;
    const spacing = 70;
    regions.forEach((region, idx) => {
      const txt = this.add.text(width / 2, startY + idx * spacing, region.name, {
        fontFamily: 'Georgia',
        fontSize: '28px',
        color: '#e8d5a3'
      }).setOrigin(0.5).setInteractive({ useHandCursor: true });

      txt.on('pointerdown', () => {
        // Return to GameScene and start the selected level.
        const gameScene = this.scene.get('GameScene');
        gameScene.startLevel(region.level);
        this.scene.stop();
        this.scene.resume('GameScene');
      });
    });

    // Close map on ESC or worldMap key.
    const cfg = (window && window.controlConfig) ? window.controlConfig : {};
    const escKey = cfg.pause || 'ESC';
    const worldMapKey = cfg.worldMap || 'M';
    this.input.keyboard.on('keydown', (e) => {
      if (e.code === 'Escape' && escKey.toUpperCase() === 'ESC') {
        this.closeMap();
      } else if (e.key.toUpperCase() === worldMapKey.toUpperCase()) {
        this.closeMap();
      }
    });
  }

  closeMap() {
    this.scene.stop();
    this.scene.resume('GameScene');
  }
}

// Export for inclusion via script tag.
if (typeof module !== 'undefined') {
  module.exports = WorldMapScene;
}
