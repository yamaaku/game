// characters/enemy.js
const ENEMY_TYPES = {
  guard:       { name:'Prison Guard',    color:0x4a6a4a, accentColor:0x8aba8a, health:40,  damage:8,  speed:80,  xpValue:15, patrolRange:150, aggroRange:200, attackRange:55, isBoss:false },
  bandit:      { name:'Bandit',          color:0x6a4a2a, accentColor:0xaa8a6a, health:35,  damage:10, speed:100, xpValue:12, patrolRange:120, aggroRange:180, attackRange:55, isBoss:false },
  assassin:    { name:'Rival Assassin',  color:0x2a2a4a, accentColor:0x6a6aaa, health:60,  damage:14, speed:130, xpValue:25, patrolRange:100, aggroRange:250, attackRange:55, isBoss:false },
  creature:    { name:'Forest Creature', color:0x3a5a2a, accentColor:0x6aaa4a, health:50,  damage:12, speed:110, xpValue:20, patrolRange:80,  aggroRange:160, attackRange:65, isBoss:false },
  champion:    { name:'Champion',        color:0x6a2a2a, accentColor:0xbb6a4a, health:80,  damage:18, speed:120, xpValue:40, patrolRange:120, aggroRange:280, attackRange:60, isBoss:false },
  boss_warden: { name:'Prison Warden',   color:0x2a4a2a, accentColor:0x5a8a5a, health:200, damage:20, speed:70,  xpValue:100, patrolRange:80, aggroRange:350, attackRange:70, isBoss:true  },
  boss_knight: { name:'Dark Knight',     color:0x1a1a3a, accentColor:0x5a5aaa, health:300, damage:28, speed:90,  xpValue:150, patrolRange:100, aggroRange:400, attackRange:70, isBoss:true  },
  boss_champion:{ name:'Dark Champion',  color:0x3a0a0a, accentColor:0xaa3a3a, health:400, damage:35, speed:100, xpValue:200, patrolRange:120, aggroRange:400, attackRange:75, isBoss:true  },
};

class Enemy {
  constructor(scene, x, y, type = 'guard') {
    this.scene = scene;
    this.type = type;
    const def = ENEMY_TYPES[type] || ENEMY_TYPES.guard;
    this.stats = { ...def };
    this.health = def.health;
    this.maxHealth = def.health;
    this.facingRight = false;
    this.dead = false;
    this.alerted = false;
    this.patrolDir = 1;
    this.patrolOrigin = x;
    this.attackCooldown = 0;
    this.state = 'patrol'; // patrol | chase | attack | stunned
    this.stunTimer = 0;

    // Graphics
    this.container = scene.add.container(x, y);
    this.gfx = scene.add.graphics();
    this.container.add(this.gfx);
    this.container.setDepth(8);

    // Health bar
    this.hpBg = scene.add.graphics();
    this.hpFg = scene.add.graphics();
    this.hpBg.setDepth(12); this.hpFg.setDepth(13);

    // Name
    this.nameText = scene.add.text(0, def.isBoss ? -80 : -55, def.name, {
      fontSize: def.isBoss ? '14px' : '11px',
      color: def.isBoss ? '#ff8844' : '#ffcccc',
      fontFamily: 'Georgia'
    }).setOrigin(0.5).setDepth(13);
    this.container.add(this.nameText);

    // Alert indicator
    this.alertText = scene.add.text(0, -70, '!', {
      fontSize: '20px', color: '#ffff00', fontFamily: 'Georgia'
    }).setOrigin(0.5).setDepth(13).setVisible(false);
    this.container.add(this.alertText);

    // Physics
    scene.physics.world.enable(this.container);
    this.physBody = this.container.body;
    const w = def.isBoss ? 40 : 28;
    const h = def.isBoss ? 64 : 48;
    this.physBody.setSize(w, h);
    this.physBody.setGravityY(500);
    this.physBody.setCollideWorldBounds(true);

    this._draw();
    this._updateHealthBar();
  }

  _draw() {
    const g = this.gfx;
    g.clear();
    const def = ENEMY_TYPES[this.type];
    const boss = def.isBoss;
    const scale = boss ? 1.4 : 1.0;
    const c = def.color, a = def.accentColor;

    if (boss) {
      // Larger boss sprite
      g.fillStyle(c, 1);
      g.fillRect(-20, -10, 40, 30); // body
      g.fillStyle(a, 1);
      g.fillRect(-22, -12, 44, 8); // shoulder plates
      g.fillStyle(0x333333, 1);
      g.fillRect(-14, 18, 12, 28); // legs
      g.fillRect(2, 18, 12, 28);
      g.fillStyle(c, 1);
      g.fillRect(-24, -8, 10, 22); // arms
      g.fillRect(14, -8, 10, 22);
      // helmet
      g.fillStyle(0x444444, 1);
      g.fillCircle(0, -22, 16);
      g.fillStyle(0x222222, 1);
      g.fillRect(-8, -28, 16, 10); // visor
      // Weapon
      g.fillStyle(0xaaaacc, 1);
      if (this.facingRight) {
        g.fillRect(22, -16, 6, 40);
        g.fillRect(18, -16, 14, 5);
      } else {
        g.fillRect(-28, -16, 6, 40);
        g.fillRect(-32, -16, 14, 5);
      }
      // Boss glow
      g.lineStyle(2, 0xff4400, 0.5);
      g.strokeCircle(0, -10, 32);
    } else {
      // Normal enemy
      g.fillStyle(0x444444, 1); // legs
      g.fillRect(-10, 12, 8, 20);
      g.fillRect(2, 12, 8, 20);
      g.fillStyle(c, 1); // body
      g.fillRect(-12, -8, 24, 22);
      g.fillStyle(a, 1); // accent
      g.fillRect(-12, -8, 24, 6);
      g.fillStyle(0x8a7060, 1); // skin
      g.fillRect(-16, -6, 8, 14);
      g.fillRect(8, -6, 8, 14);
      g.fillCircle(0, -18, 10);
      g.fillStyle(0x333333, 1); // helmet
      g.fillRect(-10, -26, 20, 12);
      // Weapon
      g.fillStyle(0xaaaacc, 1);
      if (this.facingRight) {
        g.fillRect(16, -4, 4, 20);
      } else {
        g.fillRect(-20, -4, 4, 20);
      }
    }

    // Alert state color tint
    if (this.alerted) {
      g.lineStyle(2, 0xff0000, 0.4);
      g.strokeRect(-14, -30, 28, 66);
    }
  }

  _updateHealthBar() {
    this.hpBg.clear(); this.hpFg.clear();
    if (this.dead) return;
    const x = this.container.x - 25;
    const y = this.container.y - (this.stats.isBoss ? 90 : 60);
    const w = 50, h = 6;
    this.hpBg.fillStyle(0x330000, 1);
    this.hpBg.fillRect(x, y, w, h);
    const ratio = Math.max(0, this.health / this.maxHealth);
    const color = ratio > 0.5 ? 0x44bb44 : ratio > 0.25 ? 0xffaa00 : 0xff2222;
    this.hpFg.fillStyle(color, 1);
    this.hpFg.fillRect(x, y, Math.floor(w * ratio), h);
  }

  update(player, delta) {
    if (this.dead) return;

    this.attackCooldown -= delta;
    if (this.stunTimer > 0) {
      this.stunTimer -= delta;
      this.physBody.setVelocityX(0);
      return;
    }

    const px = player.container.x, py = player.container.y;
    const ex = this.container.x, ey = this.container.y;
    const dist = Phaser.Math.Distance.Between(px, py, ex, ey);

    const stealthMod = player.isStealthed ? (window.game?.weather?.getStealthMod() || 1.3) : 1.0;
    const effectiveAggroRange = this.stats.aggroRange / stealthMod;

    switch(this.state) {
      case 'patrol': this._patrol(dist, effectiveAggroRange); break;
      case 'chase':  this._chase(player, dist); break;
      case 'attack': this._attack(player, dist, delta); break;
    }

    this.facingRight = this.physBody.velocity.x > 0;
    this._draw();
    this._updateHealthBar();
    this.alertText.setVisible(this.alerted && this.state === 'chase');
  }

  _patrol(dist, aggroRange) {
    const speedMod = window.game?.weather?.getSpeedMod() || 1.0;
    this.physBody.setVelocityX(this.patrolDir * this.stats.speed * 0.5 * speedMod);

    if (Math.abs(this.container.x - this.patrolOrigin) > this.stats.patrolRange) {
      this.patrolDir *= -1;
    }

    if (dist < aggroRange) {
      this.alerted = true;
      this.state = 'chase';
    }
  }

  _chase(player, dist) {
    const speedMod = window.game?.weather?.getSpeedMod() || 1.0;
    const dir = player.container.x > this.container.x ? 1 : -1;
    this.physBody.setVelocityX(dir * this.stats.speed * speedMod);

    if (dist < this.stats.attackRange) {
      this.state = 'attack';
    } else if (dist > this.stats.aggroRange * 1.5) {
      this.state = 'patrol';
      this.alerted = false;
    }
    // Jump over obstacles
    if (this.physBody.blocked.right || this.physBody.blocked.left) {
      if (this.physBody.blocked.down) this.physBody.setVelocityY(-480);
    }
  }

  _attack(player, dist, delta) {
    this.physBody.setVelocityX(0);
    if (dist > this.stats.attackRange + 20) {
      this.state = 'chase';
      return;
    }
    if (this.attackCooldown <= 0) {
      const dmg = CombatSystem.enemyAttack(this, player);
      player.takeDamage(dmg);
      this.attackCooldown = this.stats.isBoss ? 1200 : 1500;
      // Flash
      this.gfx.setTint(0xffffff);
      this.scene.time.delayedCall(100, () => this.gfx.clearTint());
    }
  }

  takeDamage(dmg) {
    if (this.dead) return;
    this.health = Math.max(0, this.health - dmg);
    this.alerted = true;
    this.state = 'chase';
    // Knockback
    const dir = this.container.x > (window.game?.player?.container.x || 0) ? 1 : -1;
    this.physBody.setVelocityX(dir * 150);
    this.stunTimer = 200;
    // Flash
    this.gfx.setTint(0xff8888);
    this.scene.time.delayedCall(150, () => this.gfx.clearTint());
    if (this.health <= 0) this._die();
  }

  _die() {
    this.dead = true;
    this.physBody.enable = false;
    this.container.setAlpha(0.3);
    this.hpBg.clear(); this.hpFg.clear();
    this.alertText.setVisible(false);
    // XP
    if (window.game?.player) {
      const xp = CombatSystem.calcXP(this);
      window.game.player.gainXP(xp);
    }
    // Fade out after delay
    this.scene.time.delayedCall(2000, () => {
      this.container.destroy();
      this.hpBg.destroy();
      this.hpFg.destroy();
    });
  }

  destroy() {
    if (this.container?.active) this.container.destroy();
    if (this.hpBg?.active) this.hpBg.destroy();
    if (this.hpFg?.active) this.hpFg.destroy();
  }
}
