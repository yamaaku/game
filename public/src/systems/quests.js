// systems/quests.js
const QUEST_DEFS = {
  // ACT 1
  escape_mines: {
    id: 'escape_mines', name: 'Escape Endovier',
    act: 'Act 1', type: 'main',
    objectives: [
      { id: 'reach_exit', text: 'Reach the mine exit', done: false },
    ]
  },
  find_map: {
    id: 'find_map', name: 'The Lost Map',
    act: 'Act 1', type: 'side',
    objectives: [
      { id: 'get_map', text: 'Find the prison map', done: false },
    ]
  },
  // ACT 2
  meet_prince: {
    id: 'meet_prince', name: 'A Royal Proposal',
    act: 'Act 2', type: 'main',
    objectives: [
      { id: 'survive_escort', text: 'Survive the caravan escort', done: false },
      { id: 'meet_chaol', text: 'Meet Captain Chaol', done: false },
    ]
  },
  // ACT 3
  forest_passage: {
    id: 'forest_passage', name: 'Through the Oakwald',
    act: 'Act 3', type: 'main',
    objectives: [
      { id: 'clear_ambush', text: 'Survive the forest ambush', done: false },
      { id: 'reach_capital', text: 'Reach Rifthold', done: false },
    ]
  },
  // ACT 4
  hidden_glade: {
    id: 'hidden_glade', name: 'Secrets of the Forest',
    act: 'Act 4', type: 'side',
    objectives: [
      { id: 'find_ruins', text: 'Discover the ancient ruins', done: false },
      { id: 'solve_puzzle', text: 'Solve the glade puzzle', done: false },
    ]
  },
  // ACT 5
  city_arrival: {
    id: 'city_arrival', name: 'The Capital City',
    act: 'Act 5', type: 'main',
    objectives: [
      { id: 'enter_city', text: 'Enter Rifthold', done: false },
      { id: 'find_contact', text: 'Find your contact in the market', done: false },
    ]
  },
  merchant_debt: {
    id: 'merchant_debt', name: 'The Merchant\'s Debt',
    act: 'Act 5', type: 'side',
    objectives: [
      { id: 'help_merchant', text: 'Help the merchant with thugs', done: false },
    ]
  },
  // ACT 6
  champion_trials: {
    id: 'champion_trials', name: 'The King\'s Champion',
    act: 'Act 6', type: 'main',
    objectives: [
      { id: 'win_trial1', text: 'Win the first trial', done: false },
      { id: 'win_trial2', text: 'Win the assassination trial', done: false },
      { id: 'win_arena', text: 'Survive the arena', done: false },
    ]
  },
  // ACT 7
  castle_mystery: {
    id: 'castle_mystery', name: 'Shadows in the Castle',
    act: 'Act 7', type: 'main',
    objectives: [
      { id: 'investigate', text: 'Investigate the library', done: false },
      { id: 'find_passage', text: 'Find the secret passage', done: false },
      { id: 'ancient_chamber', text: 'Reach the ancient chamber', done: false },
    ]
  },
  // FINAL
  final_champion: {
    id: 'final_champion', name: 'Celaena\'s Destiny',
    act: 'Final Act', type: 'main',
    objectives: [
      { id: 'final_trial', text: 'Complete the final trial', done: false },
      { id: 'defeat_champion', text: 'Defeat the Dark Champion', done: false },
    ]
  },
};

class QuestSystem {
  constructor() {
    this.active = {};
    this.completed = {};
  }

  startQuest(id) {
    if (this.active[id] || this.completed[id]) return;
    const def = QUEST_DEFS[id];
    if (!def) return;
    // Deep copy
    this.active[id] = {
      ...def,
      objectives: def.objectives.map(o => ({ ...o }))
    };
    showNotification(`New Quest: ${def.name}`);
    if (window.game) window.game.renderQuestLog();
  }

  completeObjective(questId, objId) {
    const q = this.active[questId];
    if (!q) return;
    const obj = q.objectives.find(o => o.id === objId);
    if (!obj || obj.done) return;
    obj.done = true;
    showNotification(`Objective complete: ${obj.text}`);
    // Check if all done
    if (q.objectives.every(o => o.done)) {
      this.completeQuest(questId);
    } else {
      if (window.game) window.game.renderQuestLog();
    }
  }

  completeQuest(id) {
    if (!this.active[id]) return;
    this.completed[id] = this.active[id];
    delete this.active[id];
    showNotification(`Quest Complete: ${this.completed[id].name}!`);
    if (window.game) window.game.renderQuestLog();
  }

  isObjectiveDone(questId, objId) {
    const q = this.active[questId] || this.completed[questId];
    if (!q) return false;
    return q.objectives.find(o => o.id === objId)?.done || false;
  }

  isQuestComplete(id) {
    return !!this.completed[id];
  }

  serialize() {
    return { active: this.active, completed: this.completed };
  }

  deserialize(data) {
    this.active = data.active || {};
    this.completed = data.completed || {};
  }
}
