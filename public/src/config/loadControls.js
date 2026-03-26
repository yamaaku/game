// src/config/loadControls.js
// This script loads the controls.json and stores it in window.controlConfig
fetch('src/config/controls.json')
  .then(r => r.json())
  .then(config => { window.controlConfig = config; })
  .catch(err => {
    console.error('Failed to load control config:', err);
    // fallback to defaults
    window.controlConfig = {
      moveLeft: 'A', moveRight: 'D', moveUp: 'W', moveDown: 'S',
      interact: 'E', inventory: 'I', dodge: 'Q', heal: 'H', heavyAttack: 'F', pause: 'ESC'
    };
  });
