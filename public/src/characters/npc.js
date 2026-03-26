// characters/npc.js
const NPC_DEFS = {
  dorian: {
    name: 'Prince Dorian',
    color: 0x3a4a7a,
    accentColor: 0x8a9aea,
    dialogue: [
      { speaker: 'Prince Dorian', text: 'You must be the assassin from Endovier. I am Crown Prince Dorian Havilliard.' },
      { speaker: 'Celaena', text: 'Your Highness. What could a prince possibly want with a slave?' },
      { speaker: 'Prince Dorian', text: 'A proposition. Compete in the King\'s Champion tournament, and win your freedom.', choices: [
        { text: 'I accept. What are the terms?', next: [
          { speaker: 'Prince Dorian', text: 'Twenty-three champions compete. The last one standing serves the king for four years — then earns freedom.' }
        ]},
        { text: 'Freedom? After what the King did to my country?', next: [
          { speaker: 'Prince Dorian', text: 'I understand your hatred. But this is the only way out of Endovier.' }
        ]}
      ]}
    ]
  },
  chaol: {
    name: 'Captain Chaol',
    color: 0x5a4a3a,
    accentColor: 0xaa8a6a,
    dialogue: [
      { speaker: 'Captain Chaol', text: 'I am Chaol Westfall, Captain of the Royal Guard. I\'ll be your trainer and keeper.' },
      { speaker: 'Celaena', text: 'Keeper. Like I\'m some kind of dog?' },
      { speaker: 'Captain Chaol', text: 'Train hard. The other champions won\'t hold back. Neither should you.' }
    ]
  },
  merchant: {
    name: 'Market Merchant',
    color: 0x6a5a2a,
    accentColor: 0xba9a6a,
    dialogue: [
      { speaker: 'Merchant', text: 'Please, traveler! These thugs are demanding a \'protection fee\'. I\'m ruined if I pay them!', choices: [
        { text: 'I\'ll deal with them.', action: () => { if (window.game) window.game.triggerMerchantQuest(); } },
        { text: 'Not my problem.', next: [
          { speaker: 'Merchant', text: 'Please... I have children.' }
        ]}
      ]}
    ],
    shop: [
      { id: 'health_potion', price: 20 },
      { id: 'stamina_herb', price: 15 },
      { id: 'antidote', price: 25 },
      { id: 'iron_sword', price: 80 },
      { id: 'leather_armor', price: 60 },
    ]
  },
  guard_captain: {
    name: 'Guard Captain',
    color: 0x4a5a4a,
    accentColor: 0x8aaa8a,
    dialogue: [
      { speaker: 'Guard Captain', text: 'Move along, citizen. The castle gates are restricted to champions only.' }
    ]
  },
  librarian: {
    name: 'Royal Librarian',
    color: 0x5a5a7a,
    accentColor: 0xaaaabb,
    dialogue: [
      { speaker: 'Librarian', text: 'The restricted archives contain records of the Wyrdmarks. Ancient, dangerous magic.' },
      { speaker: 'Celaena', text: 'I need access. It\'s a matter of life and death.' },
      { speaker: 'Librarian', text: 'The passage behind the fireplace... I\'ve never dared go myself.', choices: [
        { text: 'Tell me more about the Wyrdmarks.', next: [
          { speaker: 'Librarian', text: 'They are symbols of raw power, predating the gods themselves.' }
        ]},
        { text: 'Thank you. I\'ll investigate.', action: () => { if (window.game) window.game.quests.completeObjective('castle_mystery', 'investigate'); } }
      ]}
    ]
  }
};

class NPC {
  constructor(scene, x, y, type = 'merchant') {
    this.scene = scene;
    this.type = type;
    this.def = NPC_DEFS[type] || NPC_DEFS.merchant;
    this.interacted = false;
    this.interactCooldown = 0;

    this.container = scene.add.container(x, y);
    this.gfx = scene.add.graphics();
    this.container.add(this.gfx);
    this.container.setDepth(7);

    // Name tag
    this.nameTag = scene.add.text(0, -52, this.def.name, {
      fontSize: '11px', color: '#aaddff', fontFamily: 'Georgia', backgroundColor: '#00000088', padding: { x: 4, y: 2 }
    }).setOrigin(0.5).setDepth(12);
    this.container.add(this.nameTag);

    // Interact prompt
    this.prompt = scene.add.text(0, -68, '[E] Talk', {
      fontSize: '11px', color: '#ffff88', fontFamily: 'Georgia'
    }).setOrigin(0.5).setDepth(12).setVisible(false);
    this.container.add(this.prompt);

    // Physics (static)
    scene.physics.world.enable(this.container);
    this.physBody = this.container.body;
    this.physBody.setSize(28, 48);
    this.physBody.setImmovable(true);
    this.physBody.setGravityY(0);
    this.physBody.allowGravity = false;

    this._draw();
  }

  _draw() {
    const g = this.gfx;
    g.clear();
    const c = this.def.color;
    const a = this.def.accentColor;
    // Legs
    g.fillStyle(0x333344, 1);
    g.fillRect(-10, 12, 8, 20); g.fillRect(2, 12, 8, 20);
    // Body
    g.fillStyle(c, 1); g.fillRect(-12, -8, 24, 22);
    g.fillStyle(a, 1); g.fillRect(-12, -8, 24, 5); // collar
    // Skin
    g.fillStyle(0xc8956c, 1);
    g.fillRect(-16, -6, 8, 14); g.fillRect(8, -6, 8, 14);
    g.fillCircle(0, -18, 10);
    // Hair
    g.fillStyle(0x3a2a10, 1); g.fillCircle(0, -24, 10); g.fillRect(-10, -26, 20, 10);
    // Idle bob indicator
    g.lineStyle(1, a, 0.5);
    g.strokeCircle(0, -10, 22);
  }

  update(player, delta, keys) {
    if (this.interactCooldown > 0) this.interactCooldown -= delta;
    const dist = Phaser.Math.Distance.Between(player.container.x, player.container.y, this.container.x, this.container.y);
    const nearby = dist < 80;
    this.prompt.setVisible(nearby);
    if (nearby && Phaser.Input.Keyboard.JustDown(keys.e) && this.interactCooldown <= 0) {
      this.interact();
      this.interactCooldown = 1000;
    }
  }

  interact() {
    if (window.game?.dialogue?.isActive()) return;
    const lines = this.def.dialogue;
    if (!lines || lines.length === 0) return;
    window.game?.dialogue.start(lines, () => {
      this.interacted = true;
    });
  }

  destroy() {
    if (this.container?.active) this.container.destroy();
  }
}
