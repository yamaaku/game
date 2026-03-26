// src/systems/xp.js
// Simple XP and level system with placeholder stat scaling.

class XPManager {
  constructor(scene) {
    this.scene = scene;
    this.currentXP = 0;
    this.level = 1;
    this.xpToNext = this._calcXPForLevel(this.level + 1);
  }

  addXP(amount) {
    this.currentXP += amount;
    while (this.currentXP >= this.xpToNext) {
      this.currentXP -= this.xpToNext;
      this.level++;
      this.xpToNext = this._calcXPForLevel(this.level + 1);
      this._onLevelUp();
    }
    this._updateHUD();
  }

  _calcXPForLevel(level) {
    // Simple exponential curve: 100 * 1.5^(level-1)
    return Math.floor(100 * Math.pow(1.5, level - 1));
  }

  _onLevelUp() {
    // Increase player stats – placeholder implementation.
    const player = this.scene.player;
    if (player) {
      player.maxHealth += 10;
      player.maxStamina += 5;
      player.health = player.maxHealth;
      player.stamina = player.maxStamina;
    }
    showNotification(`Level ${this.level} reached! Stats increased.`);
  }

  _updateHUD() {
    // Assuming HUD has a method to display XP.
    if (this.scene.hud && typeof this.scene.hud.updateXP === 'function') {
      this.scene.hud.updateXP(this.currentXP, this.xpToNext);
    }
  }
}

if (typeof module !== 'undefined') { module.exports = XPManager; }
