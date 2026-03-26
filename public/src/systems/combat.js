// systems/combat.js
const CombatSystem = {
  attack(attacker, target) {
    const baseDmg = attacker.stats.strength + (attacker.inventory ? attacker.inventory.getWeaponDamage() : 5);
    const defense = target.stats ? (target.stats.defense || 0) : 0;
    const variance = Phaser.Math.Between(-3, 5);
    const dmg = Math.max(1, baseDmg - defense + variance);
    target.health = Math.max(0, target.health - dmg);
    return dmg;
  },

  enemyAttack(enemy, player) {
    const baseDmg = enemy.stats.damage;
    const defense = player.inventory ? player.inventory.getArmorDefense() : 0;
    const dmg = Math.max(1, baseDmg - Math.floor(defense * 0.5) + Phaser.Math.Between(-2, 3));
    player.health = Math.max(0, player.health - dmg);
    return dmg;
  },

  stealthKill(player, enemy) {
    // Instant kill if stealth high enough
    const stealthBonus = player.stats.stealth * 2;
    const chance = Math.min(0.9, stealthBonus / 100);
    if (Math.random() < chance) {
      enemy.health = 0;
      return true;
    }
    return false;
  },

  calcXP(enemy) {
    return enemy.stats ? (enemy.stats.xpValue || 10) : 10;
  }
};
