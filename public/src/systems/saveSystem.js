// systems/saveSystem.js
const SaveSystem = {
  save(data) {
    try {
      localStorage.setItem('celaena_save', JSON.stringify(data));
      return true;
    } catch(e) { return false; }
  },
  load() {
    try {
      const d = localStorage.getItem('celaena_save');
      return d ? JSON.parse(d) : null;
    } catch(e) { return null; }
  },
  hasSave() {
    return !!localStorage.getItem('celaena_save');
  },
  clear() {
    localStorage.removeItem('celaena_save');
  }
};
