// systems/inventory.js
const ITEMS = {
  // Weapons
  rusty_dagger:    { id:'rusty_dagger',    name:'Rusty Dagger',    type:'weapon', emoji:'🗡️',  damage:8,  description:'A worn prison dagger.' },
  iron_sword:      { id:'iron_sword',      name:'Iron Sword',      type:'weapon', emoji:'⚔️',  damage:18, description:'A standard guard sword.' },
  assassin_blade:  { id:'assassin_blade',  name:'Assassin Blade',  type:'weapon', emoji:'🔪',  damage:25, description:'Perfectly balanced for killing.' },
  longbow:         { id:'longbow',         name:'Longbow',         type:'weapon', emoji:'🏹',  damage:15, description:'Accurate at range.' },
  shadow_dagger:   { id:'shadow_dagger',   name:'Shadow Dagger',   type:'weapon', emoji:'🗡️',  damage:30, description:'Forged in darkness.' },
  champion_sword:  { id:'champion_sword',  name:'Champion Blade',  type:'weapon', emoji:'⚔️',  damage:40, description:'The sword of the King\'s Champion.' },
  // Armor
  rags:            { id:'rags',            name:'Prisoner Rags',   type:'armor',  emoji:'👘',  defense:2,  description:'Barely covers you.' },
  leather_armor:   { id:'leather_armor',   name:'Leather Armor',   type:'armor',  emoji:'🧥',  defense:10, description:'Light and flexible.' },
  guard_armor:     { id:'guard_armor',     name:'Guard Armor',     type:'armor',  emoji:'🛡️',  defense:18, description:'Standard guard issue.' },
  champion_armor:  { id:'champion_armor',  name:'Champion Armor',  type:'armor',  emoji:'🛡️',  defense:25, description:'Earned in the trials.' },
  // Consumables
  health_potion:   { id:'health_potion',   name:'Health Potion',   type:'item',   emoji:'🧪',  heal:40,   description:'Restores 40 health.' },
  stamina_herb:    { id:'stamina_herb',    name:'Stamina Herb',    type:'item',   emoji:'🌿',  stamina:30, description:'Restores 30 stamina.' },
  antidote:        { id:'antidote',        name:'Antidote',        type:'item',   emoji:'💊',  cure:true,  description:'Cures poison.' },
  lockpick:        { id:'lockpick',        name:'Lockpick',        type:'item',   emoji:'🔑',  description:'Opens locked doors.' },
  // Quest items
  prison_map:      { id:'prison_map',      name:'Prison Map',      type:'quest',  emoji:'🗺️',  description:'A torn map of Endovier.' },
  royal_seal:      { id:'royal_seal',      name:'Royal Seal',      type:'quest',  emoji:'📜',  description:'The King\'s seal.' },
  ancient_key:     { id:'ancient_key',     name:'Ancient Key',     type:'quest',  emoji:'🗝️',  description:'Opens the ancient chamber.' },
  amulet:          { id:'amulet',          name:'Amulet of Wyrd',  type:'quest',  emoji:'💎',  description:'A magical amulet of power.' },
};

class Inventory {
  constructor() {
    this.weapons = [];
    this.armor = [];
    this.items = [];
    this.questItems = [];
    this.equippedWeapon = null;
    this.equippedArmor = null;
    // Start with basic gear
    this.addItem('rusty_dagger');
    this.addItem('rags');
    this.equip('rusty_dagger');
    this.equip('rags');
  }

  addItem(id, qty=1) {
    const def = ITEMS[id];
    if (!def) return;
    const list = this._getList(def.type);
    const existing = list.find(i => i.id === id);
    if (existing && def.type === 'item') {
      existing.qty = (existing.qty || 1) + qty;
    } else {
      list.push({ ...def, qty: qty });
    }
    showNotification(`Found: ${def.name}`);
    if (window.game) window.game.renderInventory();
  }

  removeItem(id) {
    const def = ITEMS[id];
    if (!def) return;
    const list = this._getList(def.type);
    const idx = list.findIndex(i => i.id === id);
    if (idx === -1) return;
    if (list[idx].qty > 1) list[idx].qty--;
    else list.splice(idx, 1);
    if (window.game) window.game.renderInventory();
  }

  equip(id) {
    const def = ITEMS[id];
    if (!def) return;
    if (def.type === 'weapon') this.equippedWeapon = def;
    if (def.type === 'armor')  this.equippedArmor  = def;
    showNotification(`Equipped: ${def.name}`);
    if (window.game) window.game.renderInventory();
  }

  use(id, player) {
    const def = ITEMS[id];
    if (!def || def.type !== 'item') return false;
    if (def.heal && player) {
      player.health = Math.min(player.maxHealth, player.health + def.heal);
      this.removeItem(id);
      showNotification(`Used ${def.name}: +${def.heal} HP`);
      return true;
    }
    if (def.stamina && player) {
      player.stamina = Math.min(player.maxStamina, player.stamina + def.stamina);
      this.removeItem(id);
      showNotification(`Used ${def.name}: +${def.stamina} Stamina`);
      return true;
    }
    return false;
  }

  has(id) {
    return this._getList(ITEMS[id]?.type || 'item').some(i => i.id === id);
  }

  getWeaponDamage() {
    return this.equippedWeapon ? this.equippedWeapon.damage : 5;
  }

  getArmorDefense() {
    return this.equippedArmor ? this.equippedArmor.defense : 0;
  }

  _getList(type) {
    if (type === 'weapon') return this.weapons;
    if (type === 'armor')  return this.armor;
    if (type === 'quest')  return this.questItems;
    return this.items;
  }

  serialize() {
    return {
      weapons: this.weapons,
      armor: this.armor,
      items: this.items,
      questItems: this.questItems,
      equippedWeaponId: this.equippedWeapon?.id,
      equippedArmorId: this.equippedArmor?.id
    };
  }

  deserialize(data) {
    this.weapons = data.weapons || [];
    this.armor = data.armor || [];
    this.items = data.items || [];
    this.questItems = data.questItems || [];
    this.equippedWeapon = data.equippedWeaponId ? ITEMS[data.equippedWeaponId] : null;
    this.equippedArmor  = data.equippedArmorId  ? ITEMS[data.equippedArmorId]  : null;
  }
}

function showNotification(msg) {
  const el = document.getElementById('notification');
  if (!el) return;
  el.textContent = msg;
  el.style.opacity = '1';
  clearTimeout(el._t);
  el._t = setTimeout(() => el.style.opacity = '0', 2500);
}
