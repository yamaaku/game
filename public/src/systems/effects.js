// src/systems/effects.js
// Simple visual effects: particle emitters for sparks, dust, rain.

class EffectsSystem {
  constructor(scene) {
    this.scene = scene;
    this.createEmitters();
  }

  createEmitters() {
    // Spark emitter for combat hits
    this.sparkEmitter = this.scene.add.particles('spark').createEmitter({
      speed: { min: 100, max: 200 },
      lifespan: 300,
      quantity: 5,
      scale: { start: 0.5, end: 0 },
      on: false
    });

    // Dust emitter for footstep effects
    this.dustEmitter = this.scene.add.particles('dust').createEmitter({
      speed: { min: 20, max: 50 },
      lifespan: 500,
      quantity: 2,
      scale: { start: 0.3, end: 0 },
      on: false
    });

    // Rain emitter for weather scenes
    this.rainEmitter = this.scene.add.particles('rain').createEmitter({
      x: { min: 0, max: this.scene.scale.width },
      y: 0,
      speedY: { min: 300, max: 500 },
      lifespan: 2000,
      quantity: 10,
      scale: { start: 0.2, end: 0 },
      blendMode: 'ADD',
      on: false
    });
  }

  // Public methods to trigger effects
  spark(x, y) { this.sparkEmitter.emitParticleAt(x, y); }
  dust(x, y) { this.dustEmitter.emitParticleAt(x, y); }
  startRain() { this.rainEmitter.start(); }
  stopRain() { this.rainEmitter.stop(); }
}

// Export for inclusion via script tag
if (typeof module !== 'undefined') { module.exports = EffectsSystem; }
