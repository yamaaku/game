// levels/levelData.js
const LEVELS = [
  // ACT 1 — Prison Mines
  {
    id: 1, name: 'Mine Tunnels', act: 'Act 1 — Endovier Mines',
    width: 3200, height: 720, bgColor: 0x1a1210, groundColor: 0x3a2820,
    weather: 'clear', areaName: 'Endovier Mines',
    platforms: [
      {x:0,y:680,w:3200,h:40},     // ground
      {x:300,y:560,w:160,h:20},
      {x:600,y:480,w:200,h:20},
      {x:900,y:560,w:180,h:20},
      {x:1100,y:460,w:140,h:20},
      {x:1400,y:540,w:200,h:20},
      {x:1700,y:470,w:160,h:20},
      {x:2000,y:530,w:200,h:20},
      {x:2300,y:460,w:180,h:20},
      {x:2600,y:540,w:200,h:20},
      {x:2900,y:470,w:240,h:20},
    ],
    walls: [
      {x:0,y:0,w:20,h:720},
      {x:3180,y:0,w:20,h:720},
    ],
    enemies: [
      {x:500,y:640,type:'guard'}, {x:800,y:640,type:'guard'},
      {x:1200,y:640,type:'guard'}, {x:1600,y:640,type:'bandit'},
      {x:2100,y:640,type:'guard'}, {x:2500,y:640,type:'bandit'},
    ],
    npcs: [],
    items: [{x:700,y:645,id:'health_potion'},{x:1500,y:645,id:'lockpick'}],
    exitX: 3100, exitY: 600,
    startQuests: ['escape_mines'],
    dialogueOnStart: [
      {speaker:'Celaena',text:'Ten years. I\'ve been a slave in Endovier for ten years. Today, that changes.'},
      {speaker:'Narrator',text:'Use WASD to move, SPACE to jump. Click to attack enemies. Reach the mine exit.'}
    ]
  },
  {
    id: 2, name: 'Prison Barracks', act: 'Act 1 — Endovier Mines',
    width: 2800, height: 720, bgColor: 0x181210, groundColor: 0x2a2018,
    weather: 'clear', areaName: 'Endovier Mines',
    platforms: [
      {x:0,y:680,w:2800,h:40},
      {x:200,y:540,w:180,h:20},{x:500,y:460,w:160,h:20},
      {x:800,y:540,w:200,h:20},{x:1100,y:460,w:160,h:20},
      {x:1400,y:500,w:200,h:20},{x:1700,y:440,w:180,h:20},
      {x:2100,y:520,w:160,h:20},{x:2400,y:460,w:200,h:20},
    ],
    walls: [{x:0,y:0,w:20,h:720},{x:2780,y:0,w:20,h:720}],
    enemies: [
      {x:400,y:640,type:'guard'},{x:700,y:640,type:'guard'},
      {x:1000,y:640,type:'bandit'},{x:1300,y:640,type:'guard'},
      {x:1800,y:640,type:'bandit'},{x:2200,y:640,type:'guard'},
      {x:2600,y:640,type:'guard'},
    ],
    npcs: [],
    items: [{x:600,y:640,id:'health_potion'},{x:1400,y:640,id:'stamina_herb'},{x:2000,y:640,id:'iron_sword'}],
    exitX: 2700, exitY: 600,
    startQuests: ['find_map'],
    onStart: (game) => { game.quests.completeObjective('escape_mines','reach_exit'); }
  },
  {
    id: 3, name: 'Prison Yard', act: 'Act 1 — Endovier Mines',
    width: 3000, height: 720, bgColor: 0x20181a, groundColor: 0x302030,
    weather: 'fog', areaName: 'Endovier Mines',
    platforms: [
      {x:0,y:680,w:3000,h:40},
      {x:300,y:560,w:140,h:20},{x:600,y:480,w:180,h:20},
      {x:900,y:540,w:160,h:20},{x:1200,y:460,w:200,h:20},
      {x:1500,y:520,w:160,h:20},{x:1800,y:460,w:200,h:20},
      {x:2100,y:540,w:180,h:20},{x:2400,y:480,w:160,h:20},
      {x:2700,y:540,w:200,h:20},
    ],
    walls: [{x:0,y:0,w:20,h:720},{x:2980,y:0,w:20,h:720}],
    enemies: [
      {x:500,y:640,type:'guard'},{x:900,y:640,type:'guard'},
      {x:1300,y:640,type:'bandit'},{x:1600,y:640,type:'bandit'},
      {x:2000,y:640,type:'guard'},
      {x:1400,y:600,type:'boss_warden'}, // BOSS
    ],
    npcs: [],
    items: [{x:800,y:640,id:'health_potion'},{x:1800,y:640,id:'prison_map'},{x:2500,y:640,id:'health_potion'}],
    exitX: 2900, exitY: 600, isBossLevel: true,
    bossName: 'Prison Warden',
    onStart: (game) => { game.quests.completeObjective('find_map','get_map'); }
  },
  // ACT 2 — Royal Meeting
  {
    id: 4, name: 'Royal Escort', act: 'Act 2 — The Caravan',
    width: 3200, height: 720, bgColor: 0x181c20, groundColor: 0x283040,
    weather: 'clear', areaName: 'Caravan Route',
    platforms: [
      {x:0,y:680,w:3200,h:40},
      {x:200,y:560,w:180,h:20},{x:500,y:480,w:160,h:20},
      {x:800,y:540,w:200,h:20},{x:1100,y:460,w:180,h:20},
      {x:1400,y:520,w:160,h:20},{x:1700,y:460,w:200,h:20},
      {x:2000,y:540,w:180,h:20},{x:2300,y:480,w:160,h:20},
      {x:2600,y:540,w:200,h:20},{x:2900,y:480,w:240,h:20},
    ],
    walls: [{x:0,y:0,w:20,h:720},{x:3180,y:0,w:20,h:720}],
    enemies: [
      {x:400,y:640,type:'bandit'},{x:800,y:640,type:'bandit'},
      {x:1200,y:640,type:'bandit'},{x:1600,y:640,type:'assassin'},
      {x:2000,y:640,type:'bandit'},{x:2400,y:640,type:'bandit'},
      {x:2800,y:640,type:'assassin'},
    ],
    npcs: [{x:3000,y:630,type:'dorian'}],
    items: [{x:700,y:640,id:'health_potion'},{x:1500,y:640,id:'leather_armor'}],
    exitX: 3100, exitY: 600,
    startQuests: ['meet_prince'],
    onStart: (game) => { game.quests.completeObjective('escape_mines','reach_exit'); }
  },
  {
    id: 5, name: 'Throne Room', act: 'Act 2 — The Caravan',
    width: 2400, height: 720, bgColor: 0x1a1420, groundColor: 0x2a2030,
    weather: 'clear', areaName: 'Glass Castle',
    platforms: [
      {x:0,y:680,w:2400,h:40},
      {x:300,y:560,w:200,h:20},{x:700,y:480,w:200,h:20},
      {x:1100,y:540,w:200,h:20},{x:1500,y:460,w:200,h:20},
      {x:1900,y:520,w:200,h:20},
    ],
    walls: [{x:0,y:0,w:20,h:720},{x:2380,y:0,w:20,h:720}],
    enemies: [
      {x:500,y:640,type:'guard'},{x:900,y:640,type:'guard'},
      {x:1300,y:640,type:'champion'},{x:1700,y:640,type:'guard'},
    ],
    npcs: [{x:2200,y:630,type:'chaol'}],
    items: [{x:600,y:640,id:'health_potion'},{x:1200,y:640,id:'stamina_herb'}],
    exitX: 2300, exitY: 600,
    onStart: (game) => {
      game.quests.completeObjective('meet_prince','survive_escort');
    },
    onNPCTalk: (game) => { game.quests.completeObjective('meet_prince','meet_chaol'); }
  },
  // ACT 3 — Journey
  {
    id: 6, name: 'Mountain Pass', act: 'Act 3 — The Journey',
    width: 3400, height: 720, bgColor: 0x10141a, groundColor: 0x303040,
    weather: 'snow', areaName: 'Terrasen Mountains',
    platforms: [
      {x:0,y:680,w:800,h:40},{x:900,y:600,w:300,h:40},{x:1300,y:520,w:300,h:40},
      {x:1700,y:600,w:300,h:40},{x:2100,y:520,w:300,h:40},{x:2500,y:600,w:300,h:40},
      {x:2900,y:520,w:300,h:40},{x:3200,y:600,w:200,h:120},
      {x:400,y:560,w:160,h:20},{x:700,y:480,w:140,h:20},
      {x:1100,y:480,w:160,h:20},{x:1500,y:400,w:140,h:20},
      {x:1900,y:460,w:160,h:20},{x:2300,y:400,w:140,h:20},
      {x:2700,y:460,w:160,h:20},{x:3000,y:440,w:140,h:20},
    ],
    walls: [{x:0,y:0,w:20,h:720},{x:3380,y:0,w:20,h:720}],
    enemies: [
      {x:500,y:640,type:'bandit'},{x:800,y:560,type:'bandit'},
      {x:1200,y:480,type:'creature'},{x:1600,y:560,type:'creature'},
      {x:2000,y:480,type:'assassin'},{x:2400,y:560,type:'creature'},
      {x:2800,y:480,type:'assassin'},{x:3100,y:560,type:'champion'},
    ],
    npcs: [],
    items: [{x:700,y:640,id:'health_potion'},{x:1400,y:640,id:'antidote'},{x:2200,y:640,id:'health_potion'}],
    exitX: 3300, exitY: 560,
    startQuests: ['forest_passage'],
    onStart: (game) => { game.quests.completeObjective('meet_prince','meet_chaol'); }
  },
  {
    id: 7, name: 'Forest Path', act: 'Act 3 — The Journey',
    width: 3000, height: 720, bgColor: 0x0e1a10, groundColor: 0x1e3020,
    weather: 'rain', areaName: 'Oakwald Forest',
    platforms: [
      {x:0,y:680,w:3000,h:40},
      {x:250,y:560,w:160,h:20},{x:500,y:480,w:180,h:20},
      {x:750,y:560,w:160,h:20},{x:1000,y:480,w:200,h:20},
      {x:1300,y:540,w:160,h:20},{x:1600,y:460,w:200,h:20},
      {x:1900,y:540,w:160,h:20},{x:2200,y:460,w:180,h:20},
      {x:2500,y:540,w:160,h:20},{x:2750,y:480,w:200,h:20},
    ],
    walls: [{x:0,y:0,w:20,h:720},{x:2980,y:0,w:20,h:720}],
    enemies: [
      {x:400,y:640,type:'bandit'},{x:700,y:640,type:'creature'},
      {x:1000,y:640,type:'bandit'},{x:1300,y:640,type:'creature'},
      {x:1600,y:640,type:'assassin'},{x:1900,y:640,type:'creature'},
      {x:2200,y:640,type:'assassin'},{x:2600,y:640,type:'champion'},
    ],
    npcs: [],
    items: [{x:600,y:640,id:'health_potion'},{x:1500,y:640,id:'assassin_blade'},{x:2300,y:640,id:'stamina_herb'}],
    exitX: 2900, exitY: 600,
    onStart: (game) => { game.quests.completeObjective('forest_passage','clear_ambush'); }
  },
  // ACT 4 — Forest
  {
    id: 8, name: 'Ancient Forest', act: 'Act 4 — Oakwald',
    width: 3200, height: 720, bgColor: 0x081208, groundColor: 0x183020,
    weather: 'fog', areaName: 'Oakwald Forest',
    platforms: [
      {x:0,y:680,w:3200,h:40},
      {x:200,y:560,w:180,h:20},{x:450,y:480,w:160,h:20},{x:700,y:400,w:180,h:20},
      {x:950,y:480,w:160,h:20},{x:1200,y:560,w:200,h:20},
      {x:1500,y:480,w:180,h:20},{x:1750,y:400,w:160,h:20},{x:2000,y:480,w:200,h:20},
      {x:2250,y:560,w:180,h:20},{x:2500,y:480,w:160,h:20},{x:2750,y:400,w:200,h:20},
      {x:3000,y:480,w:160,h:20},
    ],
    walls: [{x:0,y:0,w:20,h:720},{x:3180,y:0,w:20,h:720}],
    enemies: [
      {x:350,y:640,type:'creature'},{x:650,y:640,type:'creature'},
      {x:950,y:640,type:'creature'},{x:1250,y:640,type:'assassin'},
      {x:1600,y:640,type:'creature'},{x:1900,y:640,type:'assassin'},
      {x:2300,y:640,type:'creature'},{x:2600,y:640,type:'champion'},
    ],
    npcs: [],
    items: [{x:500,y:640,id:'health_potion'},{x:1300,y:640,id:'stamina_herb'},{x:2100,y:640,id:'health_potion'}],
    exitX: 3100, exitY: 600,
    startQuests: ['hidden_glade'],
    onStart: (game) => { game.quests.completeObjective('forest_passage','reach_capital'); }
  },
  {
    id: 9, name: 'Hidden Glade', act: 'Act 4 — Oakwald',
    width: 2600, height: 720, bgColor: 0x0a1a0a, groundColor: 0x1a3a1a,
    weather: 'clear', areaName: 'Hidden Glade',
    platforms: [
      {x:0,y:680,w:2600,h:40},
      {x:300,y:580,w:200,h:20},{x:600,y:500,w:160,h:20},{x:900,y:420,w:200,h:20},
      {x:1200,y:500,w:160,h:20},{x:1500,y:580,w:200,h:20},{x:1800,y:500,w:160,h:20},
      {x:2100,y:420,w:200,h:20},{x:2400,y:500,w:160,h:20},
    ],
    walls: [{x:0,y:0,w:20,h:720},{x:2580,y:0,w:20,h:720}],
    enemies: [
      {x:500,y:640,type:'creature'},{x:800,y:640,type:'creature'},
      {x:1200,y:640,type:'creature'},{x:1600,y:640,type:'creature'},
      {x:2000,y:640,type:'champion'},
    ],
    npcs: [],
    items: [{x:700,y:640,id:'health_potion'},{x:1100,y:640,id:'amulet'},{x:1900,y:640,id:'stamina_herb'}],
    exitX: 2500, exitY: 600,
    onStart: (game) => {
      game.quests.completeObjective('hidden_glade','find_ruins');
      game.quests.completeObjective('hidden_glade','solve_puzzle');
    }
  },
  // ACT 5 — Capital City
  {
    id: 10, name: 'City Gates', act: 'Act 5 — Rifthold',
    width: 3000, height: 720, bgColor: 0x14101c, groundColor: 0x241c2c,
    weather: 'clear', areaName: 'Rifthold',
    platforms: [
      {x:0,y:680,w:3000,h:40},
      {x:300,y:560,w:180,h:20},{x:600,y:480,w:160,h:20},{x:900,y:540,w:200,h:20},
      {x:1200,y:460,w:180,h:20},{x:1500,y:520,w:160,h:20},{x:1800,y:460,w:200,h:20},
      {x:2100,y:540,w:180,h:20},{x:2400,y:480,w:160,h:20},{x:2700,y:540,w:200,h:20},
    ],
    walls: [{x:0,y:0,w:20,h:720},{x:2980,y:0,w:20,h:720}],
    enemies: [
      {x:500,y:640,type:'guard'},{x:800,y:640,type:'guard'},
      {x:1200,y:640,type:'champion'},{x:1600,y:640,type:'guard'},
      {x:2000,y:640,type:'assassin'},{x:2500,y:640,type:'champion'},
    ],
    npcs: [{x:2800,y:630,type:'guard_captain'}],
    items: [{x:700,y:640,id:'health_potion'},{x:1500,y:640,id:'guard_armor'}],
    exitX: 2900, exitY: 600,
    startQuests: ['city_arrival'],
    onStart: (game) => { game.quests.completeObjective('city_arrival','enter_city'); }
  },
  {
    id: 11, name: 'Market District', act: 'Act 5 — Rifthold',
    width: 2800, height: 720, bgColor: 0x161018, groundColor: 0x261828,
    weather: 'clear', areaName: 'Rifthold',
    platforms: [
      {x:0,y:680,w:2800,h:40},
      {x:250,y:560,w:160,h:20},{x:500,y:480,w:180,h:20},{x:750,y:540,w:160,h:20},
      {x:1000,y:460,w:200,h:20},{x:1300,y:520,w:160,h:20},{x:1600,y:460,w:180,h:20},
      {x:1900,y:540,w:160,h:20},{x:2200,y:480,w:200,h:20},{x:2500,y:540,w:180,h:20},
    ],
    walls: [{x:0,y:0,w:20,h:720},{x:2780,y:0,w:20,h:720}],
    enemies: [
      {x:400,y:640,type:'bandit'},{x:700,y:640,type:'bandit'},
      {x:1100,y:640,type:'assassin'},{x:1500,y:640,type:'bandit'},
      {x:1900,y:640,type:'champion'},{x:2300,y:640,type:'assassin'},
    ],
    npcs: [{x:1400,y:630,type:'merchant'}],
    items: [{x:600,y:640,id:'health_potion'},{x:1200,y:640,id:'stamina_herb'},{x:2000,y:640,id:'health_potion'}],
    exitX: 2700, exitY: 600,
    startQuests: ['merchant_debt'],
    onStart: (game) => { game.quests.completeObjective('city_arrival','find_contact'); }
  },
  {
    id: 12, name: 'Castle Entrance', act: 'Act 5 — Rifthold',
    width: 3000, height: 720, bgColor: 0x100c18, groundColor: 0x201428,
    weather: 'clear', areaName: 'Glass Castle',
    platforms: [
      {x:0,y:680,w:3000,h:40},
      {x:300,y:560,w:180,h:20},{x:600,y:480,w:160,h:20},{x:900,y:540,w:200,h:20},
      {x:1200,y:460,w:180,h:20},{x:1500,y:520,w:160,h:20},{x:1800,y:460,w:200,h:20},
      {x:2100,y:540,w:180,h:20},{x:2400,y:480,w:160,h:20},{x:2700,y:540,w:200,h:20},
    ],
    walls: [{x:0,y:0,w:20,h:720},{x:2980,y:0,w:20,h:720}],
    enemies: [
      {x:500,y:640,type:'guard'},{x:800,y:640,type:'champion'},
      {x:1200,y:640,type:'guard'},{x:1600,y:640,type:'champion'},
      {x:2000,y:640,type:'guard'},{x:2400,y:640,type:'assassin'},
      {x:2700,y:600,type:'boss_knight'}, // BOSS
    ],
    npcs: [],
    items: [{x:700,y:640,id:'health_potion'},{x:1400,y:640,id:'health_potion'},{x:2200,y:640,id:'stamina_herb'}],
    exitX: 2900, exitY: 600, isBossLevel: true,
    bossName: 'Dark Knight'
  },
  // ACT 6 — Champion Trials
  {
    id: 13, name: 'Training Grounds', act: 'Act 6 — The Trials',
    width: 2800, height: 720, bgColor: 0x14100c, groundColor: 0x24201c,
    weather: 'clear', areaName: 'Champion Trials',
    platforms: [
      {x:0,y:680,w:2800,h:40},
      {x:300,y:560,w:160,h:20},{x:600,y:480,w:180,h:20},{x:900,y:540,w:160,h:20},
      {x:1200,y:460,w:200,h:20},{x:1500,y:520,w:160,h:20},{x:1800,y:460,w:180,h:20},
      {x:2100,y:540,w:160,h:20},{x:2400,y:480,w:200,h:20},
    ],
    walls: [{x:0,y:0,w:20,h:720},{x:2780,y:0,w:20,h:720}],
    enemies: [
      {x:400,y:640,type:'champion'},{x:700,y:640,type:'champion'},
      {x:1000,y:640,type:'assassin'},{x:1300,y:640,type:'champion'},
      {x:1700,y:640,type:'assassin'},{x:2000,y:640,type:'champion'},
      {x:2300,y:640,type:'assassin'},
    ],
    npcs: [],
    items: [{x:600,y:640,id:'health_potion'},{x:1400,y:640,id:'champion_armor'},{x:2100,y:640,id:'stamina_herb'}],
    exitX: 2700, exitY: 600,
    startQuests: ['champion_trials'],
    onStart: (game) => { game.quests.completeObjective('champion_trials','win_trial1'); }
  },
  {
    id: 14, name: 'Assassin Trial', act: 'Act 6 — The Trials',
    width: 2600, height: 720, bgColor: 0x100c14, groundColor: 0x1e1820,
    weather: 'fog', areaName: 'Champion Trials',
    platforms: [
      {x:0,y:680,w:2600,h:40},
      {x:200,y:560,w:160,h:20},{x:500,y:480,w:180,h:20},{x:800,y:560,w:160,h:20},
      {x:1100,y:480,w:200,h:20},{x:1400,y:560,w:160,h:20},{x:1700,y:480,w:180,h:20},
      {x:2000,y:560,w:160,h:20},{x:2300,y:480,w:200,h:20},
    ],
    walls: [{x:0,y:0,w:20,h:720},{x:2580,y:0,w:20,h:720}],
    enemies: [
      {x:400,y:640,type:'assassin'},{x:700,y:640,type:'assassin'},
      {x:1000,y:640,type:'champion'},{x:1300,y:640,type:'assassin'},
      {x:1600,y:640,type:'champion'},{x:1900,y:640,type:'assassin'},
      {x:2200,y:640,type:'champion'},
    ],
    npcs: [],
    items: [{x:500,y:640,id:'health_potion'},{x:1200,y:640,id:'shadow_dagger'},{x:1900,y:640,id:'health_potion'}],
    exitX: 2500, exitY: 600,
    onStart: (game) => { game.quests.completeObjective('champion_trials','win_trial2'); }
  },
  {
    id: 15, name: 'Arena Combat', act: 'Act 6 — The Trials',
    width: 2400, height: 720, bgColor: 0x1a0c0c, groundColor: 0x2a1818,
    weather: 'clear', areaName: 'Champion Trials',
    platforms: [
      {x:0,y:680,w:2400,h:40},
      {x:200,y:560,w:180,h:20},{x:500,y:480,w:160,h:20},{x:800,y:560,w:200,h:20},
      {x:1100,y:480,w:180,h:20},{x:1400,y:560,w:160,h:20},{x:1700,y:480,w:200,h:20},
      {x:2000,y:560,w:180,h:20},
    ],
    walls: [{x:0,y:0,w:20,h:720},{x:2380,y:0,w:20,h:720}],
    enemies: [
      {x:400,y:640,type:'champion'},{x:700,y:640,type:'champion'},
      {x:1000,y:640,type:'assassin'},{x:1300,y:640,type:'champion'},
      {x:1700,y:640,type:'champion'},
      {x:1100,y:600,type:'boss_knight'}, // BOSS
    ],
    npcs: [],
    items: [{x:600,y:640,id:'health_potion'},{x:1400,y:640,id:'health_potion'},{x:1800,y:640,id:'stamina_herb'}],
    exitX: 2300, exitY: 600, isBossLevel: true,
    bossName: 'Champion',
    onStart: (game) => { game.quests.completeObjective('champion_trials','win_arena'); }
  },
  // ACT 7 — Castle Mystery
  {
    id: 16, name: 'Library Investigation', act: 'Act 7 — Castle Mystery',
    width: 2800, height: 720, bgColor: 0x0c0c14, groundColor: 0x1a1a28,
    weather: 'clear', areaName: 'Royal Library',
    platforms: [
      {x:0,y:680,w:2800,h:40},
      {x:250,y:560,w:180,h:20},{x:550,y:480,w:160,h:20},{x:850,y:560,w:200,h:20},
      {x:1150,y:480,w:180,h:20},{x:1450,y:560,w:160,h:20},{x:1750,y:480,w:200,h:20},
      {x:2050,y:560,w:180,h:20},{x:2350,y:480,w:200,h:20},
    ],
    walls: [{x:0,y:0,w:20,h:720},{x:2780,y:0,w:20,h:720}],
    enemies: [
      {x:400,y:640,type:'guard'},{x:800,y:640,type:'assassin'},
      {x:1200,y:640,type:'guard'},{x:1600,y:640,type:'champion'},
      {x:2000,y:640,type:'assassin'},{x:2400,y:640,type:'champion'},
    ],
    npcs: [{x:2600,y:630,type:'librarian'}],
    items: [{x:600,y:640,id:'health_potion'},{x:1400,y:640,id:'ancient_key'},{x:2100,y:640,id:'stamina_herb'}],
    exitX: 2700, exitY: 600,
    startQuests: ['castle_mystery']
  },
  {
    id: 17, name: 'Secret Passage', act: 'Act 7 — Castle Mystery',
    width: 3000, height: 720, bgColor: 0x080810, groundColor: 0x14141e,
    weather: 'fog', areaName: 'Secret Passage',
    platforms: [
      {x:0,y:680,w:3000,h:40},
      {x:200,y:560,w:160,h:20},{x:450,y:480,w:180,h:20},{x:700,y:400,w:160,h:20},
      {x:950,y:480,w:200,h:20},{x:1200,y:560,w:180,h:20},{x:1500,y:480,w:160,h:20},
      {x:1800,y:400,w:200,h:20},{x:2100,y:480,w:180,h:20},{x:2400,y:560,w:160,h:20},
      {x:2700,y:480,w:200,h:20},
    ],
    walls: [{x:0,y:0,w:20,h:720},{x:2980,y:0,w:20,h:720}],
    enemies: [
      {x:400,y:640,type:'assassin'},{x:700,y:640,type:'guard'},
      {x:1000,y:640,type:'assassin'},{x:1400,y:640,type:'champion'},
      {x:1800,y:640,type:'assassin'},{x:2200,y:640,type:'champion'},
      {x:2600,y:640,type:'assassin'},
    ],
    npcs: [],
    items: [{x:600,y:640,id:'health_potion'},{x:1300,y:640,id:'health_potion'},{x:2100,y:640,id:'champion_sword'}],
    exitX: 2900, exitY: 600,
    onStart: (game) => { game.quests.completeObjective('castle_mystery','find_passage'); }
  },
  {
    id: 18, name: 'Ancient Chamber', act: 'Act 7 — Castle Mystery',
    width: 2600, height: 720, bgColor: 0x06060e, groundColor: 0x10101c,
    weather: 'clear', areaName: 'Ancient Chamber',
    platforms: [
      {x:0,y:680,w:2600,h:40},
      {x:250,y:560,w:180,h:20},{x:550,y:480,w:160,h:20},{x:850,y:400,w:200,h:20},
      {x:1150,y:480,w:180,h:20},{x:1450,y:560,w:160,h:20},{x:1750,y:480,w:200,h:20},
      {x:2050,y:400,w:180,h:20},{x:2350,y:480,w:160,h:20},
    ],
    walls: [{x:0,y:0,w:20,h:720},{x:2580,y:0,w:20,h:720}],
    enemies: [
      {x:500,y:640,type:'champion'},{x:800,y:640,type:'assassin'},
      {x:1200,y:640,type:'champion'},{x:1600,y:640,type:'assassin'},
      {x:2000,y:640,type:'champion'},
    ],
    npcs: [],
    items: [{x:700,y:640,id:'health_potion'},{x:1400,y:640,id:'health_potion'},{x:1900,y:640,id:'stamina_herb'}],
    exitX: 2500, exitY: 600,
    onStart: (game) => { game.quests.completeObjective('castle_mystery','ancient_chamber'); }
  },
  // FINAL ACT
  {
    id: 19, name: 'Final Trial', act: 'Final Act',
    width: 3000, height: 720, bgColor: 0x0a0408, groundColor: 0x180c14,
    weather: 'storm', areaName: 'Final Trial',
    platforms: [
      {x:0,y:680,w:3000,h:40},
      {x:200,y:560,w:180,h:20},{x:500,y:480,w:160,h:20},{x:800,y:400,w:200,h:20},
      {x:1100,y:480,w:180,h:20},{x:1400,y:560,w:160,h:20},{x:1700,y:480,w:200,h:20},
      {x:2000,y:400,w:180,h:20},{x:2300,y:480,w:160,h:20},{x:2600,y:560,w:200,h:20},
      {x:2800,y:480,w:160,h:20},
    ],
    walls: [{x:0,y:0,w:20,h:720},{x:2980,y:0,w:20,h:720}],
    enemies: [
      {x:400,y:640,type:'champion'},{x:700,y:640,type:'assassin'},
      {x:1000,y:640,type:'champion'},{x:1300,y:640,type:'assassin'},
      {x:1600,y:640,type:'champion'},{x:1900,y:640,type:'assassin'},
      {x:2200,y:640,type:'champion'},{x:2500,y:640,type:'assassin'},
    ],
    npcs: [],
    items: [{x:600,y:640,id:'health_potion'},{x:1200,y:640,id:'health_potion'},{x:1800,y:640,id:'health_potion'},{x:2400,y:640,id:'stamina_herb'}],
    exitX: 2900, exitY: 600,
    startQuests: ['final_champion'],
    onStart: (game) => { game.quests.completeObjective('final_champion','final_trial'); }
  },
  {
    id: 20, name: 'Champion Battle', act: 'Final Act',
    width: 2400, height: 720, bgColor: 0x08020a, groundColor: 0x140810,
    weather: 'storm', areaName: 'Glass Castle — Throne',
    platforms: [
      {x:0,y:680,w:2400,h:40},
      {x:200,y:560,w:200,h:20},{x:500,y:480,w:180,h:20},{x:800,y:560,w:200,h:20},
      {x:1100,y:480,w:180,h:20},{x:1400,y:560,w:200,h:20},{x:1700,y:480,w:180,h:20},
      {x:2000,y:560,w:200,h:20},
    ],
    walls: [{x:0,y:0,w:20,h:720},{x:2380,y:0,w:20,h:720}],
    enemies: [
      {x:500,y:640,type:'champion'},{x:800,y:640,type:'champion'},
      {x:1100,y:640,type:'assassin'},{x:1500,y:640,type:'champion'},
      {x:1200,y:600,type:'boss_champion'}, // FINAL BOSS
    ],
    npcs: [],
    items: [{x:700,y:640,id:'health_potion'},{x:1400,y:640,id:'health_potion'},{x:1800,y:640,id:'health_potion'}],
    exitX: 2300, exitY: 600, isBossLevel: true, isFinalLevel: true,
    bossName: 'Dark Champion',
    onStart: (game) => { game.quests.completeObjective('final_champion','defeat_champion'); },
    dialogueOnStart: [
      {speaker:'Dark Champion',text:'So, the assassin from Endovier thinks she can be Champion. Pitiful.'},
      {speaker:'Celaena',text:'My name is Celaena Sardothien. And I will not be intimidated by a dead man.'},
    ]
  }
];
