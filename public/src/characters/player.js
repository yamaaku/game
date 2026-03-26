// characters/player.js
class Player {
  constructor(scene, x, y) {
    this.scene = scene;
    this.maxHealth = 100;
    this.maxStamina = 100;
    this.health = 100;
    this.stamina = 100;
    this.stats = { strength: 20, agility: 30, stealth: 40, defense: 10, level: 1, xp: 0, xpNext: 100 };
    this.inventory = new Inventory();
    this.isAttacking = false;
    this.isStealthed = false;
    this.isDodging = false;
    this.isTakingHit = false;
    this.attackCooldown = 0;
    this.dodgeCooldown = 0;
    this.staminaRegen = 0;
    this.invincible = false;
    this.dead = false;
    this.facingRight = true;
    this.onGround = false;
    this.speed = 220;

    // Create graphics-based sprite
    this.container = scene.add.container(x, y);
    this.body_gfx = scene.add.graphics();
    this._drawPlayer();
    this.container.add(this.body_gfx);
    this.container.setDepth(10);

    // Physics body
    scene.physics.world.enable(this.container);
    this.physBody = this.container.body;
    this.physBody.setSize(28, 48);
    this.physBody.setGravityY(500);
    this.physBody.setCollideWorldBounds(true);

    // Attack hitbox (invisible)
    this.attackBox = scene.add.rectangle(x, y, 50, 40, 0xff0000, 0);
    scene.physics.world.enable(this.attackBox, Phaser.Physics.Arcade.STATIC_BODY);

    // Name label
    this.nameLabel = scene.add.text(0, -40, 'Celaena', {
      fontSize: '11px', color: '#c9a84c', fontFamily: 'Georgia'
    }).setOrigin(0.5).setDepth(11);
    this.container.add(this.nameLabel);

    // Stamina regen timer
    this.staminaTimer = scene.time.addEvent({ delay: 100, loop: true, callback: this._regenStamina, callbackScope: this });
  }

  _drawPlayer(state = 'idle') {
    const g = this.body_gfx;
    g.clear();
    // Base colors
    const skinColor = 0xc8956c;
    const hairColor = 0x2a1a00;
    const clothColor = this.isStealthed ? 0x1a1a2a : 0x2a1a3a;
    const weaponColor = 0xa0a0b0;
    const alpha = this.isStealthed ? 0.6 : 1.0;
    g.setAlpha(alpha);

    // Legs
    g.fillStyle(clothColor, 1);
    g.fillRect(-10, 12, 8, 22);
    g.fillRect(2, 12, 8, 22);
    // Boots
    g.fillStyle(0x3a2a10, 1);
    g.fillRect(-11, 28, 10, 8);
    g.fillRect(1, 28, 10, 8);
    // Body
    g.fillStyle(clothColor, 1);
    g.fillRect(-12, -8, 24, 22);
    // Belt
    g.fillStyle(0x5a3a10, 1);
    g.fillRect(-12, 10, 24, 4);
    // Arms
    g.fillStyle(skinColor, 1);
    g.fillRect(-18, -6, 8, 18);
    g.fillRect(10, -6, 8, 18);
    // Head
    g.fillStyle(skinColor, 1);
    g.fillCircle(0, -18, 12);
    // Hair
    g.fillStyle(hairColor, 1);
    g.fillRect(-12, -28, 24, 14);
    g.fillCircle(0, -26, 12);
    g.fillRect(10, -20, 4, 20); // side hair
    // Eyes
    g.fillStyle(0x2255aa, 1);
    g.fillCircle(this.facingRight ? 4 : -4, -18, 3);
    g.fillStyle(0x000000, 1);
    g.fillCircle(this.facingRight ? 5 : -5, -18, 1.5);
    // Weapon (dagger)
    if (this.facingRight) {
      g.fillStyle(weaponColor, 1);
      g.fillRect(18, -2, 4, 18);
      g.fillStyle(0x8b6914, 1);
      g.fillRect(16, 6, 8, 3);
    } else {
      g.fillStyle(weaponColor, 1);
      g.fillRect(-22, -2, 4, 18);
      g.fillStyle(0x8b6914, 1);
      g.fillRect(-24, 6, 8, 3);
    }
    // Attack flash
    if (this.isAttacking) {
      g.lineStyle(2, 0xffdd00, 0.7);
      if (this.facingRight) {
        g.strokeRect(10, -10, 40, 30);
      } else {
        g.strokeRect(-50, -10, 40, 30);
      }
    }
    // Stealth cloak
    if (this.isStealthed) {
      g.fillStyle(0x223366, 0.3);
      g.fillEllipse(0, 0, 40, 60);
    }
  }

  update(cursors, keys, delta) {
    if (this.dead) return;
    const pb = this.physBody;
    const speedMod = window.game?.weather?.getSpeedMod() || 1.0;

    // Cooldowns
    if (this.attackCooldown > 0) this.attackCooldown -= delta;
    if (this.dodgeCooldown > 0)  this.dodgeCooldown  -= delta;

    // Flip
    this.onGround = pb.blocked.down;

    if (window.game?.pauseInput || window.game?.dialogue?.isActive()) {
      pb.setVelocityX(0);
      this._drawPlayer();
      this._updateHUD();
      return;
    }

    let vx = 0;
    const running = keys.shift?.isDown;
    const moveSpeed = this.speed * speedMod * (running ? 1.6 : 1.0);

    if (cursors.left.isDown || keys.a?.isDown) {
      vx = -moveSpeed;
      this.facingRight = false;
      this.isStealthed = false;
    } else if (cursors.right.isDown || keys.d?.isDown) {
      vx = moveSpeed;
      this.facingRight = true;
      this.isStealthed = false;
    }

    pb.setVelocityX(vx);

    // Jumping
    if ((cursors.up.isDown || keys.w?.isDown || cursors.space?.isDown) && this.onGround) {
      pb.setVelocityY(-520);
      this.stamina = Math.max(0, this.stamina - 8);
    }

    // Stealth
    if (Phaser.Input.Keyboard.JustDown(keys.ctrl || { isDown: false })) {
      this.toggleStealth();
    }

    // Dodge
    if (Phaser.Input.Keyboard.JustDown(keys.q || { isDown: false }) && this.dodgeCooldown <= 0 && this.stamina >= 20) {
      this._dodge();
    }

    // Container follows physics
    this._drawPlayer(vx !== 0 ? 'run' : 'idle');
    this._updateHUD();
    this._updateAttackBox();
  }

  _dodge() {
    const dir = this.facingRight ? 1 : -1;
    this.physBody.setVelocityX(dir * 500);
    this.stamina -= 20;
    this.dodgeCooldown = 800;
    this.isDodging = true;
    this.invincible = true;
    this.scene.time.delayedCall(300, () => {
      this.isDodging = false;
      this.invincible = false;
    });
  }

  attack() {
    if (this.attackCooldown > 0 || this.dead) return false;
    this.isAttacking = true;
    this.attackCooldown = 500;
    this.stamina = Math.max(0, this.stamina - 10);
    this._updateAttackBox();
    this.scene.time.delayedCall(250, () => { this.isAttacking = false; this._drawPlayer(); });
    return true;
  }

  heavyAttack() {
    if (this.attackCooldown > 0 || this.stamina < 25 || this.dead) return false;
    this.isAttacking = true;
    this.attackCooldown = 900;
    this.stamina = Math.max(0, this.stamina - 25);
    this.stats.strength += 5; // temp boost
    this._updateAttackBox();
    this.scene.time.delayedCall(500, () => {
      this.isAttacking = false;
      this.stats.strength -= 5;
      this._drawPlayer();
    });
    return true;
  }

  toggleStealth() {
    if (this.stamina < 15) return;
    this.isStealthed = !this.isStealthed;
    if (this.isStealthed) this.stamina -= 15;
  }

  takeDamage(dmg) {
    if (this.invincible || this.dead) return;
    const actual = Math.max(1, dmg);
    this.health = Math.max(0, this.health - actual);
    this.invincible = true;
    this.isTakingHit = true;
    // Flash red
    this.body_gfx.setTint(0xff4444);
    this.scene.time.delayedCall(150, () => this.body_gfx.clearTint());
    this.scene.time.delayedCall(500, () => {
      this.invincible = false;
      this.isTakingHit = false;
    });
    if (this.health <= 0) this._die();
  }

  heal(amount) {
    this.health = Math.min(this.maxHealth, this.health + amount);
  }

  gainXP(amount) {
    this.stats.xp += amount;
    if (this.stats.xp >= this.stats.xpNext) {
      this._levelUp();
    }
  }

  _levelUp() {
    this.stats.level++;
    this.stats.xp -= this.stats.xpNext;
    this.stats.xpNext = Math.floor(this.stats.xpNext * 1.5);
    this.maxHealth += 15;
    this.maxStamina += 10;
    this.health = this.maxHealth;
    this.stamina = this.maxStamina;
    this.stats.strength += 3;
    this.stats.agility += 2;
    this.stats.stealth += 2;
    this.stats.defense += 1;
    showNotification(`Level Up! Now level ${this.stats.level}`);
  }

  _die() {
    this.dead = true;
    this.body_gfx.setAlpha(0.4);
    if (window.game) window.game.playerDied();
  }

  _regenStamina() {
    if (!this.dead && this.stamina < this.maxStamina && !this.isStealthed) {
      this.stamina = Math.min(this.maxStamina, this.stamina + 3);
    }
  }

  _updateAttackBox() {
    const cx = this.container.x;
    const cy = this.container.y;
    const offset = this.facingRight ? 35 : -35;
    this.attackBox.x = cx + offset;
    this.attackBox.y = cy;
    this.attackBox.body.reset(cx + offset, cy);
  }

  _updateHUD() {
    if (window.game) window.game.hud.update(this);
  }

  getAttackBox() { return this.attackBox; }

  serialize() {
    return {
      health: this.health, maxHealth: this.maxHealth,
      stamina: this.stamina, maxStamina: this.maxStamina,
      stats: { ...this.stats },
      inventory: this.inventory.serialize()
    };
  }

  deserialize(data) {
    this.health = data.health;
    this.maxHealth = data.maxHealth;
    this.stamina = data.stamina;
    this.maxStamina = data.maxStamina;
    this.stats = { ...data.stats };
    this.inventory.deserialize(data.inventory);
  }
}
