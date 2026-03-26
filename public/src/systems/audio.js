// src/systems/audio.js
// Simple audio manager with placeholder tracks and volume controls.

class AudioManager {
  constructor(scene) {
    this.scene = scene;
    this.sounds = {};
    this._loadSounds();
    this._createVolumeUI();
  }

  _loadSounds() {
    // Placeholder audio files – replace with real assets later.
    const tracks = {
      ambient: 'assets/audio/ambient.mp3',
      combat: 'assets/audio/combat.mp3',
      click: 'assets/audio/sfx/click.wav',
      hit: 'assets/audio/sfx/hit.wav',
      heal: 'assets/audio/sfx/heal.wav'
    };
    for (const [key, path] of Object.entries(tracks)) {
      this.sounds[key] = this.scene.sound.add(key, { loop: key === 'ambient' || key === 'combat', volume: 0.5 });
      this.sounds[key].setKey(key);
      this.scene.load.audio(key, path);
    }
    // Start ambient music when scene is created.
    this.scene.events.once('create', () => {
      this.play('ambient');
    });
  }

  play(key) {
    const snd = this.sounds[key];
    if (snd && !snd.isPlaying) snd.play();
  }

  stop(key) {
    const snd = this.sounds[key];
    if (snd && snd.isPlaying) snd.stop();
  }

  setVolume(key, vol) {
    const snd = this.sounds[key];
    if (snd) snd.setVolume(vol);
  }

  _createVolumeUI() {
    // Simple UI: a fixed volume slider at top-right.
    const container = document.createElement('div');
    container.style.position = 'absolute';
    container.style.top = '10px';
    container.style.right = '10px';
    container.style.zIndex = '100';
    container.style.color = '#e8d5a3';
    container.innerHTML = `
      <label style="font-size:12px;">Music Volume </label>
      <input type="range" min="0" max="1" step="0.05" value="0.5" id="music-vol" />`;
    document.body.appendChild(container);
    const slider = container.querySelector('#music-vol');
    slider.addEventListener('input', (e) => {
      const vol = parseFloat(e.target.value);
      this.setVolume('ambient', vol);
    });
  }
}

if (typeof module !== 'undefined') { module.exports = AudioManager; }
